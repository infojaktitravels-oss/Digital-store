# DigiVault – Digital Product Store

Static site (no build step). Edit `config.js`, push to GitHub, it deploys.

## Files
- `index.html` store, product pages, cart, checkout (all logic)
- `config.js` **the only file you normally edit**: name, email, products, images, reviews, PayPal ID
- `privacy.html`, `terms.html`, `refund.html` trust/legal pages (fill from config.js)
- `404.html`, `robots.txt`, `sitemap.xml`, `_headers`, `.nojekyll`, `.gitignore`

## 1. Put it on GitHub (no command line needed)
1. github.com > **New repository** (name e.g. `my-store`).
2. **Add file > Upload files**, drag in everything from this folder, **Commit changes**.
3. To change anything later: open the file on GitHub, click the pencil icon, edit, **Commit**.

(With Git installed: `git init && git add . && git commit -m "init" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`)

## 2. Choose where it goes live
| Host | Forms (orders/reviews/contact) | Private repo | Notes |
|---|---|---|---|
| **Netlify from GitHub (recommended)** | Works | Free | Add new site > Import from Git, build command empty, publish dir `/` |
| Cloudflare Pages | Not supported | Free | Use `orderWebhookUrl` (Google Sheet) for orders |
| GitHub Pages | Not supported | Paid plan only | Settings > Pages > Deploy from `main` |

Netlify Forms only work when hosted on Netlify. On other hosts use the Google Sheet webhook (see below) and the mailto links.

## 3. Before going live (checklist)
- [ ] Replace name, email, `siteUrl`, `legalName`, `about` in config.js
- [ ] Replace placeholder products, prices, descriptions
- [ ] Add real images in `images/` and list them per product
- [ ] **Delete the sample reviews** (or replace with real ones)
- [ ] Replace `your-domain.com` in `robots.txt` and `sitemap.xml`
- [ ] Add PayPal Client ID (developer.paypal.com > Live app)
- [ ] Put real `downloadUrl` links (private cloud links)
- [ ] Have the legal pages reviewed for your country
- [ ] Do a real test purchase with a small amount

## 4. Security: important
- **If your repo is public, anyone can read everything in it.** Never put paid files, PayPal Secret keys or passwords in the repo. Host paid files on a private link (Google Drive, Dropbox, Cloudflare R2) and paste only the link into `downloadUrl`.
- Only the PayPal **Client ID** goes in config.js, never the Secret.
- Upgrade when sales grow: a serverless function that checks the PayPal payment and returns an expiring download link.

## 5. Customer data & reviews
- Netlify: orders appear in Site > Forms > `orders`, reviews in `reviews`, messages in `contact`. Free plan: 100 submissions/month.
- Google Sheet log (works on any host): Sheet > Extensions > Apps Script, paste:
```js
function doPost(e){
  const o=JSON.parse(e.postData.contents);
  SpreadsheetApp.getActiveSheet().appendRow([o.date,o.orderId,o.name,o.email,o.payerEmail,o.items,o.total]);
  return ContentService.createTextOutput('ok');
}
```
Deploy > Web app > Execute as Me, access Anyone. Put the URL in `orderWebhookUrl`.
- Customer-submitted reviews are not shown automatically. Copy approved ones into `reviews` in config.js.

## 6. Building trust (do these, they matter more than design)
- Use real photos/screenshots and real reviews only. Never invent customer counts or testimonials.
- Use a business email on your own domain, not Gmail.
- Answer support messages within the time stated in `responseTime`.
- Offer a free sample/preview file for each product.
- Add a short demo video or screenshots in each product's gallery.

## Known limitation
Product pages use `/#/p/<id>` links, which Google does not index separately. The home page and legal pages are indexable. If you later want each product to rank in search, we can generate real `/p/<id>.html` pages.
