import { createHmac, timingSafeEqual } from "node:crypto";
import { createServer } from "node:http";
import { getDbConfigSummary, testDatabaseConnection } from "./db.mjs";
import { loadApiEnv } from "./load-env.mjs";

loadApiEnv();

const API_PORT = Number(process.env.API_PORT ?? 4000);
const APP_BASE_URL = process.env.APP_BASE_URL ?? "http://localhost:3000";
const API_BASE_URL = process.env.API_BASE_URL ?? `http://localhost:${API_PORT}`;
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN ?? "set-telegram-bot-token";
const BOT_USERNAME = process.env.TELEGRAM_BOT_USERNAME ?? "crm_systems_bot";
const LINK_SECRET = process.env.MESSENGER_LINK_SECRET ?? "local-dev-secret-change-me";
const DEFAULT_LOCALE = process.env.DEFAULT_LOCALE ?? "uk";

const jsonHeaders = {
  "Content-Type": "application/json; charset=utf-8",
};

function nowIso() {
  return new Date().toISOString();
}

function base64UrlEncode(value) {
  return Buffer.from(value, "utf8").toString("base64url");
}

function base64UrlDecode(value) {
  return Buffer.from(value, "base64url").toString("utf8");
}

function signPayload(encodedPayload) {
  return createHmac("sha256", LINK_SECRET).update(encodedPayload).digest("base64url");
}

function createSignedToken(payload) {
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const signature = signPayload(encodedPayload);
  return `${encodedPayload}.${signature}`;
}

function verifySignedToken(token) {
  if (!token || !token.includes(".")) {
    return { valid: false, reason: "Token format is invalid." };
  }

  const [encodedPayload, signature] = token.split(".");
  const expectedSignature = signPayload(encodedPayload);

  const provided = Buffer.from(signature, "utf8");
  const expected = Buffer.from(expectedSignature, "utf8");

  if (
    provided.length !== expected.length ||
    !timingSafeEqual(provided, expected)
  ) {
    return { valid: false, reason: "Token signature is invalid." };
  }

  try {
    const payload = JSON.parse(base64UrlDecode(encodedPayload));
    return { valid: true, payload };
  } catch {
    return { valid: false, reason: "Token payload could not be decoded." };
  }
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, jsonHeaders);
  response.end(JSON.stringify(payload, null, 2));
}

async function readJson(request) {
  const chunks = [];

  for await (const chunk of request) {
    chunks.push(chunk);
  }

  if (chunks.length === 0) {
    return {};
  }

  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function normalizeLocale(rawLocale) {
  return rawLocale === "en" ? "en" : DEFAULT_LOCALE;
}

function buildRegistrationLink({ locale, chatId, username, messenger = "telegram" }) {
  const token = createSignedToken({
    type: "messenger_registration",
    messenger,
    locale: normalizeLocale(locale),
    chatId,
    username,
    issuedAt: nowIso(),
  });

  const url = new URL(`/${normalizeLocale(locale)}/telegram/register`, APP_BASE_URL);
  url.searchParams.set("token", token);
  url.searchParams.set("user", username ?? "");
  url.searchParams.set("chat_id", String(chatId ?? ""));

  return {
    token,
    url: url.toString(),
  };
}

function buildAddProductLink({
  locale,
  chatId,
  username,
  messenger = "telegram",
  storeId = null,
}) {
  const token = createSignedToken({
    type: "messenger_add_product",
    messenger,
    locale: normalizeLocale(locale),
    chatId,
    username,
    storeId,
    issuedAt: nowIso(),
  });

  const url = new URL(`/${normalizeLocale(locale)}/telegram/add-product`, APP_BASE_URL);
  url.searchParams.set("token", token);
  if (storeId) {
    url.searchParams.set("store_id", storeId);
  }

  return {
    token,
    url: url.toString(),
  };
}

function buildTelegramDeepLink(command, locale = DEFAULT_LOCALE) {
  const payload = `${command}_${normalizeLocale(locale)}`;
  return `https://t.me/${BOT_USERNAME}?start=${payload}`;
}

function buildBotMessages({ locale, chatId, username, storeId }) {
  const registration = buildRegistrationLink({ locale, chatId, username });
  const addProduct = buildAddProductLink({ locale, chatId, username, storeId });

  return {
    registration,
    addProduct,
    startMessage: {
      text:
        "Welcome to CRM_Systems. Complete registration on the website first, then return here to continue inventory actions.",
      actionLabel: "Open registration",
      actionUrl: registration.url,
    },
    addProductMessage: {
      text:
        "Open the product intake page to add goods into a batch and start expiry-date tracking.",
      actionLabel: "Open add product",
      actionUrl: addProduct.url,
    },
  };
}

function routeNotFound(response, method, pathname) {
  sendJson(response, 404, {
    ok: false,
    error: "Route not found",
    method,
    pathname,
  });
}

const server = createServer(async (request, response) => {
  const method = request.method ?? "GET";
  const requestUrl = new URL(request.url ?? "/", API_BASE_URL);
  const pathname = requestUrl.pathname;

  try {
    if (method === "GET" && pathname === "/health") {
      return sendJson(response, 200, {
        ok: true,
        service: "crm-systems-api",
        timestamp: nowIso(),
      });
    }

    if (method === "GET" && pathname === "/api/v1/db/config") {
      return sendJson(response, 200, {
        ok: true,
        db: getDbConfigSummary(),
      });
    }

    if (method === "GET" && pathname === "/api/v1/db/health") {
      const result = await testDatabaseConnection();

      return sendJson(response, 200, {
        ok: true,
        db: result,
      });
    }

    if (method === "GET" && pathname === "/api/v1/messenger/config") {
      const locale = normalizeLocale(requestUrl.searchParams.get("locale"));

      return sendJson(response, 200, {
        ok: true,
        bot: {
          provider: "telegram",
          username: BOT_USERNAME,
          hasTokenConfigured: BOT_TOKEN !== "set-telegram-bot-token",
        },
        links: {
          telegramStart: buildTelegramDeepLink("register", locale),
          telegramAddProduct: buildTelegramDeepLink("addproduct", locale),
        },
        web: {
          registrationPath: `/${locale}/telegram/register`,
          addProductPath: `/${locale}/telegram/add-product`,
        },
      });
    }

    if (method === "POST" && pathname === "/api/v1/messenger/register-link") {
      const body = await readJson(request);
      const locale = normalizeLocale(body.locale);
      const chatId = body.chatId ?? body.user_chat_id ?? "";
      const username = body.username ?? body.user ?? "@new_employee";

      if (!chatId) {
        return sendJson(response, 400, {
          ok: false,
          error: "chatId is required",
        });
      }

      const registration = buildRegistrationLink({
        locale,
        chatId,
        username,
        messenger: body.messenger ?? "telegram",
      });

      return sendJson(response, 200, {
        ok: true,
        registration,
      });
    }

    if (method === "POST" && pathname === "/api/v1/messenger/add-product-link") {
      const body = await readJson(request);
      const locale = normalizeLocale(body.locale);
      const chatId = body.chatId ?? body.user_chat_id ?? "";
      const username = body.username ?? body.user ?? "@new_employee";

      if (!chatId) {
        return sendJson(response, 400, {
          ok: false,
          error: "chatId is required",
        });
      }

      const addProduct = buildAddProductLink({
        locale,
        chatId,
        username,
        messenger: body.messenger ?? "telegram",
        storeId: body.storeId ?? null,
      });

      return sendJson(response, 200, {
        ok: true,
        addProduct,
      });
    }

    if (method === "POST" && pathname === "/api/v1/messenger/verify-token") {
      const body = await readJson(request);
      const token = body.token ?? "";
      const verification = verifySignedToken(token);

      if (!verification.valid) {
        return sendJson(response, 400, {
          ok: false,
          error: verification.reason,
        });
      }

      return sendJson(response, 200, {
        ok: true,
        payload: verification.payload,
      });
    }

    if (method === "POST" && pathname === "/api/v1/bot/telegram/webhook") {
      const body = await readJson(request);
      const text = body?.message?.text?.trim() ?? "";
      const chatId = body?.message?.chat?.id ?? "";
      const username = body?.message?.from?.username
        ? `@${body.message.from.username}`
        : "@new_employee";
      const locale = normalizeLocale(body?.message?.from?.language_code);
      const storeId = body?.message?.store_id ?? null;

      if (!text) {
        return sendJson(response, 200, {
          ok: true,
          ignored: true,
          reason: "No text command received.",
        });
      }

      const messages = buildBotMessages({ locale, chatId, username, storeId });

      if (text === "/start") {
        return sendJson(response, 200, {
          ok: true,
          command: "/start",
          response: messages.startMessage,
        });
      }

      if (text === "/addproduct") {
        return sendJson(response, 200, {
          ok: true,
          command: "/addproduct",
          response: messages.addProductMessage,
        });
      }

      return sendJson(response, 200, {
        ok: true,
        command: text,
        response: {
          text: "Unknown command. Supported commands: /start, /addproduct",
        },
      });
    }

    return routeNotFound(response, method, pathname);
  } catch (error) {
    return sendJson(response, 500, {
      ok: false,
      error: "Unhandled API error",
      details: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

server.listen(API_PORT, () => {
  console.log(`CRM_Systems API running at ${API_BASE_URL}`);
});
