/**
 * Central Tool Registry
 * Contains metadata for all 250+ tools to enable dynamic discovery
 */

const toolRegistry = [
    // 1. EDITORS & CONTENT
    {
        id: 'word-editor',
        name: 'Word Editor',
        desc: 'Full-featured document editing in your browser.',
        icon: 'fas fa-file-word',
        category: 'editors',
        url: 'tools/word-editor.html'
    },
    {
        id: 'spreadsheet-tool',
        name: 'Spreadsheet Tool',
        desc: 'Excel-style data management and analysis.',
        icon: 'fas fa-file-excel',
        category: 'editors',
        url: 'tools/spreadsheet-tool.html'
    },
    {
        id: 'markdown-editor',
        name: 'Markdown Editor',
        desc: 'Live preview markdown writing and export.',
        icon: 'fab fa-markdown',
        category: 'editors',
        url: 'tools/markdown-editor.html'
    },
    {
        id: 'note-taker',
        name: 'Private Notes',
        desc: 'Secure, local-only note taking utility.',
        icon: 'fas fa-sticky-note',
        category: 'editors',
        url: 'tools/note-taker.html'
    },
    {
        id: 'book-reader',
        name: 'Ebook Reader',
        desc: 'Read EPUB and PDF books with distraction-free UI.',
        icon: 'fas fa-book-open',
        category: 'editors',
        url: 'tools/book-reader.html'
    },
    {
        id: 'sketch-pad',
        name: 'Sketch Pad Pro',
        desc: 'Professional sketching, notes, and image hub.',
        icon: 'fas fa-pen-nib',
        category: 'editors',
        url: 'tools/sketch-pad.html'
    },
    {
        id: 'presenter-editor',
        name: 'Slide Presenter',
        desc: 'Create and present professional slide decks.',
        icon: 'fas fa-presentation',
        category: 'editors',
        url: 'tools/presenter-editor.html'
    },
    {
        id: 'readability',
        name: 'Readability Tool',
        desc: 'Analyze text complexity and reading level.',
        icon: 'fas fa-glasses',
        category: 'editors',
        url: 'tools/readability.html'
    },
    {
        id: 'content-calendar',
        name: 'Content Calendar',
        desc: 'Interactive planning tool for social strategy.',
        icon: 'fas fa-calendar-alt',
        category: 'editors',
        url: 'tools/content-calendar.html'
    },
    {
        id: 'snippets',
        name: 'Code Snippets',
        desc: 'Organize and save reusable code blocks.',
        icon: 'fas fa-paste',
        category: 'editors',
        url: 'tools/snippets.html'
    },
    {
        id: 'jd-generator',
        name: 'JD Generator',
        desc: 'Select from 20+ roles and generate professional job descriptions.',
        icon: 'fas fa-file-contract',
        category: 'hr',
        url: 'tools/jd-generator.html'
    },
    {
        id: 'interview-prep',
        name: 'Interview Prep',
        desc: 'Expert role-based questions and answer guides.',
        icon: 'fas fa-user-graduate',
        category: 'hr',
        url: 'tools/interview-prep.html'
    },
    {
        id: 'offer-letter-gen',
        name: 'Offer Letter Gen',
        desc: 'Generate customized professional job offer letters.',
        icon: 'fas fa-envelope-open-text',
        category: 'hr',
        url: 'tools/offer-letter-gen.html'
    },
    {
        id: 'performance-review',
        name: 'Performance Review',
        desc: 'Structured templates for student or employee appraisals.',
        icon: 'fas fa-award',
        category: 'hr',
        url: 'tools/performance-review.html'
    },
    {
        id: 'onboarding-wizard',
        name: 'Onboarding Wizard',
        desc: 'Interactive transition guide for new team members.',
        icon: 'fas fa-map-signs',
        category: 'hr',
        url: 'tools/onboarding-wizard.html'
    },
    {
        id: 'meeting-agenda',
        name: 'Meeting Agenda',
        desc: 'Structure your sessions with timers and action items.',
        icon: 'fas fa-list-ul',
        category: 'hr',
        url: 'tools/meeting-agenda.html'
    },
    {
        id: 'time-card',
        name: 'Time Card Pro',
        desc: 'Professional project hour logs with CSV export.',
        icon: 'fas fa-stopwatch',
        category: 'hr',
        url: 'tools/time-card.html'
    },
    {
        id: 'leave-tracker',
        name: 'Leave Tracker',
        desc: 'Monitor vacation and PTO balances in your browser.',
        icon: 'fas fa-calendar-check',
        category: 'hr',
        url: 'tools/leave-tracker.html'
    },
    {
        id: 'reimbursement-form',
        name: 'Expense Report',
        desc: 'Generate professional reimbursement forms with total logic.',
        icon: 'fas fa-money-bill-wave',
        category: 'hr',
        url: 'tools/reimbursement-form.html'
    },

    // 2. ADVANCED PDF POWER SUITE
    {
        id: 'pdf-merge',
        name: 'PDF Merger',
        desc: 'Combine multiple PDFs into one file securely.',
        icon: 'fas fa-layer-group',
        category: 'converters',
        url: 'tools/pdf-merge.html'
    },
    {
        id: 'pdf-split',
        name: 'PDF Splitter',
        desc: 'Extract pages or split documents by range.',
        icon: 'fas fa-columns',
        category: 'converters',
        url: 'tools/pdf-split.html'
    },
    {
        id: 'pdf-watermark',
        name: 'PDF Watermarker',
        desc: 'Add text stamps for branding and security.',
        icon: 'fas fa-stamp',
        category: 'converters',
        url: 'tools/pdf-watermark.html'
    },
    {
        id: 'pdf-number',
        name: 'Page Numberer',
        desc: 'Insert sequential numbering into documents.',
        icon: 'fas fa-list-ol',
        category: 'converters',
        url: 'tools/pdf-number.html'
    },
    {
        id: 'pdf-metadata',
        name: 'Metadata Editor',
        desc: 'Edit PDF Author, Title, and SEO properties.',
        icon: 'fas fa-id-card',
        category: 'converters',
        url: 'tools/pdf-metadata.html'
    },
    {
        id: 'pdf-password',
        name: 'PDF Password',
        desc: 'Protect or unlock PDF files with passwords.',
        icon: 'fas fa-lock',
        category: 'converters',
        url: 'tools/pdf-password.html'
    },
    {
        id: 'pdf-converter',
        name: 'PDF Converter',
        desc: 'Convert various formats to and from PDF.',
        icon: 'fas fa-sync',
        category: 'converters',
        url: 'tools/pdf-converter.html'
    },
    {
        id: 'pdf-editor',
        name: 'PDF Pro Editor',
        desc: 'Edit text, images, and layout in PDF documents.',
        icon: 'fas fa-file-signature',
        category: 'converters',
        url: 'tools/pdf-editor.html'
    },

    // 3. FINANCE & BUSINESS
    {
        id: 'mortgage-calc',
        name: 'Mortgage Calc',
        desc: 'Calculate monthly payments and interest.',
        icon: 'fas fa-home',
        category: 'finance',
        url: 'tools/mortgage-calc.html'
    },
    {
        id: 'roi-calc',
        name: 'ROI Calculator',
        desc: 'Return on Investment analysis for projects.',
        icon: 'fas fa-chart-line',
        category: 'finance',
        url: 'tools/roi-calc.html'
    },
    {
        id: 'paycheck-calc',
        name: 'Paycheck Estimator',
        desc: 'Net take-home pay with progressive tax.',
        icon: 'fas fa-wallet',
        category: 'finance',
        url: 'tools/paycheck-calc.html'
    },
    {
        id: 'cpc-calc',
        name: 'CPC Calculator',
        desc: 'Calculate Cost Per Click for ad campaigns.',
        icon: 'fas fa-cursor',
        category: 'finance',
        url: 'tools/cpc-calc.html'
    },
    {
        id: 'cpm-calc',
        name: 'CPM Calculator',
        desc: 'Estimate Cost Per Thousand impressions.',
        icon: 'fas fa-eye',
        category: 'finance',
        url: 'tools/cpm-calc.html'
    },
    {
        id: 'overtime-calc',
        name: 'Overtime Calc',
        desc: 'Calculate hourly pay with extra hours.',
        icon: 'fas fa-stopwatch',
        category: 'finance',
        url: 'tools/overtime-calc.html'
    },
    {
        id: 'tax-calc',
        name: 'Sales Tax Calc',
        desc: 'Recursive forward and reverse tax solver.',
        icon: 'fas fa-receipt',
        category: 'finance',
        url: 'tools/tax-calc.html'
    },
    {
        id: 'currency-converter',
        name: 'Currency Calc',
        desc: 'Live exchange rates for 150+ currencies.',
        icon: 'fas fa-coins',
        category: 'finance',
        url: 'tools/currency-converter.html'
    },
    {
        id: 'loan-compare',
        name: 'Loan Comparison',
        desc: 'Compare different loan offers side-by-side.',
        icon: 'fas fa-balance-scale-left',
        category: 'finance',
        url: 'tools/loan-compare.html'
    },
    {
        id: 'inflation-calc',
        name: 'Inflation Calc',
        desc: 'Adjust historical pricing for today.',
        icon: 'fas fa-gas-pump',
        category: 'finance',
        url: 'tools/inflation-calc.html'
    },
    {
        id: 'margin-calc',
        name: 'Margin Calculator',
        desc: 'Calculate profit margins and markups.',
        icon: 'fas fa-percentage',
        category: 'finance',
        url: 'tools/margin-calc.html'
    },
    {
        id: 'discount-calc',
        name: 'Discount Calc',
        desc: 'Determine savings on sales and coupons.',
        icon: 'fas fa-tags',
        category: 'finance',
        url: 'tools/discount-calc.html'
    },
    {
        id: 'payroll-cost',
        name: 'Payroll Cost',
        desc: 'Estimate total cost of hiring employees.',
        icon: 'fas fa-users-cog',
        category: 'finance',
        url: 'tools/payroll-cost.html'
    },

    // 4. TRAVEL & LOGISTICS
    {
        id: 'time-zone-planner',
        name: 'Time Zone Planner',
        desc: 'Coordinate meetings across global time zones.',
        icon: 'fas fa-clock',
        category: 'travel',
        url: 'tools/time-zone-planner.html'
    },
    {
        id: 'visa-checker',
        name: 'Visa Requirement',
        desc: 'Check mobility status for global passports.',
        icon: 'fas fa-passport',
        category: 'travel',
        url: 'tools/visa-checker.html'
    },
    {
        id: 'flight-comp-calc',
        name: 'Flight Claims',
        desc: 'Estimate EU261 delay compensation payout.',
        icon: 'fas fa-plane-arrival',
        category: 'travel',
        url: 'tools/flight-comp-calc.html'
    },
    {
        id: 'packing-list-gen',
        name: 'Packing Wizard',
        desc: 'Smart checklists based on trip climate.',
        icon: 'fas fa-suitcase-rolling',
        category: 'travel',
        url: 'tools/packing-list-gen.html'
    },
    {
        id: 'travel-cost-est',
        name: 'Travel Estimator',
        desc: 'Total trip budget for solo or group travel.',
        icon: 'fas fa-map-marked-alt',
        category: 'travel',
        url: 'tools/travel-cost-est.html'
    },

    // 5. EVENT PLANNING
    {
        id: 'guest-list',
        name: 'Guest List Pro',
        desc: 'Manage RSVPs and contact info securely.',
        icon: 'fas fa-users',
        category: 'events',
        url: 'tools/guest-list.html'
    },
    {
        id: 'seating-chart',
        name: 'Seating Chart',
        desc: 'Visual table assignment with drag-and-drop.',
        icon: 'fas fa-chair',
        category: 'events',
        url: 'tools/seating-chart.html'
    },
    {
        id: 'catering-calc',
        name: 'Catering Calc',
        desc: 'Estimate food and portions for any guest count.',
        icon: 'fas fa-utensils',
        category: 'events',
        url: 'tools/catering-calc.html'
    },
    {
        id: 'countdown',
        name: 'Event Countdown',
        desc: 'Create visual timers for your big milestones.',
        icon: 'fas fa-hourglass-half',
        category: 'events',
        url: 'tools/countdown.html'
    },
    {
        id: 'event-budget',
        name: 'Event Budgeter',
        desc: 'Track expenses and variances for projects.',
        icon: 'fas fa-file-invoice-dollar',
        category: 'events',
        url: 'tools/event-budget.html'
    },

    // 6. DEVELOPER UTILITIES
    {
        id: 'json-formatter',
        name: 'JSON Formatter',
        desc: 'Clean, validate, and beautify JSON data.',
        icon: 'fas fa-brackets-curly',
        category: 'dev',
        url: 'tools/json-formatter.html'
    },
    {
        id: 'jwt-debugger',
        name: 'JWT Debugger',
        desc: 'Decode and verify JSON Web Tokens.',
        icon: 'fas fa-key',
        category: 'dev',
        url: 'tools/jwt-debugger.html'
    },
    {
        id: 'regex-tester',
        name: 'Regex Tester',
        desc: 'Real-time regular expression playground.',
        icon: 'fas fa-terminal',
        category: 'dev',
        url: 'tools/regex-tester.html'
    },
    {
        id: 'hash-generator',
        name: 'Hash Generator',
        desc: 'MD5, SHA-1, and SHA-256 secure hashing.',
        icon: 'fas fa-shield-alt',
        category: 'dev',
        url: 'tools/hash-generator.html'
    },
    {
        id: 'qr-generator',
        name: 'QR Generator',
        desc: 'Generate high-res custom QR codes.',
        icon: 'fas fa-qrcode',
        category: 'dev',
        url: 'tools/qr-generator.html'
    },
    {
        id: 'js-sandbox',
        name: 'JS Sandbox',
        desc: 'Run and test JavaScript snippets safely.',
        icon: 'fab fa-js-square',
        category: 'dev',
        url: 'tools/js-sandbox.html'
    },
    {
        id: 'crontab-gen',
        name: 'Crontab Gen',
        desc: 'Build cron schedule expressions easily.',
        icon: 'fas fa-calendar-times',
        category: 'dev',
        url: 'tools/crontab-gen.html'
    },
    {
        id: 'css-minifier',
        name: 'CSS Minifier',
        desc: 'Compress CSS for better web performance.',
        icon: 'fab fa-css3',
        category: 'dev',
        url: 'tools/css-minifier.html'
    },
    {
        id: 'html-minifier',
        name: 'HTML Minifier',
        desc: 'Minify HTML to reduce page load time.',
        icon: 'fas fa-window-maximize',
        category: 'dev',
        url: 'tools/html-minifier.html'
    },
    {
        id: 'js-minifier',
        name: 'JS Minifier',
        desc: 'Optimize JS code for deployment.',
        icon: 'fab fa-js',
        category: 'dev',
        url: 'tools/js-minifier.html'
    },
    {
        id: 'json-csv',
        name: 'JSON to CSV',
        desc: 'Convert data between JSON and CSV formats.',
        icon: 'fas fa-file-csv',
        category: 'dev',
        url: 'tools/json-csv.html'
    },
    {
        id: 'json-schema',
        name: 'Schema Gen',
        desc: 'Inferred JSON Schema from object data.',
        icon: 'fas fa-sitemap',
        category: 'dev',
        url: 'tools/json-schema.html'
    },
    {
        id: 'barcode-gen',
        name: 'Barcode Gen',
        desc: 'Generate common barcode formats like UPC.',
        icon: 'fas fa-barcode',
        category: 'dev',
        url: 'tools/barcode-gen.html'
    },
    {
        id: 'sku-gen',
        name: 'SKU Generator',
        desc: 'Create unique SKU codes for products.',
        icon: 'fas fa-box',
        category: 'dev',
        url: 'tools/sku-gen.html'
    },
    {
        id: 'url-parser',
        name: 'URL Parser',
        desc: 'Parse and inspect URL components.',
        icon: 'fas fa-link',
        category: 'dev',
        url: 'tools/url-parser.html'
    },
    {
        id: 'mock-gen',
        name: 'Mock Data Gen',
        desc: 'Generate fake data for testing APIs.',
        icon: 'fas fa-database',
        category: 'dev',
        url: 'tools/mock-gen.html'
    },
    {
        id: 'http-headers',
        name: 'Header Viewer',
        desc: 'Inspect HTTP response headers for URLs.',
        icon: 'fas fa-server',
        category: 'dev',
        url: 'tools/http-headers.html'
    },

    // 7. LIFESTYLE & HEALTH
    {
        id: 'bmi-calc',
        name: 'BMI Calculator',
        desc: 'Precision Body Mass Index classification.',
        icon: 'fas fa-weight',
        category: 'lifestyle',
        url: 'tools/bmi-calc.html'
    },
    {
        id: 'macros-calc',
        name: 'Macro Tracker',
        desc: 'BMR and TDEE calorie benchmarks.',
        icon: 'fas fa-egg',
        category: 'lifestyle',
        url: 'tools/macros-calc.html'
    },
    {
        id: 'hydration-calc',
        name: 'Hydration Tool',
        desc: 'Calculate your daily water intake goals.',
        icon: 'fas fa-tint',
        category: 'lifestyle',
        url: 'tools/hydration-calc.html'
    },
    {
        id: 'pomodoro',
        name: 'Pomodoro Timer',
        desc: 'Focus tool for productivity sessions.',
        icon: 'fas fa-hourglass-start',
        category: 'lifestyle',
        url: 'tools/pomodoro.html'
    },
    {
        id: 'habit-tracker',
        name: 'Habit Tracker',
        desc: 'Daily streak monitor for new routines.',
        icon: 'fas fa-check-double',
        category: 'lifestyle',
        url: 'tools/habit-tracker.html'
    },
    {
        id: 'todo',
        name: 'Task Master',
        desc: 'Simple, powerful local TODO list tool.',
        icon: 'fas fa-clipboard-list',
        category: 'lifestyle',
        url: 'tools/todo.html'
    },
    {
        id: 'ideal-weight',
        name: 'Ideal Weight',
        desc: 'Calculate targets based on height/frame.',
        icon: 'fas fa-male',
        category: 'lifestyle',
        url: 'tools/ideal-weight.html'
    },
    {
        id: 'color-palette',
        name: 'Color Palette',
        desc: 'Generate professional color schemes.',
        icon: 'fas fa-palette',
        category: 'lifestyle',
        url: 'tools/color-palette.html'
    },
    {
        id: 'font-viewer',
        name: 'Font Viewer',
        desc: 'Preview local and Google fonts easily.',
        icon: 'fas fa-font',
        category: 'lifestyle',
        url: 'tools/font-viewer.html'
    },

    // 8. LEGAL & COMPLIANCE
    {
        id: 'nda-gen',
        name: 'NDA Generator',
        desc: 'Generate professional Non-Disclosure Agreements.',
        icon: 'fas fa-file-contract',
        category: 'legal',
        url: 'tools/nda-gen.html'
    },
    {
        id: 'privacy-gen',
        name: 'Privacy Policy',
        desc: 'GDPR/CCPA compliant policy builder.',
        icon: 'fas fa-user-secret',
        category: 'legal',
        url: 'tools/privacy-gen.html'
    },
    {
        id: 'disclaimer-gen',
        name: 'Disclaimer Gen',
        desc: 'Limit liability for blogs and sites.',
        icon: 'fas fa-shield-alt',
        category: 'legal',
        url: 'tools/disclaimer-gen.html'
    },
    {
        id: 'tos-gen',
        name: 'Terms of Service',
        desc: 'Establish clear rules for your app users.',
        icon: 'fas fa-gavel',
        category: 'legal',
        url: 'tools/tos-gen.html'
    },
    {
        id: 'clause-library',
        name: 'Clause Library',
        desc: 'Database of common legal language.',
        icon: 'fas fa-book-reader',
        category: 'legal',
        url: 'tools/clause-library.html'
    },
    {
        id: 'resignation-gen',
        name: 'Resignation Gen',
        desc: 'Professional templates for quitting.',
        icon: 'fas fa-door-open',
        category: 'legal',
        url: 'tools/resignation-gen.html'
    },
    {
        id: 'bio-link',
        name: 'Bio Link Tool',
        desc: 'Create personalized link-in-bio pages.',
        icon: 'fas fa-user-circle',
        category: 'lifestyle',
        url: 'tools/bio-link.html'
    },

    // 9. SECURITY & IDENTITY
    {
        id: 'password-analyzer',
        name: 'Password Entropy',
        desc: 'Deep analysis of password strength.',
        icon: 'fas fa-mask',
        category: 'security',
        url: 'tools/password-analyzer.html'
    },
    {
        id: 'secure-keygen',
        name: 'Secret Generator',
        desc: 'High-entropy keys and crypto secrets.',
        icon: 'fas fa-key',
        category: 'security',
        url: 'tools/secure-keygen.html'
    },
    {
        id: 'encryptor',
        name: 'Text Encryptor',
        desc: 'AES-256 browser-side text encryption.',
        icon: 'fas fa-user-lock',
        category: 'security',
        url: 'tools/encryptor.html'
    },
    {
        id: 'pass-checker',
        name: 'Breach Check',
        desc: 'Verify if your password was leaked.',
        icon: 'fas fa-bug',
        category: 'security',
        url: 'tools/pass-checker.html'
    },
    {
        id: 'password-gen',
        name: 'Password Gen',
        desc: 'Quick random secure password creator.',
        icon: 'fas fa-fingerprint',
        category: 'security',
        url: 'tools/password-gen.html'
    },
    {
        id: 'data-wiper',
        name: 'File Shredder',
        desc: 'Overwrites data for secure deletion.',
        icon: 'fas fa-eraser',
        category: 'security',
        url: 'tools/data-wiper.html'
    },
    {
        id: 'vault',
        name: 'Secure Vault',
        desc: 'Offline password manager in browser.',
        icon: 'fas fa-vault',
        category: 'security',
        url: 'tools/vault.html'
    },

    // 10. MARKETING & SEO
    {
        id: 'ads-revenue',
        name: 'Ads Revenue',
        desc: 'Estimate platform earnings based on traffic.',
        icon: 'fas fa-chart-pie',
        category: 'marketing',
        url: 'tools/ads-revenue.html'
    },
    {
        id: 'alt-gen',
        name: 'Alt Text Gen',
        desc: 'Describe images for accessibility and SEO.',
        icon: 'fas fa-image',
        category: 'marketing',
        url: 'tools/alt-gen.html'
    },
    {
        id: 'backlink-checker',
        name: 'Backlink Check',
        desc: 'Monitor incoming domain authority links.',
        icon: 'fas fa-link',
        category: 'marketing',
        url: 'tools/backlink-checker.html'
    },
    {
        id: 'keyword-density',
        name: 'Keyword Density',
        desc: 'Analyze word frequency in your content.',
        icon: 'fas fa-text-height',
        category: 'marketing',
        url: 'tools/keyword-density.html'
    },
    {
        id: 'keyword-gen',
        name: 'Keyword Wizard',
        desc: 'Long-tail semantic keyword discovery.',
        icon: 'fas fa-magic',
        category: 'marketing',
        url: 'tools/keyword-gen.html'
    },
    {
        id: 'meta-generator',
        name: 'Meta Tag Gen',
        desc: 'Optimize head tags for search engines.',
        icon: 'fas fa-code-branch',
        category: 'marketing',
        url: 'tools/meta-generator.html'
    },
    {
        id: 'robots-generator',
        name: 'Robots.txt Gen',
        desc: 'Configure crawl rules for search bots.',
        icon: 'fas fa-robot',
        category: 'marketing',
        url: 'tools/robots-generator.html'
    },
    {
        id: 'sitemap-generator',
        name: 'Sitemap Gen',
        desc: 'Build XML sitemaps for site indexing.',
        icon: 'fas fa-map',
        category: 'marketing',
        url: 'tools/sitemap-generator.html'
    },
    {
        id: 'utm-builder',
        name: 'UTM Campaign',
        desc: 'Tag URLs for marketing tracking analytics.',
        icon: 'fas fa-bullhorn',
        category: 'marketing',
        url: 'tools/utm-builder.html'
    },
    {
        id: 'web-scraper',
        name: 'Web Scraper',
        desc: 'Extract structured data from HTML pages.',
        icon: 'fas fa-spider',
        category: 'marketing',
        url: 'tools/web-scraper.html'
    },
    {
        id: 'text-diff',
        name: 'Text Diff Tool',
        desc: 'Compare two texts to find differences.',
        icon: 'fas fa-columns',
        category: 'marketing',
        url: 'tools/text-diff.html'
    },
    {
        id: 'tweet-preview',
        name: 'Tweet Previewer',
        desc: 'Mock up and count characters for X/Twitter posts.',
        icon: 'fab fa-twitter',
        category: 'marketing',
        url: 'tools/tweet-preview.html'
    },
    {
        id: 'screen-recorder',
        name: 'Screen Recorder',
        desc: 'Record your screen, window, or tab directly in the browser.',
        icon: 'fas fa-video',
        category: 'dev',
        url: 'tools/screen-recorder.html'
    },
    {
        id: 'linkedin-formatter',
        name: 'LinkedIn Formatter',
        desc: 'Generate bold/italic text for LinkedIn engagement.',
        icon: 'fab fa-linkedin',
        category: 'marketing',
        url: 'tools/linkedin-formatter.html'
    },
    {
        id: 'emoji-hub',
        name: 'Emoji Hub',
        desc: 'Search and copy emojis for social media.',
        icon: 'fas fa-smile',
        category: 'marketing',
        url: 'tools/emoji-hub.html'
    },
    {
        id: 'tag-extractor',
        name: 'Tag Extractor',
        desc: 'Extract hashtags and meta tags from any text.',
        icon: 'fas fa-hashtag',
        category: 'marketing',
        url: 'tools/tag-extractor.html'
    },
    {
        id: 'utm-builder-pro',
        name: 'UTM Builder Pro',
        desc: 'Advanced campaign tracking URL generator.',
        icon: 'fas fa-bullseye',
        category: 'marketing',
        url: 'tools/utm-builder-pro.html'
    },
    {
        id: 'bio-link-builder',
        name: 'Bio Link Builder',
        desc: 'Create and export your own "Link in Bio" page.',
        icon: 'fas fa-id-card',
        category: 'marketing',
        url: 'tools/bio-link-builder.html'
    },
    {
        id: 'headline-analyzer',
        name: 'Headline Analyzer',
        desc: 'Score headlines for viral potential and SEO.',
        icon: 'fas fa-gauge-high',
        category: 'marketing',
        url: 'tools/headline-analyzer.html'
    },

    // 11. MEDIA & ASSETS
    {
        id: 'image-compressor',
        name: 'Image Squeezer',
        desc: 'Shrink file size without losing quality.',
        icon: 'fas fa-compress-arrows-alt',
        category: 'media',
        url: 'tools/image-compressor.html'
    },
    {
        id: 'social-resizer',
        name: 'Social Resizer',
        desc: 'Crop images for IG, LinkedIn, and YouTube sizes.',
        icon: 'fas fa-expand-arrows-alt',
        category: 'media',
        url: 'tools/social-resizer.html'
    },
    {
        id: 'image-converter',
        name: 'Format Switch',
        desc: 'Convert images to WEBP, PNG, JPG, FIG.',
        icon: 'fas fa-file-image',
        category: 'media',
        url: 'tools/image-converter.html'
    },
    {
        id: 'svg-optimizer',
        name: 'SVG Cleaner',
        desc: 'Optimize vector graphics for production.',
        icon: 'fas fa-vector-square',
        category: 'media',
        url: 'tools/svg-optimizer.html'
    },
    {
        id: 'image-base64',
        name: 'Image to Base64',
        desc: 'Embed images directly into CSS/HTML code.',
        icon: 'fas fa-font',
        category: 'media',
        url: 'tools/image-base64.html'
    },
    {
        id: 'video-thumbnail',
        name: 'Video Snap',
        desc: 'Capture frame grabs from MP4/WebM videos.',
        icon: 'fas fa-video',
        category: 'media',
        url: 'tools/video-thumbnail.html'
    },
    {
        id: 'archive-converter',
        name: 'Archive Switch',
        desc: 'Extract or convert ZIP, 7Z, and TAR.',
        icon: 'fas fa-file-archive',
        category: 'media',
        url: 'tools/archive-converter.html'
    },
    {
        id: 'audio-base64',
        name: 'Audio to Base64',
        desc: 'Convert audio to strings for code embedding.',
        icon: 'fas fa-microphone-alt',
        category: 'media',
        url: 'tools/audio-base64.html'
    },
    {
        id: 'color-blindness',
        name: 'Vision Sim',
        desc: 'Simulate color blindness for designers.',
        icon: 'fas fa-eye-slash',
        category: 'media',
        url: 'tools/color-blindness.html'
    },
    {
        id: 'contrast-checker',
        name: 'Contrast Tool',
        desc: 'Verify WCAG accessibility for UI colors.',
        icon: 'fas fa-adjust',
        category: 'media',
        url: 'tools/contrast-checker.html'
    },
    {
        id: 'dyslexia-sim',
        name: 'Dyslexia Sim',
        desc: 'Understand how text looks to dyslexic users.',
        icon: 'fas fa-text-width',
        category: 'media',
        url: 'tools/dyslexia-sim.html'
    },
    {
        id: 'favicon-generator',
        name: 'Favicon Hub',
        desc: 'Generate all sizes for browsers and phones.',
        icon: 'fas fa-icons',
        category: 'media',
        url: 'tools/favicon-generator.html'
    },
    {
        id: 'psd-converter',
        name: 'PSD to PNG',
        desc: 'Quickly export Photoshop files to images.',
        icon: 'fas fa-file-signature',
        category: 'media',
        url: 'tools/psd-converter.html'
    },
    {
        id: 'screenshot-tool',
        name: 'Page Screenshot',
        desc: 'Capture full scroll or viewport images.',
        icon: 'fas fa-camera',
        category: 'media',
        url: 'tools/screenshot-tool.html'
    },
    {
        id: 'social-resizer',
        name: 'Social Resizer',
        desc: 'Crop images for Insta, FB, and X perfectly.',
        icon: 'fas fa-crop-alt',
        category: 'media',
        url: 'tools/social-resizer.html'
    },
    {
        id: 'svg-raster',
        name: 'SVG Rasterizer',
        desc: 'Convert SVG to high-res PNG or JPG.',
        icon: 'fas fa-file-export',
        category: 'media',
        url: 'tools/svg-raster.html'
    },
    {
        id: 'unit-converter',
        name: 'Unit Hub',
        desc: 'Metric, imperial, and scientific conversions.',
        icon: 'fas fa-ruler-combined',
        category: 'media',
        url: 'tools/unit-converter.html'
    },
    {
        id: 'vector-converter',
        name: 'Vector Switch',
        desc: 'Change between SVG, PDF, and EPS formats.',
        icon: 'fas fa-draw-polygon',
        category: 'media',
        url: 'tools/vector-converter.html'
    },
    {
        id: 'watermarker',
        name: 'Image Stamper',
        desc: 'Protect your images with custom watermarks.',
        icon: 'fas fa-stamp',
        category: 'media',
        url: 'tools/watermarker.html'
    },

    // 12. CREATIVE MEDIA SUITE (Batch 28)
    {
        id: 'audio-cutter',
        name: 'Audio Cutter',
        desc: 'Visual waveform editor for trimming audio files.',
        icon: 'fas fa-cut',
        category: 'media',
        url: 'tools/audio-cutter.html'
    },
    {
        id: 'audio-speed',
        name: 'Audio Speed',
        desc: 'Adjust playback speed without pitch distortion.',
        icon: 'fas fa-tachometer-alt',
        category: 'media',
        url: 'tools/audio-speed.html'
    },
    {
        id: 'video-cropper',
        name: 'Video Cropper',
        desc: 'Visually crop MP4 videos for any aspect ratio.',
        icon: 'fas fa-vector-square',
        category: 'media',
        url: 'tools/video-cropper.html'
    },
    {
        id: 'gif-maker',
        name: 'GIF Maker',
        desc: 'Animated GIF generator from image sequences.',
        icon: 'fas fa-film',
        category: 'media',
        url: 'tools/gif-maker.html'
    },
    {
        id: 'signature-draw',
        name: 'Signature Draw Pro',
        desc: 'Interactive hand-drawn e-signature creator.',
        icon: 'fas fa-signature',
        category: 'creative',
        url: 'tools/signature-draw.html'
    },

    // 13. BRAND IDENTITY & LOGOS (Batch 29)
    {
        id: 'logo-maker-pro',
        name: 'Logo Maker Pro',
        desc: 'Professional SVG logo drafting with icon sets.',
        icon: 'fas fa-bezier-curve',
        category: 'creative',
        url: 'tools/logo-maker-pro.html'
    },
    {
        id: 'business-name-gen',
        name: 'Name Generator',
        desc: 'Creative brand name combinatorial engine.',
        icon: 'fas fa-lightbulb',
        category: 'marketing',
        url: 'tools/business-name-gen.html'
    },
    {
        id: 'brand-identity-gen',
        name: 'Identity Builder',
        desc: 'Generate identity style guides and PDF handbooks.',
        icon: 'fas fa-palette',
        category: 'marketing',
        url: 'tools/brand-identity-gen.html'
    },
    {
        id: 'mockup-generator',
        name: 'Mockup Pro',
        desc: 'Place designs onto digital device frames.',
        icon: 'fas fa-laptop-code',
        category: 'creative',
        url: 'tools/mockup-generator.html'
    },

    // 14. ADVANCED SCRAPERS & MARKETING (Batch 30)
    {
        id: 'html-table-scraper',
        name: 'Table Scraper',
        desc: 'Extract structured data from HTML tables to CSV.',
        icon: 'fas fa-table',
        category: 'marketing',
        url: 'tools/html-table-scraper.html'
    },
    {
        id: 'keyword-wizard',
        name: 'Keyword Wizard',
        desc: 'Generate long-tail SEO keywords for any niche.',
        icon: 'fas fa-search-dollar',
        category: 'marketing',
        url: 'tools/keyword-wizard-pro.html'
    },
    {
        id: 'funnel-planner',
        name: 'Funnel Planner',
        desc: 'Visual drag-and-drop marketing journey architect.',
        icon: 'fas fa-filter',
        category: 'marketing',
        url: 'tools/funnel-planner.html'
    },
    {
        id: 'meta-tag-audit',
        name: 'SEO Auditor',
        desc: 'Analyze site meta tags for search and social health.',
        icon: 'fas fa-shield-virus',
        category: 'marketing',
        url: 'tools/meta-tag-audit.html'
    },

    // 15. LINKEDIN CAREER PRO & PROMPT HUB (Batch 31)
    {
        id: 'linkedin-carousel',
        name: 'Carousel Maker',
        desc: 'Design and export multi-slide PDF carousels.',
        icon: 'fas fa-clone',
        category: 'career',
        url: 'tools/linkedin-carousel-maker.html'
    },
    {
        id: 'hook-generator',
        name: 'Hook Generator',
        desc: 'Viral hooks for social posts and ads.',
        icon: 'fas fa-anchor',
        category: 'marketing',
        url: 'tools/hook-generator-pro.html'
    },
    {
        id: 'linkedin-summary',
        name: 'Summary Lab',
        desc: 'Professional About-section generator for LinkedIn.',
        icon: 'fas fa-user-edit',
        category: 'career',
        url: 'tools/linkedin-summary-lab.html'
    },
    {
        id: 'profile-audit',
        name: 'Profile Audit',
        desc: 'Interactive checklist for profile optimization.',
        icon: 'fas fa-tasks',
        category: 'career',
        url: 'tools/profile-audit-checklist.html'
    },
    {
        id: 'master-prompt',
        name: 'Prompt Engine',
        desc: 'Laboratory for ChatGPT and Claude prompt engineering.',
        icon: 'fas fa-terminal',
        category: 'editors',
        url: 'tools/master-prompt-engine.html'
    },

    // 16. FILE UNIVERSE & DESIGN CONVERTERS (Batch 32)
    {
        id: 'universal-pdf',
        name: 'Universal PDF',
        desc: 'Merge and convert multiple formats to single PDF.',
        icon: 'fas fa-layer-group',
        category: 'media',
        url: 'tools/universal-to-pdf.html'
    },
    {
        id: 'svg-vector-suite',
        name: 'Vector Pro Suite',
        desc: 'Convert SVG to EPS, PDF, and high-res Raster.',
        icon: 'fas fa-vector-square',
        category: 'media',
        url: 'tools/svg-to-vector-suite.html'
    },
    {
        id: 'raw-viewer',
        name: 'RAW Viewer',
        desc: 'Preview and convert CR2, NEF, and ARW files.',
        icon: 'fas fa-camera',
        category: 'media',
        url: 'tools/raw-image-viewer.html'
    },
    {
        id: 'design-guide',
        name: 'Export Guide',
        desc: 'Cross-tool migration standards for Figma, XD, Sketch.',
        icon: 'fas fa-map-marked-alt',
        category: 'creative',
        url: 'tools/design-export-guide.html'
    },
    {
        id: 'meta-stripper',
        name: 'Meta Stripper',
        desc: 'Remove EXIF and private metadata from any file.',
        icon: 'fas fa-user-secret',
        category: 'media',
        url: 'tools/any-file-meta-stripper.html'
    },

    // 17. PDF PRO & REPAIR SUITE (Batch 33)
    {
        id: 'pdf-repair',
        name: 'PDF Repair Pro',
        desc: 'Rebuild and fix corrupted PDF document structures.',
        icon: 'fas fa-file-medical',
        category: 'media',
        url: 'tools/pdf-repair-pro.html'
    },
    {
        id: 'pdf-redactor',
        name: 'PDF Redactor',
        desc: 'Permanently black out sensitive data from PDFs.',
        icon: 'fas fa-eraser',
        category: 'media',
        url: 'tools/pdf-redactor.html'
    },
    {
        id: 'html-to-pdf',
        name: 'HTML to PDF',
        desc: 'Render high-fidelity PDFs from HTML/CSS code.',
        icon: 'fas fa-code',
        category: 'editors',
        url: 'tools/html-to-pdf-converter.html'
    },
    {
        id: 'pdf-signer',
        name: 'Signature Pro',
        desc: 'Sign and stamp documents with digital signatures.',
        icon: 'fas fa-file-signature',
        category: 'career',
        url: 'tools/pdf-signature-pro.html'
    },

    // 18. MEDIA PRO & WATERMARK SERVICES (Batch 34)
    {
        id: 'video-converter',
        name: 'Video Converter',
        desc: 'Switch between MP4, WebM, and high-fidelity Audio.',
        icon: 'fas fa-video',
        category: 'media',
        url: 'tools/universal-video-converter.html'
    },
    {
        id: 'watermark-remover',
        name: 'Watermark Remover',
        desc: 'Smart masking and removal of image/video overlays.',
        icon: 'fas fa-eye-slash',
        category: 'media',
        url: 'tools/watermark-remover.html'
    },
    {
        id: 'image-converter-pro',
        name: 'Image Converter',
        desc: 'Bulk transcode between WebP, AVIF, PNG, and JPG.',
        icon: 'fas fa-images',
        category: 'media',
        url: 'tools/image-pro-converter.html'
    },
    {
        id: 'canva-ready',
        name: 'Canva Optimizer',
        desc: 'Prepare design assets for high-fidelity Canva import.',
        icon: 'fas fa-pencil-ruler',
        category: 'creative',
        url: 'tools/canva-export-ready.html'
    },

    // 19. ARCHIVE & SPECIALIZED CONVERTERS (Batch 35)
    {
        id: 'universal-archiver',
        name: 'Archive Pro',
        desc: 'Create and extract ZIP and TAR archives locally.',
        icon: 'fas fa-file-archive',
        category: 'media',
        url: 'tools/universal-archiver.html'
    },
    {
        id: 'odt-converter',
        name: 'ODT Converter',
        desc: 'Convert OpenDocument Text to PDF and DOCX.',
        icon: 'fas fa-file-alt',
        category: 'media',
        url: 'tools/odt-to-all-converter.html'
    },
    {
        id: 'ods-converter',
        name: 'ODS Converter',
        desc: 'Convert OpenDocument Sheets to XLSX and CSV.',
        icon: 'fas fa-table',
        category: 'media',
        url: 'tools/ods-to-all-converter.html'
    },
    {
        id: 'odp-converter',
        name: 'ODP Converter',
        desc: 'Convert OpenDocument Slides to PPTX and PDF.',
        icon: 'fas fa-file-powerpoint',
        category: 'media',
        url: 'tools/odp-to-all-converter.html'
    },
    {
        id: 'password-cracker-sim',
        name: 'Cracker Sim',
        desc: 'Educational brute-force and entropy simulation.',
        icon: 'fas fa-user-shield',
        category: 'marketing',
        url: 'tools/password-cracker-sim.html'
    },

    // 20. LANGUAGE & TRANSLATION HUB (Batch 36)
    {
        id: 'universal-translator',
        name: 'Translator Pro',
        desc: 'Translate text between 100+ languages instantly.',
        icon: 'fas fa-language',
        category: 'marketing',
        url: 'tools/universal-translator-pro.html'
    },
    {
        id: 'doc-translator',
        name: 'Doc Translator',
        desc: 'Translate full PDF and DOCX files while preserving layout.',
        icon: 'fas fa-file-invoice',
        category: 'media',
        url: 'tools/doc-translator-lab.html'
    },
    {
        id: 'lang-detector',
        name: 'Lang Detector',
        desc: 'Identify the language of any text snippet via AI.',
        icon: 'fas fa-microscope',
        category: 'marketing',
        url: 'tools/language-detector.html'
    },
    {
        id: 'multi-formatter',
        name: 'BiDi Formatter',
        desc: 'Fix RTL and LTR text layouts for global scripts.',
        icon: 'fas fa-spell-check',
        category: 'editors',
        url: 'tools/multilingual-formatter.html'
    },

    // 21. PLATFORM OPERATIONS & POLISH (Batch 37)
    {
        id: 'history-tracker',
        name: 'History Tracker',
        desc: 'Review your recent tool usage and session analytics.',
        icon: 'fas fa-history',
        category: 'marketing',
        url: 'tools/history-tracker.html'
    },
    {
        id: 'lead-gen-scout',
        name: 'Lead Scout',
        desc: 'Identify business leads in any niche and location.',
        icon: 'fas fa-binoculars',
        category: 'marketing',
        url: 'tools/lead-gen-scout.html'
    },
    {
        id: 'platform-status',
        name: 'System Status',
        desc: 'Real-time uptime and health of all platform tools.',
        icon: 'fas fa-server',
        category: 'marketing',
        url: 'tools/platform-status.html'
    },
    {
        id: 'mega-menu-audit',
        name: 'Menu Audit',
        desc: 'Structural analysis of site directory and UX nodes.',
        icon: 'fas fa-project-diagram',
        category: 'marketing',
        url: 'tools/mega-menu-audit.html'
    },

    // 22. ANIMATION PRO SUITE (Batch 49)
    {
        id: 'gif-optimizer-pro',
        name: 'GIF Optimizer',
        desc: 'Compress and optimize GIF/APNG for professional web usage.',
        icon: 'fas fa-compress-arrows-alt',
        category: 'media',
        url: 'tools/gif-optimizer-pro.html'
    },
    {
        id: 'gif-effects-lab',
        name: 'GIF Effects Lab',
        desc: 'Add filters and creative effects to animated images.',
        icon: 'fas fa-magic',
        category: 'media',
        url: 'tools/gif-effects-lab.html'
    },
    {
        id: 'gif-splitter-pro',
        name: 'GIF Splitter',
        desc: 'Deconstruct animations into individual high-res frames.',
        icon: 'fas fa-clone',
        category: 'media',
        url: 'tools/gif-splitter-pro.html'
    },
    {
        id: 'animation-text-editor',
        name: 'Animation Text',
        desc: 'Overlay custom typography on GIFs, WebPs, and AVIFs.',
        icon: 'fas fa-font',
        category: 'editors',
        url: 'tools/animation-text-editor.html'
    },

    // 23. UNIVERSAL VIDEO PRO (Batch 50)
    {
        id: 'video-to-jpg-pro',
        name: 'Video to JPG',
        desc: 'Extract high-res frames from MKV, AVI, MOV, and MP4.',
        icon: 'fas fa-camera-retro',
        category: 'media',
        url: 'tools/video-to-jpg-pro.html'
    },
    {
        id: 'mega-video-converter',
        name: 'Video Converter',
        desc: 'Supports 15+ formats including AVI, MKV, FLV, and 3GP.',
        icon: 'fas fa-file-video',
        category: 'media',
        url: 'tools/mega-video-converter.html'
    },

    // 24. NEXT-GEN IMAGE LAB (Batch 51)
    {
        id: 'mega-image-resizer',
        name: 'Mega Resizer',
        desc: 'Bulk resize HEIC, JXL, AVIF, and 10+ formats.',
        icon: 'fas fa-compress-arrows-alt',
        category: 'media',
        url: 'tools/mega-image-resizer.html'
    },
    {
        id: 'animated-maker-suite',
        name: 'Animated Maker',
        desc: 'Create WebP, APNG, AVIF, and JXL animations.',
        icon: 'fas fa-film',
        category: 'media',
        url: 'tools/animated-maker-suite.html'
    },

    // 25. BULK & ARCHIVE POWER (Batch 52)
    {
        id: 'universal-extractor-pro',
        name: 'Archive Extractor',
        desc: 'Extract ZIP, 7z, RAR, and TAR in your browser.',
        icon: 'fas fa-box-open',
        category: 'media',
        url: 'tools/universal-extractor-pro.html'
    },
    {
        id: 'mass-2000-uploader',
        name: 'Mass Uploader',
        desc: 'Process up to 2000 files with manual or A-Z ordering.',
        icon: 'fas fa-layer-group',
        category: 'media',
        url: 'tools/mass-2000-uploader.html'
    },
    {
        id: 'svg-to-png-pro',
        name: 'SVG to PNG',
        desc: 'Bulk vector rasterization with manual or A-Z ordering.',
        icon: 'fas fa-file-export',
        category: 'design',
        url: 'tools/svg-to-png-pro.html'
    },

    // 26. DESIGN FORMAT HUB (Batch 53)
    {
        id: 'psd-layer-viewer',
        name: 'PSD Viewer',
        desc: 'Deconstruct and preview layers from Adobe Photoshop files.',
        icon: 'fas fa-layer-group',
        category: 'design',
        url: 'tools/psd-layer-viewer.html'
    },
    {
        id: 'sketch-to-svg-pro',
        name: 'Sketch Extractor',
        desc: 'Convert for the Mac-only .sketch format to web vectors.',
        icon: 'fas fa-gem',
        category: 'design',
        url: 'tools/sketch-to-svg-pro.html'
    },
    {
        id: 'figma-dev-helper',
        name: 'Figma Helper',
        desc: 'Beautify and analyze Figma JSON exports for developers.',
        icon: 'fas fa-code-branch',
        category: 'design',
        url: 'tools/figma-dev-helper.html'
    },
    {
        id: 'xd-design-previewer',
        name: 'Adobe XD Preview',
        desc: 'In-browser artboard navigation for Adobe XD files.',
        icon: 'fas fa-mobile-alt',
        category: 'design',
        url: 'tools/xd-design-previewer.html'
    },

    // 27. ADVANCED ODF OFFICE SUITE (Batch 54)
    {
        id: 'odt-editor-pro',
        name: 'ODT Editor',
        desc: 'Professional rich-text editing and creation for OpenDocument files.',
        icon: 'fas fa-file-word',
        category: 'professional',
        url: 'tools/odt-editor-pro.html'
    },
    {
        id: 'ods-spreadsheet-pro',
        name: 'ODS Spreadsheet',
        desc: 'Grid-based data editing and calculation for ODS workbooks.',
        icon: 'fas fa-table',
        category: 'professional',
        url: 'tools/ods-spreadsheet-pro.html'
    },
    {
        id: 'odp-presenter-view',
        name: 'ODP Presenter',
        desc: 'View, navigate, and present OpenDocument slideshows.',
        icon: 'fas fa-presentation',
        category: 'professional',
        url: 'tools/odp-presenter-view.html'
    },
    {
        id: 'odf-formula-editor',
        name: 'ODF Formula',
        desc: 'Scientific mathematical formula editor for ODF technical docs.',
        icon: 'fas fa-square-root-alt',
        category: 'professional',
        url: 'tools/odf-formula-editor.html'
    },

    // 28. PROFESSIONAL TRANSLATION LAB (Batch 55)
    {
        id: 'full-document-translator',
        name: 'Document Translator',
        desc: 'Translate full documents while preserving visual layout and formatting.',
        icon: 'fas fa-language',
        category: 'professional',
        url: 'tools/full-document-translator.html'
    },
    {
        id: 'script-translator-pro',
        name: 'Script Translator',
        desc: 'Translate code, SRT, and VTT files while preserving syntax and timing.',
        icon: 'fas fa-file-code',
        category: 'professional',
        url: 'tools/script-translator-pro.html'
    },
    {
        id: 'polyglot-dictionary',
        name: 'Dictionary Maker',
        desc: 'Build and manage multilingual phrasebooks with up to 10 parallel languages.',
        icon: 'fas fa-atlas',
        category: 'professional',
        url: 'tools/polyglot-dictionary.html'
    },

    // 29. BUSINESS & LEAD INTELLIGENCE (Batch 56)
    {
        id: 'lead-gen-ultra',
        name: 'Lead Gen Pro',
        desc: 'Advanced sales intelligence and lead validation suite.',
        icon: 'fas fa-funnel-dollar',
        category: 'professional',
        url: 'tools/lead-gen-ultra.html'
    },
    {
        id: 'bulk-email-verifier',
        name: 'Email Verifier',
        desc: 'Clean and validate marketing lists for syntax and domain accuracy.',
        icon: 'fas fa-check-double',
        category: 'professional',
        url: 'tools/bulk-email-verifier.html'
    },
    {
        id: 'brand-strategy-gen',
        name: 'Brand Gen',
        desc: 'Creative brand name and market strategy generation.',
        icon: 'fas fa-lightbulb',
        category: 'professional',
        url: 'tools/brand-strategy-gen.html'
    },

    // 30. SOFTWARE STUDIO BASICS (Batch 57)
    {
        id: 'json-to-csharp-pro',
        name: 'JSON to C#',
        desc: 'Transform raw JSON data into high-fidelity C# class structures.',
        icon: 'fas fa-code-branch',
        category: 'developer',
        url: 'tools/json-to-csharp-pro.html'
    },
    {
        id: 'sql-query-prettifier',
        name: 'SQL Prettifier',
        desc: 'Format and beautify complex SQL queries for better readability.',
        icon: 'fas fa-database',
        category: 'developer',
        url: 'tools/sql-query-prettifier.html'
    },
    {
        id: 'regex-debug-tester',
        name: 'Regex Debugger',
        desc: 'Test, deconstruct, and explain Regular Expressions in real-time.',
        icon: 'fas fa-search-plus',
        category: 'developer',
        url: 'tools/regex-debug-tester.html'
    },

    // 31. PRIVACY & FORENSIC LAB (Batch 58-59)
    {
        id: 'meta-stripper-pro',
        name: 'Meta Stripper',
        desc: 'Remove EXIF and sensitive metadata from images/media locally.',
        icon: 'fas fa-fingerprint',
        category: 'security',
        url: 'tools/meta-stripper-pro.html'
    },
    {
        id: 'pdf-redactor-secure',
        name: 'PDF Redactor',
        desc: 'Permanently black-out sensitive PDF text and metadata.',
        icon: 'fas fa-file-shield',
        category: 'security',
        url: 'tools/pdf-redactor-secure.html'
    },
    {
        id: 'secure-file-shredder',
        name: 'File Shredder',
        desc: 'Destroy data permanently with multi-pass forensic overwriting.',
        icon: 'fas fa-trash-alt',
        category: 'security',
        url: 'tools/secure-file-shredder.html'
    },
    {
        id: 'steganography-decoder',
        name: 'Stega Studio',
        desc: 'Hide and extract secret messages within image pixels.',
        icon: 'fas fa-mask',
        category: 'security',
        url: 'tools/steganography-decoder.html'
    },

    // 32. CYBER DEFENSE SUITE (Batch 60-61)
    {
        id: 'password-forensics',
        name: 'Pass Forensics',
        desc: 'Advanced entropy analysis and brute-force resistance prediction.',
        icon: 'fas fa-key',
        category: 'security',
        url: 'tools/password-forensics.html'
    },
    {
        id: 'qr-safety-scanner',
        name: 'QR Safety Scan',
        desc: 'Preview QR destinations without following tracking or malware.',
        icon: 'fas fa-qrcode',
        category: 'security',
        url: 'tools/qr-safety-scanner.html'
    },

    // 33. ADVANCED DATA ENGINEERING (Batch 62-63)
    {
        id: 'csv-to-json-bulk',
        name: 'Bulk CSV-to-JSON',
        desc: 'Fast, local transformation for massive datasets (100MB+).',
        icon: 'fas fa-file-csv',
        category: 'developer',
        url: 'tools/csv-to-json-bulk.html'
    },
    {
        id: 'json-schema-generator',
        name: 'JSON Schema Gen',
        desc: 'Generate Draft-07 validation schemas from example data.',
        icon: 'fas fa-microchip',
        category: 'developer',
        url: 'tools/json-schema-generator.html'
    },
    {
        id: 'log-analyser-pro',
        name: 'Log Analyser',
        desc: 'Filter and visualize massive server log files locally.',
        icon: 'fas fa-list-alt',
        category: 'developer',
        url: 'tools/log-analyser-pro.html'
    },

    // 34. ENTERPRISE SYSTEM OPS (Batch 64-67)
    {
        id: 'docker-compose-gen',
        name: 'Docker Compose',
        desc: 'Multi-container orchestration YAML builder.',
        icon: 'fas fa-cubes',
        category: 'developer',
        url: 'tools/docker-compose-gen.html'
    },
    {
        id: 'kubernetes-yaml-validator',
        name: 'K8s Validator',
        desc: 'Structural and syntax check for Kubernetes manifests.',
        icon: 'fas fa-dharmachakra',
        category: 'developer',
        url: 'tools/kubernetes-yaml-validator.html'
    },
    {
        id: 'numerology-destiny-pro',
        name: 'Numerology Pro',
        desc: 'Career and destiny analysis using Chaldean & Losho Grid.',
        icon: 'fas fa-magic',
        category: 'professional',
        url: 'tools/numerology-destiny-pro.html'
    },
    {
        id: 'cron-job-visualizer',
        name: 'Cron Visualizer',
        desc: 'Translate crontab syntax into human-readable schedules.',
        icon: 'fas fa-clock',
        category: 'developer',
        url: 'tools/cron-job-visualizer.html'
    },
    {
        id: 'git-command-architect',
        name: 'Git Architect',
        desc: 'Visualize and build complex Git commands safely.',
        icon: 'fas fa-code-merge',
        category: 'developer',
        url: 'tools/git-command-architect.html'
    },

    // 35. PREDICTIVE DATA VIZ (Batch 68-69)
    {
        id: 'ai-data-forecast',
        name: 'AI Forecaster',
        desc: 'Predict future trends using local regression-based AI models.',
        icon: 'fas fa-chart-line',
        category: 'developer',
        url: 'tools/ai-data-forecast.html'
    },
    {
        id: 'dynamic-bubble-chart',
        name: 'Bubble Chart',
        desc: 'Visualise 4D data correlations (X, Y, Size, Color) locally.',
        icon: 'fas fa-circle-notch',
        category: 'developer',
        url: 'tools/dynamic-bubble-chart.html'
    },
    {
        id: 'heatmap-matrix-gen',
        name: 'Heatmap Matrix',
        desc: 'Visualise data density and correlation patterns with color mapping.',
        icon: 'fas fa-th',
        category: 'developer',
        url: 'tools/heatmap-matrix-gen.html'
    },

    // 36. ADVANCED CRYPTOGRAPHY SUITE (Batch 70-71)
    {
        id: 'enigma-simulator-pro',
        name: 'Enigma Sim',
        desc: 'High-fidelity WWII historical rotor machine simulation.',
        icon: 'fas fa-history',
        category: 'security',
        url: 'tools/enigma-simulator-pro.html'
    },
    {
        id: 'rsa-key-pair-gen',
        name: 'RSA Key Gen',
        desc: 'Generate public/private keys and visualise asymmetric math.',
        icon: 'fas fa-id-card',
        category: 'security',
        url: 'tools/rsa-key-pair-gen.html'
    },
    {
        id: 'diffie-hellman-visualizer',
        name: 'Diffie-Hellman',
        desc: 'Visualise secure key exchange using the color mixing analogy.',
        icon: 'fas fa-handshake',
        category: 'security',
        url: 'tools/diffie-hellman-visualizer.html'
    },

    // 37. FORENSIC AUDIT HUB (Batch 72-73)
    {
        id: 'sqlite-forensic-viewer',
        name: 'SQLite Viewer',
        desc: 'Browse and analyze SQLite database files locally and securely.',
        icon: 'fas fa-database',
        category: 'developer',
        url: 'tools/sqlite-forensic-viewer.html'
    },
    {
        id: 'packet-header-inspector',
        name: 'Packet Header',
        desc: 'Deconstruct and analyze raw network packet headers safely.',
        icon: 'fas fa-network-wired',
        category: 'security',
        url: 'tools/packet-header-inspector.html'
    },
    {
        id: 'browser-storage-viewer',
        name: 'Storage Auditor',
        desc: 'Audit LocalStorage, SessionStorage, and Cookie impact.',
        icon: 'fas fa-box-open',
        category: 'developer',
        url: 'tools/browser-storage-viewer.html'
    },

    // 38. INTELLIGENCE STUDIO (Batch 74-75)
    {
        id: 'ai-text-summarizer',
        name: 'AI Summarizer',
        desc: 'Compress long texts into key executive summaries locally.',
        icon: 'fas fa-brain',
        category: 'developer',
        url: 'tools/ai-text-summarizer.html'
    },
    {
        id: 'sentiment-analyser-pro',
        name: 'Sentiment Analysis',
        desc: 'Map the emotional tone and brand sentiment of text locally.',
        icon: 'fas fa-smile-beam',
        category: 'developer',
        url: 'tools/sentiment-analyser-pro.html'
    },
    {
        id: 'keyword-density-master',
        name: 'SEO Keyword Master',
        desc: 'Audit content for keyword density and semantic relevance.',
        icon: 'fas fa-search-plus',
        category: 'developer',
        url: 'tools/keyword-density-master.html'
    },

    // 39. MARKETING & DEV CREATOR (Batch 76-77)
    {
        id: 'funnel-creator-pro',
        name: 'Funnel Creator',
        desc: 'Visual marketing and sales funnel architect with ROI projection.',
        icon: 'fas fa-filter',
        category: 'professional',
        url: 'tools/funnel-creator-pro.html'
    },
    {
        id: 'browser-extension-gen',
        name: 'Extension Creator',
        desc: 'Manifest V3 and boilerplate generator for browser extensions.',
        icon: 'fas fa-puzzle-piece',
        category: 'developer',
        url: 'tools/browser-extension-gen.html'
    },

    // 40. ASSET & 3D ENGINEERING (Batch 81-85)
    {
        id: 'svg-path-editor',
        name: 'SVG Path Editor',
        desc: 'Manual manipulation of vector path strings with real-time feedback.',
        icon: 'fas fa-pen-nib',
        category: 'developer',
        url: 'tools/svg-path-editor.html'
    },
    {
        id: 'svg-pattern-gen',
        name: 'SVG Pattern Gen',
        desc: 'Create seamless, lightweight vector backgrounds for web projects.',
        icon: 'fas fa-th-large',
        category: 'professional',
        url: 'tools/svg-pattern-gen.html'
    },
    {
        id: 'svg-mask-gen',
        name: 'SVG Mask Gen',
        desc: 'Generate CSS clip-path and mask-image geometry for premium UI.',
        icon: 'fas fa-vector-square',
        category: 'developer',
        url: 'tools/svg-mask-gen.html'
    },
    {
        id: 'font-subsetter-pro',
        name: 'Font Subsetter',
        desc: 'Optimize web typography weights by extracting specific glyphs.',
        icon: 'fas fa-font',
        category: 'developer',
        url: 'tools/font-subsetter-pro.html'
    },
    {
        id: 'obj-3d-visualizer',
        name: '3D Mesh Viewer',
        desc: 'High-fidelity local GPU rendering for .OBJ and .STL 3D meshes.',
        icon: 'fas fa-cube',
        category: 'professional',
        url: 'tools/obj-3d-visualizer.html'
    },
    {
        id: 'gltf-structure-view',
        name: 'GLTF Structural View',
        desc: 'Forensic inspection of GLTF/GLB JSON scene hierarchy.',
        icon: 'fas fa-microscope',
        category: 'developer',
        url: 'tools/gltf-structure-view.html'
    },
    {
        id: 'exif-data-master',
        name: 'EXIF Master',
        desc: 'Deep forensic extraction of hidden photo metadata and GPS.',
        icon: 'fas fa-camera-retro',
        category: 'professional',
        url: 'tools/exif-data-master.html'
    },

    // 41. MULTIMEDIA & AUTOMATION (Batch 86-95)
    {
        id: 'video-trimmer-pro',
        name: 'Video Trimmer',
        desc: 'Fast, local video cutter and segment extractor for social media.',
        icon: 'fas fa-cut',
        category: 'professional',
        url: 'tools/video-trimmer-pro.html'
    },
    {
        id: 'gif-to-webp-pro',
        name: 'GIF to WebP',
        desc: 'Reduce animated image sizes by up to 80% with next-gen WebP.',
        icon: 'fas fa-images',
        category: 'professional',
        url: 'tools/gif-to-webp-pro.html'
    },
    {
        id: 'video-frame-extractor',
        name: 'Frame Extractor',
        desc: 'Extract high-resolution JPG/PNG stills from local video files.',
        icon: 'fas fa-camera',
        category: 'professional',
        url: 'tools/video-frame-extractor.html'
    },
    {
        id: 'instagram-grid-splitter',
        name: 'Grid Splitter',
        desc: 'Slice images into 3x3 or 3x1 tiles for seamless social grids.',
        icon: 'fas fa-th',
        category: 'professional',
        url: 'tools/instagram-grid-splitter.html'
    },
    {
        id: 'thread-builder-pro',
        name: 'Thread Builder',
        desc: 'Architect long-form social threads with auto-numbering and flow.',
        icon: 'fas fa-align-left',
        category: 'professional',
        url: 'tools/thread-builder-pro.html'
    },
    {
        id: 'radar-chart-gen',
        name: 'Radar Chart Gen',
        desc: 'High-fidelity Spider charts for multivariable performance analysis.',
        icon: 'fas fa-dharmachakra',
        category: 'professional',
        url: 'tools/radar-chart-gen.html'
    },
    {
        id: 'gantt-chart-pro',
        name: 'Gantt Chart Pro',
        desc: 'Visualize project timelines, task dependencies, and milestones.',
        icon: 'fas fa-stream',
        category: 'professional',
        url: 'tools/gantt-chart-pro.html'
    },
    {
        id: 'waterfall-chart-gen',
        name: 'Waterfall Chart',
        desc: 'Financial bridge analysis visualizing cumulative gains and losses.',
        icon: 'fas fa-chart-bar',
        category: 'professional',
        url: 'tools/waterfall-chart-gen.html'
    },
    {
        id: 'ssl-certificate-audit',
        name: 'SSL Auditor',
        desc: 'Extract and verify SSL/TLS certificate properties and expiry.',
        icon: 'fas fa-shield-alt',
        category: 'developer',
        url: 'tools/ssl-certificate-audit.html'
    },
    {
        id: 'json-to-yaml-master',
        name: 'JSON-YAML Master',
        desc: 'Bi-directional logic conversion for dev and cloud configurations.',
        icon: 'fas fa-exchange-alt',
        category: 'developer',
        url: 'tools/json-to-yaml-master.html'
    }
];

// Exporting for use in main.js
if (typeof module !== 'undefined') {
    module.exports = toolRegistry;
}
