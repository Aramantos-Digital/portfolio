# Aramantos Digital - Portfolio Site

Official website for Aramantos Digital, an Irish software company building privacy-first verification and accountability tools.

**Live:** [aramantos.dev](https://aramantos.dev)

## Products

- **[ProveChain](https://provechain.aramantos.dev)** - Bitcoin-anchored file integrity verification (Live)
- **[TimeAnchor](https://timeanchor.aramantos.dev)** - Independent proof verification, client-side (Live)
- **SignaSeal** - Digital signatures with tamper-proof records (Coming Q2 2026)
- **Vigilo Verify** - Continuous file integrity monitoring (Coming Q3 2026)
- **DevAudit** - Security scanning for development environments (Planned)
- **SRE Chaos Challenge** - Controlled chaos engineering sandbox (Planned)

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS + electric blue theme override
- **Animations:** Framer Motion
- **Deployment:** Vercel
- **Language:** TypeScript

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Homepage with product showcase and principles |
| `/products` | Full product ecosystem with tiered sections |
| `/mission` | The accountability thesis and philosophy |
| `/about` | Founder story, company origin, business model |
| `/privacy` | Privacy policy (GDPR-compliant) |
| `/terms` | Terms of service |
| `/dpa` | Data Processing Agreement |
| `/test` | Style demos and component playground (dev only) |
| `/tesla/callback` | Tesla OAuth callback |

## Development

```bash
npm install     # Install dependencies
npm run dev     # Run development server (localhost:3000)
npm run build   # Build for production
npm start       # Start production server
```

## Project Structure

```
portfolio-site/
├── app/
│   ├── page.tsx              # Homepage
│   ├── products/page.tsx     # Products page
│   ├── mission/page.tsx      # Mission page
│   ├── about/page.tsx        # About page
│   ├── privacy/page.tsx      # Privacy policy
│   ├── terms/page.tsx        # Terms of service
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   └── theme-electric-blue.css # Theme override
├── components/
│   ├── Navigation.tsx        # Navbar with mobile menu + animated active underline
│   ├── Footer.tsx            # Footer (copyright, tagline, legal links)
│   ├── ScrollIndicator.tsx   # Scroll indicator (page + container modes)
│   └── ForcedDarkModeDetector.tsx  # Android forced dark mode banner
├── public/
│   ├── logo-nav.png          # Navbar logo
│   ├── logo-watermark.png    # Background watermark
│   ├── founder.jpg           # Founder photo (About page)
│   ├── provechain-logo.png   # Product logos
│   ├── timeanchor-logo.png
│   └── signaseal-logo.png
├── private/
│   ├── MISSION_PAGE_BUILDING_BLOCKS.md  # Founder's words for mission content
│   ├── LEGAL_REVIEW_BUNDLE.md           # Legal content for review
│   ├── GEMINI_PROMPT_LEGAL_REVIEW.md    # Legal review prompt
│   └── GEMINI_PROMPT_SIGNASEAL_COMPETITIVE.md  # Competitive analysis prompt
└── .claude/                  # Project documentation
```

## Design System

- **Theme:** Electric blue override via `data-theme="electric-blue"` on html
- **Brand colors:** Burgundy (#991b1b), Gold/Yellow (#eab308)
- **Background:** Dark (gray-900) with watermark and gradient overlay
- **H2 underlines:** Separate block element (renders only at bottom when text wraps)
- **Per-product brand colors** on products page (inline styles for glow, gradients, buttons)
- **Frost glass:** Four variants (light, dark, warm, cold) defined in globals.css
- **Active nav underline:** Spring-animated electric blue underline glides between links
- **Scroll indicator:** Mouse icon with directional arrows (page + container modes)

## Deployment

Deployed on Vercel with auto-deploy on push to master.

## Email Routing

- `john@aramantos.dev` - Personal contact, sales, general enquiries
- `support@aramantos.dev` - Legal, technical support, policy questions

## Content

- **Navbar order:** Home, Products, Mission, About, Contact (button)
- **Cross-linking:** Every page links to the other two main pages via bottom CTAs
- **Footer:** Matches pattern from ProveChain/TimeAnchor/SignaSeal apps

## License

Website code: Proprietary
Content: (c) 2026 Aramantos Digital
