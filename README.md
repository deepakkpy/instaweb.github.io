# InstaWeb Agency Site

Static site (HTML, CSS, JS). No build step needed.

## Before you publish, edit these
1. `index.html`: replace `91XXXXXXXXXX` with your WhatsApp number (country code + number, no +).
2. `index.html`: replace `YOUR_WEB3FORMS_ACCESS_KEY` with a free key from https://web3forms.com
3. `index.html`: update Instagram handle, email, pricing (`₹XX,XXX`), demo link and reel links.
4. Add real screenshots in an `images/` folder and swap the placeholder blocks.

## Deploy free on Cloudflare Pages
1. Create a GitHub repo and push these files.
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git.
3. Pick the repo. Framework: None. Build command: leave empty. Output directory: `/`.
4. Deploy. Every `git push` auto-updates the site.

## Or GitHub Pages
Repo Settings > Pages > Deploy from branch > `main` / root.

## Custom domain
Buy a `.in` or `.com` and connect it in the Cloudflare Pages "Custom domains" tab.
