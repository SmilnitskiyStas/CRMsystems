# GitHub + Server Deploy

## Current Strategy

This project is configured as a static export:

- `Next.js`
- `output: "export"`
- build result: `apps/web/out`

The recommended deployment flow is:

1. push code to GitHub
2. GitHub Actions runs `npm ci` and `npm run build`
3. GitHub Actions uploads `apps/web/out` to the server over `SSH`

## Files Added

- workflow: `.github/workflows/deploy-static-site.yml`

## What To Create On GitHub

Create a new repository, then add these repository secrets:

- `DEPLOY_HOST`
  - example: `123.123.123.123`
- `DEPLOY_USER`
  - example: `deploy`
- `DEPLOY_PATH`
  - example: `/var/www/crmsystems`
- `DEPLOY_SSH_KEY`
  - private SSH key content used by GitHub Actions

## What To Prepare On The Server

1. Create a deploy user if needed
2. Add the matching public SSH key to:
   - `~/.ssh/authorized_keys`
3. Create the target directory:
   - example: `/var/www/crmsystems`
4. Point your web server to that directory

Example nginx root:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /var/www/crmsystems;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## First Push

After creating the GitHub repository, run:

```powershell
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

## Notes

- because this is a static export, the server does not need `Node.js` to run the site
- the workflow uploads built files only
- if you later move away from static export, the deployment flow should be changed
