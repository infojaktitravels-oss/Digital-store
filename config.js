// ============ EDIT THIS FILE ONLY — everything on the site comes from here ============
window.STORE = {
  name: "DigiVault",
  heroTitle: "Templates that save you weeks of work",
  heroMark: "weeks of work",
  heroImage: ["images/hero.jpeg","images/hero-1.jpeg"],
  heroInterval: 5,
  announcement: { text: "🎄 Christmas Sale! Special offers upto 51% till 25th December 🎁 Grab your favourite templates before they're gone!", startDate: "2026-12-09", endDate: "2026-12-25", link: "#products" },
  tagline: "Ready-made tools, templates & systems that save you weeks of work.",
  email: "info.farooqui99@gmail.com",
  siteUrl: "https://your-domain.com",       // your final domain (used for SEO tags)
  legalName: "Your Name or Company",         // shown on legal pages and footer
  responseTime: "within 24 hours",
  about: "We build practical digital tools and templates for small businesses and creators. Every product is tested before release and comes with email support.",
  currency: "USD",
  symbol: "$",

  // --- Payments ---
  paypalClientId: "AUhStUGCZbrS-Ufm_iC7yLf4K5M3AYiW-JcYR8IH1dBYT7LG_lfSscp3i0g1xvJ7tffj0SlVrfr9ZYnb",
  payoneerCheckoutUrl: "",   // optional: a Payoneer payment-request/checkout link; button appears when set

  // --- Customer data (orders) ---
  // On Netlify, every order is saved automatically in Netlify > Forms > "orders" (free: 100/month).
  // Optional: also send each order to a Google Sheet via an Apps Script web-app URL (see README).
  orderWebhookUrl: "https://script.google.com/macros/s/AKfycbwDN2GwmMc3b0OlH5rAFBs12GuN5IakVbki1JvxIItx2-UAsn3I8i4t0uFyF_i03o98/exec",
  refundText: "Digital products can't be returned, but if a file is broken or not as described, email us within 7 days and we'll fix it or refund you.",

  categories: ["Templates", "", "", ""],

  // IMAGES: put files in the "images" folder next to index.html.
  // First image in each list = the thumbnail on product cards. Extra images = gallery.
  // File names are case-sensitive on Netlify: keep them lowercase and match exactly.
  products: [
    {
      id: "finance-suite", title: "Small Business Finance Suite", category: "Templates",
      tagline: "Excel workbook: invoices, expenses, profit & cash-flow in one place.",
      price: 19, compareAt: 39,
      images: ["images/finance-1.jpeg"],
      requirements: "Microsoft Excel 2016+ or Google Sheets.", color: "#0F5B4A", badge: "Best seller", format: "Excel (.xlsx)",
      description: "A complete finance workbook for small shops and freelancers. Track sales, expenses, invoices and profit with auto-calculating dashboards. No accounting background needed.",
      includes: ["Invoice generator", "Expense & sales tracker", "Monthly profit dashboard", "Cash-flow forecast", "Setup guide (PDF)"],
      reviews: [ // SAMPLE reviews — replace with real customer reviews before launch ],
        { name: "Rayan archer ", rating: 5, date: "2025-01-12", title: "Saved me hours", text: "Clean layout and the dashboard works out of the box.", verified: true },
        { name: "Tulsi Christopher", rating: 4, date: "2025-02-03", title: "Very useful", text: "Great value. Would love a few more chart types.", verified: true }
      ],
      downloadUrl: "https://drive.google.com/file/d/1Bn-t9zW1cmM1Db35ztiEloLYfldulbxf/view?usp=sharing"
    },

    {
  id: "inventory-system", title: "Inventory Control System", category: "Templates",
  tagline: "Personal Finance Dashboard Spreadsheet | Monthly Budget & Expense Tracker for Excel and Google Sheets | Instant Download.",
  price: 25, compareAt: 49,
  images: ["images/inventory-1.jpeg"],
  requirements: "Microsoft Excel 2016+ or Google Sheets.", color: "#0F5B4A", badge: "New", format: "Excel (.xlsx)",
  description: "A complete, automated inventory management workbook for small businesses. .",
  includes: ["Product & supplier management", "Purchase & sales tracking", "Multi-warehouse support", "Low stock alerts & reorder planner", "Stock movements & adjustments", "Profit & margin analysis", "Slow & fast moving analysis", "Dashboard & printable reports", "User guide, sample data & video tutorial"],
  reviews: [ // SAMPLE reviews — replace with real customer reviews before launch
        { name: "Honey Chomu ", rating: 5, date: "2025-01-12", title: "Peace of mind", text: "Clean layout and the dashboard works out of the box.", verified: true },
        { name: "Bob Shaw", rating: 4, date: "2025-02-03", title: "Very handy and useful", text: "Great value. Would love a few more chart types.", verified: true }
      ],
      downloadUrl: "https://drive.google.com/file/d/1Bn-t9zW1cmM1Db35ztiEloLYfldulbxf/view?usp=sharing"
    },
 
        {
      id: "budget-expense-tracker",
      title: "The Ultimate Monthly Budget & Expense Tracker",
      category: "Templates",
      tagline: "Track income, spending, savings, debt and subscriptions in one clean Excel dashboard.",
      price: 29, compareAt: 59,
      images: ["images/budget-1.jpeg", "images/budget-2.jpeg", "images/budget-3.jpeg", "images/budget-4.jpeg", "images/budget-5.jpeg"],
      requirements: "Microsoft Excel 2016 or newer, or Google Sheets (setup guide included).",
      color: "#3B2F8F", badge: "New", format: "Excel (.xlsx) + PDF guides",
      description: "Take control of your money in one clean dashboard. This tracker turns your income, spending, savings, debt and subscriptions into a clear monthly picture. Type your numbers into the yellow cells and everything else calculates automatically. No spreadsheet skills or finance background needed.",
      includes: [
        "Excel workbook (.xlsx), blank and ready to use",
        "Demo workbook filled with realistic example data",
        "Quick Start Guide (PDF, 1 page)",
        "User Instruction Guide (PDF)",
        "Google Sheets Setup Guide (PDF)"
      ],
      reviews: [ // SAMPLE reviews — replace with real customer reviews before launch
        { name: "Brian gothem ", rating:5.6, date: "2026-10-12", title: "Amazing ", text: "It is really solved my problem .", verified: true },
        { name: "Aliana", rating: 4.3, date: "2026-09-03", title: "Worth it", text: "No regret on my purchase.", verified: true }
      ],

        },   
    

    {
      id: "liquidity-indicator", title: "Liquidity Hunter Pro Indicator", category: "Trading Tools",
      tagline: "TradingView Pine v6 indicator for liquidity sweeps on 5m charts.",
      price: 39, compareAt: 79,
      images: ["images/liquidity-1.jpeg"],
      requirements: "A free or paid TradingView account.", color: "#9A3412", badge: "", format: "Pine Script v6",
      description: "Marks equal highs/lows, sweeps and reaction zones with clean alerts. Educational tool; not financial advice.",
      includes: ["Pine Script source", "Alert setup guide", "Settings cheat-sheet"],
      downloadUrl: "#replace-with-your-file-link"
    },
        {
      id: "liquidity-indicator", title: "Liquidity Hunter Pro Indicator", category: "Trading Tools",
      tagline: "TradingView Pine v6 indicator for liquidity sweeps on 5m charts.",
      price: 39, compareAt: 79,
      images: ["images/liquidity-1.jpeg"],
      requirements: "A free or paid TradingView account.", color: "#9A3412", badge: "", format: "Pine Script v6",
      description: "Marks equal highs/lows, sweeps and reaction zones with clean alerts. Educational tool; not financial advice.",
      includes: ["Pine Script source", "Alert setup guide", "Settings cheat-sheet"],
      downloadUrl: "#replace-with-your-file-link"
    },

        {
      id: "liquidity-indicator", title: "Liquidity Hunter Pro Indicator", category: "Trading Tools",
      tagline: "TradingView Pine v6 indicator for liquidity sweeps on 5m charts.",
      price: 39, compareAt: 79,
      images: ["images/liquidity-1.jpeg"],
      requirements: "A free or paid TradingView account.", color: "#9A3412", badge: "", format: "Pine Script v6",
      description: "Marks equal highs/lows, sweeps and reaction zones with clean alerts. Educational tool; not financial advice.",
      includes: ["Pine Script source", "Alert setup guide", "Settings cheat-sheet"],
      downloadUrl: "#replace-with-your-file-link"
    },
        {
      id: "liquidity-indicator", title: "Liquidity Hunter Pro Indicator", category: "Trading Tools",
      tagline: "TradingView Pine v6 indicator for liquidity sweeps on 5m charts.",
      price: 39, compareAt: 79,
      images: ["images/liquidity-1.jpeg"],
      requirements: "A free or paid TradingView account.", color: "#9A3412", badge: "", format: "Pine Script v6",
      description: "Marks equal highs/lows, sweeps and reaction zones with clean alerts. Educational tool; not financial advice.",
      includes: ["Pine Script source", "Alert setup guide", "Settings cheat-sheet"],
      downloadUrl: "#replace-with-your-file-link"
    },
        {
      id: "liquidity-indicator", title: "Liquidity Hunter Pro Indicator", category: "Trading Tools",
      tagline: "TradingView Pine v6 indicator for liquidity sweeps on 5m charts.",
      price: 39, compareAt: 79,
      images: ["images/liquidity-1.jpeg"],
      requirements: "A free or paid TradingView account.", color: "#9A3412", badge: "", format: "Pine Script v6",
      description: "Marks equal highs/lows, sweeps and reaction zones with clean alerts. Educational tool; not financial advice.",
      includes: ["Pine Script source", "Alert setup guide", "Settings cheat-sheet"],
      downloadUrl: "#replace-with-your-file-link"
    },
        {
      id: "liquidity-indicator", title: "Liquidity Hunter Pro Indicator", category: "Trading Tools",
      tagline: "TradingView Pine v6 indicator for liquidity sweeps on 5m charts.",
      price: 39, compareAt: 79,
      images: ["images/liquidity-1.jpeg"],
      requirements: "A free or paid TradingView account.", color: "#9A3412", badge: "", format: "Pine Script v6",
      description: "Marks equal highs/lows, sweeps and reaction zones with clean alerts. Educational tool; not financial advice.",
      includes: ["Pine Script source", "Alert setup guide", "Settings cheat-sheet"],
      downloadUrl: "#replace-with-your-file-link"
    },
        {
      id: "liquidity-indicator", title: "Liquidity Hunter Pro Indicator", category: "Trading Tools",
      tagline: "TradingView Pine v6 indicator for liquidity sweeps on 5m charts.",
      price: 39, compareAt: 79,
      images: ["images/liquidity-1.jpeg"],
      requirements: "A free or paid TradingView account.", color: "#9A3412", badge: "", format: "Pine Script v6",
      description: "Marks equal highs/lows, sweeps and reaction zones with clean alerts. Educational tool; not financial advice.",
      includes: ["Pine Script source", "Alert setup guide", "Settings cheat-sheet"],
      downloadUrl: "#replace-with-your-file-link"
    },
        {
      id: "liquidity-indicator", title: "Liquidity Hunter Pro Indicator", category: "Trading Tools",
      tagline: "TradingView Pine v6 indicator for liquidity sweeps on 5m charts.",
      price: 39, compareAt: 79,
      images: ["images/liquidity-1.jpeg"],
      requirements: "A free or paid TradingView account.", color: "#9A3412", badge: "", format: "Pine Script v6",
      description: "Marks equal highs/lows, sweeps and reaction zones with clean alerts. Educational tool; not financial advice.",
      includes: ["Pine Script source", "Alert setup guide", "Settings cheat-sheet"],
      downloadUrl: "#replace-with-your-file-link"
    },
        {
      id: "liquidity-indicator", title: "Liquidity Hunter Pro Indicator", category: "Trading Tools",
      tagline: "TradingView Pine v6 indicator for liquidity sweeps on 5m charts.",
      price: 39, compareAt: 79,
      images: ["images/liquidity-1.jpeg"],
      requirements: "A free or paid TradingView account.", color: "#9A3412", badge: "", format: "Pine Script v6",
      description: "Marks equal highs/lows, sweeps and reaction zones with clean alerts. Educational tool; not financial advice.",
      includes: ["Pine Script source", "Alert setup guide", "Settings cheat-sheet"],
      downloadUrl: "#replace-with-your-file-link"
    },
        {
      id: "liquidity-indicator", title: "Liquidity Hunter Pro Indicator", category: "Trading Tools",
      tagline: "TradingView Pine v6 indicator for liquidity sweeps on 5m charts.",
      price: 39, compareAt: 79,
      images: ["images/liquidity-1.jpeg"],
      requirements: "A free or paid TradingView account.", color: "#9A3412", badge: "", format: "Pine Script v6",
      description: "Marks equal highs/lows, sweeps and reaction zones with clean alerts. Educational tool; not financial advice.",
      includes: ["Pine Script source", "Alert setup guide", "Settings cheat-sheet"],
      downloadUrl: "#replace-with-your-file-link"
    },
        {
      id: "liquidity-indicator", title: "Liquidity Hunter Pro Indicator", category: "Trading Tools",
      tagline: "TradingView Pine v6 indicator for liquidity sweeps on 5m charts.",
      price: 39, compareAt: 79,
      images: ["images/liquidity-1.jpeg"],
      requirements: "A free or paid TradingView account.", color: "#9A3412", badge: "", format: "Pine Script v6",
      description: "Marks equal highs/lows, sweeps and reaction zones with clean alerts. Educational tool; not financial advice.",
      includes: ["Pine Script source", "Alert setup guide", "Settings cheat-sheet"],
      downloadUrl: "#replace-with-your-file-link"
    },
    
    {
      id: "viralforge", title: "ViralForge AI (Deployable)", category: "Software",
      tagline: "Turn long videos into short vertical clips — self-host it.",
      price: 49, compareAt: 99,
      images: ["images/viralforge-1.jpeg"],
      requirements: "Node.js or Python hosting of your choice.", color: "#0E7490", badge: "Source code", format: "ZIP (source)",
      description: "A deployable video-repurposing app. Host it yourself and build your own clipping service or use it for your channels.",
      includes: ["Full source code", "Deployment guide", "Environment template"],
      downloadUrl: "#replace-with-your-file-link"
    }
  ],

  faq: [
    ["How do I get my files?", "Right after payment you'll see a download page with your links. Save them — you can re-download anytime from the same links."],
    ["Do you offer refunds?", "Digital products can't be returned, but if a file is broken or not as described, email us within 7 days and we'll fix it or refund you."],
    ["Which payment methods work?", "PayPal (cards, balance and local methods where supported)."],
    ["Can I use the products commercially?", "Yes, for your own business or clients. Reselling or redistributing the files themselves is not allowed."]
  ]
};
