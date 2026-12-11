# Buying Guide Lab (`buyguidelab.com`)

Independent, specification-driven U.S. Home & Kitchen Appliances buying guides built with **Astro 5** (`output: 'static'`) for zero-cost static hosting on **Cloudflare Pages**.

## Project Structure

```text
buyguidelab-astro/
├── astro.config.mjs              # Astro 5 static output + site URL
├── package.json
├── public/
│   ├── robots.txt                # Search crawler rules & sitemap pointer
│   └── images/
│       ├── og-default.svg        # Default Open Graph preview
│       └── covers/*.svg          # 12 local minimalist SVG guide covers
├── scripts/
│   ├── verify-site.mjs           # Word count, link, placeholder & dist verifier
│   └── offline-build.mjs         # Zero-dependency static preview builder (offline fallback)
└── src/
    ├── config/site.ts            # SINGLE SOURCE OF TRUTH: site name, domain, nav, verification meta
    ├── content.config.ts         # Astro 5 Content Layer schema
    ├── content/guides/*.md       # 12 original buying guides (4 categories x 3 guides)
    ├── components/               # Header, Footer, SearchBar
    ├── layouts/                  # BaseLayout (SEO/OG/Meta), GuideLayout (Disclosure + Verdict)
    ├── pages/
    │   ├── index.astro           # Homepage
    │   ├── category/[category].astro
    │   ├── guides/[slug].astro
    │   ├── about.astro           # Compliance Page 1
    │   ├── editorial-policy.astro# Compliance Page 2
    │   ├── affiliate-disclosure.astro # Compliance Page 3
    │   ├── privacy-policy.astro  # Compliance Page 4
    │   ├── contact.astro         # Compliance Page 5
    │   ├── sitemap.xml.ts        # Static sitemap.xml generator
    │   └── search-index.json.ts  # Static client-side search index
    └── styles/global.css         # Wirecutter-inspired editorial CSS
```

## 1-Minute Affiliate Platform Verification (PartnerBoost / Impact / ShareASale)

Open **`src/config/site.ts`** and locate `verificationMeta` (lines 72–77):

```ts
  verificationMeta: {
    partnerboost: '', // Paste the content="..." token here
    impact: '',       // Paste the impact-site-verification token here
    shareasale: '',   // Paste the shareasale-verification token here
    googleSiteVerification: '',
  },
```

If an affiliate platform uses a custom meta `name`, add an entry to `extraVerificationTags` right below it:

```ts
  extraVerificationTags: [
    { name: 'fo-verify', content: 'your-token-here' },
  ],
```

`BaseLayout.astro` automatically injects any non-empty verification `<meta>` tags into the `<head>` of every page on the site.

## Changing Domain or Brand Settings

To switch domains or rebrand:
1. Update `name`, `domain`, `url`, `contactEmail`, and `partnershipsEmail` in **`src/config/site.ts`**.
2. Update `site` in **`astro.config.mjs`**.
3. Update the `Sitemap:` URL in **`public/robots.txt`**.

## Local Development & Verification

```bash
npm install
npm run dev       # Start local Astro dev server
npm run build     # Build static dist/ with Astro 5 + run link/compliance verifier
npm run verify    # Verify content word counts, zero placeholders, and zero fake links
```

## Deploying to Cloudflare Pages (Free Tier)

1. Push this repository to GitHub or GitLab.
2. In Cloudflare Dashboard, go to **Workers & Pages > Create > Pages > Connect to Git**.
3. Set the build settings:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node.js version:** `18` or `20` (set `NODE_VERSION=20` in Environment Variables if needed)
4. Attach your custom domain (`buyguidelab.com`) under **Custom domains**.

## Post-Approval Affiliate Link Replacement

Before affiliate platform approval, all guides use clean `<div class="product-ref-card">` blocks with `Merchant Link Pending Approval` buttons (`href="#product-reference"`). Once PartnerBoost, Impact, or ShareASale approves your account, replace those `href` attributes with your verified tracking links and keep `rel="nofollow sponsored"` on outbound merchant links.
