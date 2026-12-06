export const PROJECT_CATEGORIES = [
  'All',
  'WordPress',
  'First-Year Code',
  'Technical SEO',
];

export const PROJECT_GROUPS = [
  {
    id: 'practice',
    heading: 'Practice builds',
    description:
      'Four self-initiated WordPress practice builds. Each case study explains what the work is, what I did, what you can check, and what I would change. The live sites and source code sit inside the case study they belong to.',
  },
  {
    id: 'first-year',
    heading: 'Where I started: first-year code',
    description:
      'Two programs from my first year of BSIT, before WordPress and SEO, both built in two-person teams. They run on a computer rather than in a browser, so each has a short case study and public code on GitHub.',
  },
  {
    id: 'search',
    heading: 'Search work: this site',
    description:
      'The one project here about getting found. I used my own portfolio as the test site and measured it, including what automated tools could not show.',
  },
];

export const PROJECTS = [
  {
    slug: 'corporate',
    title: 'Corporate website',
    shortTitle: 'Company site in Elementor',
    category: 'WordPress',
    group: 'practice',
    eyebrow: 'PRACTICE PROJECT',
    summary:
      "A four-page company site (Home, About, Services, Contact) built with Elementor's standard widgets on the OceanWP theme, with a Contact Form 7 form.",
    tags: ['WordPress', 'Elementor', 'OceanWP', 'Contact Form 7'],
    headline: 'A four-page company site, built in Elementor',
    lede:
      "Home, About, Services and Contact for a company that does not exist, built from Elementor's standard widgets on the OceanWP theme.",
    liveUrl: 'https://evanexanes.github.io/corporate-website/',
    repoUrl: 'https://github.com/evanexanes/corporate-website',
    practiceNote: {
      lead: 'Self-initiated practice project: placeholder content.',
      body: "Names, text and images in this build are dummy content, not a real client's.",
    },
    facts: [
      { id: 'role', icon: 'person', label: 'Role', value: 'Solo build' },
      { id: 'size', icon: 'grid', label: 'Build size', value: '4 pages' },
      { id: 'stack', icon: 'stack', label: 'Stack', value: 'WordPress · Elementor · OceanWP' },
    ],
    diagram: {
      leftHeading: '4 pages in one menu',
      leftItems: ['Home', 'About', 'Services', 'Contact'],
      arrowLabel: 'built from',
      arrowDirection: 'forward',
      rightTitle: 'Standard Elementor widgets',
      rightSubtitle: 'On the OceanWP theme',
      rightChips: ['Headings & text', 'Counters', 'Accordions', 'Testimonial', 'Contact form'],
      caption:
        "The whole site is made from Elementor's standard widgets. The contact form is Contact Form 7, placed with a shortcode.",
    },
    sections: [
      {
        heading: 'What it is',
        paragraphs: [
          'A small company website with the four pages most company sites start with. The names and text are placeholders; there is no real company behind it. The point was the build, not the business.',
        ],
      },
      {
        heading: 'What I built',
        bullets: [
          {
            lead: 'Four pages in Elementor.',
            text: 'Home has counters and a testimonial, About uses two accordions, Services is a run of headed text blocks, and Contact pairs an icon list of contact details with a form.',
          },
          {
            lead: 'OceanWP as the base theme.',
            text: 'The theme handles the header, menu and footer; Elementor handles everything inside the page.',
          },
          {
            lead: 'A working contact form',
            text: 'with Contact Form 7, dropped into the Contact page by shortcode.',
          },
        ],
      },
      {
        heading: 'What the live copy cannot do',
        paragraphs: [
          'The live version is a static copy of the WordPress site, because GitHub Pages cannot run PHP. The pages look and link the same. Contact Form 7 needs PHP too, so on the live copy the form sends through Web3Forms instead, a form service that emails each message on to me.',
        ],
      },
      {
        heading: 'What I would do differently',
        paragraphs: [
          "Every page is built on its own. Nothing is saved as a reusable Elementor template, so a fifth page would start from a blank canvas. My store build uses Elementor's theme builder for exactly that, with one template per page type, and this site would have benefited from the same approach.",
        ],
      },
    ],
    ctaHeading: 'Want a build like this one?',
  },
  {
    slug: 'blog',
    title: 'Blog website',
    shortTitle: 'Travel blog',
    category: 'WordPress',
    group: 'practice',
    eyebrow: 'PRACTICE PROJECT',
    summary:
      'A travel blog with 33 posts, sorted two ways: six categories for the kind of post and a custom Destinations taxonomy for the place.',
    tags: ['WordPress', 'Blocksy', 'Custom Post Type UI', 'Newsletter'],
    headline: 'A travel blog you can browse by trip type or by place',
    lede:
      'Thirty-three posts about trips, sorted two ways at once: six categories for the kind of post, and a custom Destinations taxonomy for where it happens. The post titles are real places; the text inside them is placeholder.',
    liveUrl: 'https://evanexanes.github.io/blog-website/',
    repoUrl: 'https://github.com/evanexanes/blog-website',
    practiceNote: {
      lead: 'Self-initiated practice project: placeholder content.',
      body: "Names, text and images in this build are dummy content, not a real client's.",
    },
    facts: [
      { id: 'role', icon: 'person', label: 'Role', value: 'Solo build' },
      { id: 'size', icon: 'grid', label: 'Build size', value: '33 posts · 17 destinations' },
      {
        id: 'stack',
        icon: 'stack',
        label: 'Stack',
        value: 'WordPress · Blocksy · Custom Post Type UI',
      },
    ],
    diagram: {
      leftHeading: 'Categories: what kind of post',
      leftItems: ['Itineraries', 'Activities', 'Hotels', 'Airbnb', 'Stays', 'Food'],
      arrowLabel: 'by kind of trip & place',
      arrowDirection: 'dual',
      rightTitle: '33 posts across 17 places',
      rightSubtitle: 'Two ways into the same posts',
      rightChips: ['Itineraries (14)', 'Activities (8)', 'Airbnb (5)', 'Hotels (4)', '17 Destinations'],
      caption:
        'Two ways into the same 33 posts. A reader can start from the kind of trip or from the place.',
    },
    sections: [
      {
        heading: 'What it is',
        paragraphs: [
          'A travel blog built on the Blocksy theme. The posts cover places like Penang, Chicago, Bali and Dubai; the titles are real, the article text is lorem ipsum. There is also an About page, an Advertise page and a newsletter sign-up.',
        ],
      },
      {
        heading: 'What I built',
        bullets: [
          {
            lead: 'Six categories for the kind of post.',
            text: 'Itineraries holds 14 posts, Activities 8, Airbnb 5, Hotels 4, and Stays and Food one each.',
          },
          {
            lead: 'A custom Destinations taxonomy.',
            text: 'Made with Custom Post Type UI, separate from the categories, so a post can be both an itinerary and about Dubai without mixing the two ideas in one list. It holds 17 places.',
          },
          {
            lead: 'Tags for activities',
            text: 'such as beaches, waterfalls and paragliding.',
          },
          {
            lead: 'A newsletter sign-up and a contact form,',
            text: 'using the Newsletter and Contact Form 7 plugins.',
          },
        ],
      },
      {
        heading: 'What the live copy cannot do',
        paragraphs: [
          'The live version is a static copy, because GitHub Pages cannot run PHP. Posts, categories and destinations all work. The newsletter sign-up and the Advertise form send through Web3Forms instead, which emails each entry to me; there is no real mailing list behind the sign-up. Search and comments need WordPress running behind them, so the live copy says so when you try them.',
        ],
      },
      {
        heading: 'What I would do differently',
        paragraphs: [
          'I set Destinations up as a hierarchy and then never used it. All 17 places sit at the top level, so Chicago is not under Illinois, Dubai and Abu Dhabi are not under the United Arab Emirates, and Paris sits in the same list as countries. The tags have the same kind of drift: "Paragliding" and "Paraglding", "Jet-Ski" and "Jetski". And Stays holds one post while Hotels and Airbnb hold nine between them, which says Stays should have been their parent, not their neighbour.',
        ],
      },
    ],
    ctaHeading: 'Want a build like this one?',
  },
  {
    slug: 'ecommerce',
    title: 'E-commerce store',
    shortTitle: 'WooCommerce store',
    category: 'WordPress',
    group: 'practice',
    eyebrow: 'PRACTICE PROJECT',
    summary:
      'A WooCommerce store with 30 products and 44 variations, and Elementor theme-builder templates for the shop, product, cart and account pages.',
    tags: ['WordPress', 'WooCommerce', 'Elementor', 'PayPal'],
    headline: 'A WooCommerce store with a template for every page type',
    lede:
      'OneStopShop sells fragrances, clothing and electronics that do not exist. Thirty products, forty-four size and colour variations, and fourteen Elementor theme-builder templates for the shop, product, cart and account pages.',
    liveUrl: 'https://evanexanes.github.io/ecommerce-website/',
    repoUrl: 'https://github.com/evanexanes/ecommerce-website',
    practiceNote: {
      lead: 'Self-initiated practice project: placeholder content.',
      body: 'Brand and product names are sample data only; this is not a real shop and sells nothing.',
    },
    facts: [
      { id: 'role', icon: 'person', label: 'Role', value: 'Solo build' },
      { id: 'size', icon: 'grid', label: 'Build size', value: '30 products · 44 variations' },
      { id: 'stack', icon: 'stack', label: 'Stack', value: 'WordPress · WooCommerce · Elementor' },
    ],
    diagram: {
      leftHeading: 'Catalogue: WooCommerce product data',
      leftItems: [
        '30 products',
        '44 variations (size, colour)',
        '8 brands',
        '14 categories, 3 collections',
      ],
      arrowLabel: 'feeds',
      arrowDirection: 'forward',
      rightTitle: '14 Elementor templates',
      rightSubtitle: 'Theme builder',
      rightChips: [
        '2 single-product layouts',
        '4 archive layouts',
        '2 product cards',
        'Header, footer, cart, account',
      ],
      caption:
        'The catalogue lives in WooCommerce; every page that shows it comes from an Elementor template.',
    },
    sections: [
      {
        heading: 'What it is',
        paragraphs: [
          'A practice online store on the Hello Elementor theme. The catalogue uses real brand and product names as sample data, but nothing is for sale.',
        ],
      },
      {
        heading: 'What I built',
        bullets: [
          {
            lead: 'A catalogue with variations.',
            text: 'Thirty products, with size and colour attributes producing forty-four variations. Products are grouped by category, by brand (eight) and by collection (men, women, office).',
          },
          {
            lead: 'Templates for every page type.',
            text: 'Two single-product layouts, archive layouts for the shop, categories, brands and tags, two product-card designs for the grids, and a header with a mega menu and mini cart.',
          },
          {
            lead: 'The pages around the purchase.',
            text: 'An empty-cart template, a customised account dashboard, a custom thank-you page, a search popup and a customer-support popup form.',
          },
          {
            lead: 'A product filter and PayPal checkout,',
            text: 'using the Themify product filter and a PayPal payments plugin.',
          },
        ],
      },
      {
        heading: 'What the live copy cannot do',
        paragraphs: [
          'The live version is a static copy, because GitHub Pages cannot run PHP. You can browse the shop, the categories and every product page, and the support form sends through Web3Forms, which emails it to me. The cart, checkout, account pages, product filter and search need WordPress running behind them, so the live copy says so when you try them.',
        ],
      },
      {
        heading: 'What I would do differently',
        paragraphs: [
          'The fourteen categories are all at the top level. Aquatic, Citrus, Woody and Spicy are fragrance families and belong under Fragrance; Desktop, Mobile and Laptops belong under Electronics; Shirts, Bottoms and Shoes belong under Clothing. As it stands, the category list mixes three levels of detail in one flat row. I would set up the hierarchy first and add products after.',
        ],
      },
    ],
    ctaHeading: 'Want a build like this one?',
  },
  {
    slug: 'personal',
    title: 'Personal website',
    shortTitle: 'One-page personal site',
    category: 'WordPress',
    group: 'practice',
    eyebrow: 'PRACTICE PROJECT',
    summary:
      'A one-page personal site from June 2025, with six skill bars and a Hire Me form that opens in a popup, built in Elementor on the OceanWP theme.',
    tags: ['WordPress', 'Elementor', 'OceanWP', 'Popup Maker'],
    headline: 'A one-page personal site with a Hire Me popup',
    lede:
      'An earlier personal site from June 2025: one scrolling page that introduces me, rates six skills, lists three services and ends with a Hire Me form that opens in a popup. Built in Elementor on the OceanWP theme.',
    liveUrl: 'https://evanexanes.github.io/personal-website/',
    repoUrl: 'https://github.com/evanexanes/personal-website',
    practiceNote: {
      lead: 'Self-initiated practice project: my own earlier site.',
      body: "Kept as I built it in June 2025. The footer's sample text is the theme's, not mine.",
    },
    facts: [
      { id: 'role', icon: 'person', label: 'Role', value: 'Solo build' },
      { id: 'size', icon: 'grid', label: 'Build size', value: '1 page · 1 popup form' },
      { id: 'stack', icon: 'stack', label: 'Stack', value: 'WordPress · Elementor · OceanWP' },
    ],
    diagram: {
      leftHeading: 'One page, 5 sections',
      leftItems: [
        'Introduction',
        'About Me, 6 skill bars',
        'What I Can Do',
        'Follow Me on...',
        'Hire Me call to action',
      ],
      arrowLabel: 'every Hire Me button',
      arrowDirection: 'forward',
      rightTitle: 'Hire Me popup',
      rightSubtitle: 'Popup Maker with Contact Form 7',
      rightChips: ['Name', 'Email', 'Business', 'Service'],
      caption:
        'Every Hire Me button opens the same popup form, so a visitor never leaves the page to get in touch.',
    },
    sections: [
      {
        heading: 'What it is',
        paragraphs: [
          'A personal site I built in June 2025, in my first year of BSIT, to learn Elementor. It is a single page: who I am, what I was learning, what I could do, and a way to hire me. The About text is from that time, so it still describes a first-year student.',
        ],
      },
      {
        heading: 'What I built',
        bullets: [
          {
            lead: 'One page in five sections.',
            text: 'The menu items are anchor links, so About, Service and Contact scroll down the page instead of opening new ones.',
          },
          {
            lead: 'A skills section with six progress bars:',
            text: 'WordPress, web design, Canva, video editing, MS Office and troubleshooting.',
          },
          {
            lead: 'A Hire Me popup.',
            text: 'Popup Maker opens it from any Hire Me button on the page, and a Contact Form 7 form inside asks for a name, email, business name and the service needed.',
          },
          {
            lead: 'Separate desktop and phone layouts',
            text: "for the About section, using Elementor's per-device visibility settings.",
          },
          {
            lead: 'Built up over 84 saved versions',
            text: 'of the page between 3 and 20 June 2025, one section at a time. The headline changed from "WordPress Developer" to "Website Developer" along the way.',
          },
        ],
      },
      {
        heading: 'What the live copy cannot do',
        paragraphs: [
          'The live version is a static copy, because GitHub Pages cannot run PHP. The page, the menu and the popup all work. The Hire Me form sends through Web3Forms instead of Contact Form 7, which emails each message on to me. Site search needs WordPress, so the live copy says so when you try it.',
        ],
      },
      {
        heading: 'What I would do differently',
        paragraphs: [
          "The About section exists twice, one copy for desktop and one for phones, so every change to the text has to be made in two places. One section with per-device layout settings would have done the same job. The footer also still carries the theme's sample content: a lorem ipsum \"About Evan\" block and a Facebook link to Apple's page, and the social icons point at Facebook's home page instead of a profile. I would clear every piece of demo content before calling a site finished.",
        ],
      },
    ],
    ctaHeading: 'Want a build like this one?',
  },
  {
    slug: 'motopulse',
    title: 'MotoPulse',
    shortTitle: 'MotoPulse (Python)',
    category: 'First-Year Code',
    group: 'first-year',
    eyebrow: null,
    summary:
      'A terminal app for motorcycle maintenance, built in a two-person team. It ranks every open job by how overdue it is, so the most urgent one sits at the top. Passwords are hashed, actions can be undone, and everything saves to a file.',
    tags: ['Python', 'Command line', 'Priority queue', 'JSON'],
    headline: 'A maintenance reminder that tells you which job to do first',
    lede:
      'MotoPulse is a terminal app for motorcycle owners. It keeps the service records and puts the most overdue job at the top of the list. I built it in a two-person team for my data structures course. It runs on a computer, not in a browser, so the code is on GitHub.',
    liveUrl: null,
    repoUrl: 'https://github.com/evanexanes/motopulse',
    practiceNote: null,
    facts: [
      { id: 'role', icon: 'person', label: 'Role', value: 'Co-developer in a two-person team' },
      { id: 'timeline', icon: 'grid', label: 'Timeline', value: 'Started April 2026' },
      { id: 'stack', icon: 'stack', label: 'Stack', value: 'Python · heapq · JSON' },
    ],
    diagram: {
      leftHeading: 'Three of nine standard jobs',
      leftItems: ['Engine oil change', 'Chain cleaning', 'Brake fluid flush'],
      arrowLabel: 'ranked by',
      arrowDirection: 'forward',
      rightTitle: 'Urgency score',
      rightSubtitle: 'Kilometres overdue + 10 x days overdue',
      rightChips: ['Priority queue', 'Dictionary lookup', 'Undo stack', 'JSON file'],
      caption:
        'Each open job gets an urgency score. A heap hands the highest score back first, so the list never has to be sorted by hand.',
    },
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'Plenty of riders keep their service dates in their head or in a notebook. Oil changes and brake checks slip, and the first sign can be a breakdown. We compared the usual fixes: a spreadsheet or paper logbook costs nothing but never warns you, and the car-history service we found did not cover motorcycles.',
          'For our data structures course, the idea paper had to justify every data structure by what it does in the app. A maintenance tracker suited that, because the hard part is not storing the records. It is deciding which job to show first.',
        ],
      },
      {
        heading: 'What we built',
        bullets: [
          {
            lead: 'A ranked alert list.',
            text: "Every open job gets an urgency score: the kilometres past due, plus ten points for each day past its due date. A priority queue (Python's heapq) hands the highest score back first, so the most overdue job is always at the top.",
          },
          {
            lead: 'A garage per user.',
            text: 'Accounts with a login and a password reset, and as many motorcycles as you like, each found by plate number through a dictionary.',
          },
          {
            lead: 'Standard jobs that remember you.',
            text: 'Nine ready-made jobs such as engine oil, chain, spark plugs and brake fluid, or your own. Change an interval once and the app uses it next time.',
          },
          {
            lead: 'Costs and history.',
            text: 'Log a finished job with its date and price, and the total spent on that motorcycle updates.',
          },
          {
            lead: 'Undo.',
            text: 'A stack of recent actions lets you reverse a new motorcycle, a mileage update, a scheduled job, a finished job or an edit.',
          },
          {
            lead: 'One file for everything.',
            text: 'The whole state saves to a JSON file, and dates can be typed in eleven different formats.',
          },
        ],
      },
      {
        heading: 'How it turned out',
        paragraphs: [
          'It is a class project, so there are no users or numbers to report. What I can show is that it runs, the code is public, and each part of the design answers a question from the course: a dictionary for lookup, a heap for priority, a list for history and a stack for undo.',
          'The finished program also drifted from our idea paper in useful ways. The paper added days overdue to the score as they were; the code counts each day ten times over, so time weighs more than distance. The nine standard jobs and the remembered intervals were not in the plan at all.',
        ],
      },
      {
        heading: 'What I would do differently',
        paragraphs: [
          'Passwords are stored as plain SHA-256 hashes with no salt, which is not safe for real users; a slow, salted hash is the fix. The alert list rebuilds its heap every time you open it, which is fine for a few jobs and wasteful for many. And dates are typed as text when a date picker would stop most input errors. If I rebuilt it as a web app, those three would come first.',
        ],
      },
    ],
    ctaHeading: 'Want to talk about what I can build now?',
  },
  {
    slug: 'nctn-bank',
    title: 'NCTN Bank',
    shortTitle: 'NCTN Bank (Java)',
    category: 'First-Year Code',
    group: 'first-year',
    eyebrow: null,
    summary:
      'A desktop banking app with dialog-box menus, built in a two-person team. You open an account, deposit, withdraw and transfer, and an account locks after three wrong passwords until an admin unlocks it. Data lives in memory only, which is the first thing I would change.',
    tags: ['Java', 'Swing', 'Object-oriented design'],
    headline: 'A small bank that locks an account after three wrong passwords',
    lede:
      'NCTN Bank is a desktop program made of dialog boxes. You open an account, move money between accounts, and an admin can unlock anyone who got locked out. I built it in a two-person team for my intermediate programming course. It runs on a computer, not in a browser, so the code is on GitHub.',
    liveUrl: null,
    repoUrl: 'https://github.com/evanexanes/nctn-bank-java',
    practiceNote: null,
    facts: [
      { id: 'role', icon: 'person', label: 'Role', value: 'Co-developer in a two-person team' },
      { id: 'timeline', icon: 'grid', label: 'Timeline', value: 'Started January 2026' },
      { id: 'stack', icon: 'stack', label: 'Stack', value: 'Java · Swing (JOptionPane)' },
    ],
    diagram: {
      leftHeading: 'Four menu choices',
      leftItems: ['Create account', 'Access account', 'Admin', 'Exit'],
      arrowLabel: 'talks to',
      arrowDirection: 'forward',
      rightTitle: 'Bank',
      rightSubtitle: 'An ArrayList of BankAccount, numbers from 1001',
      rightChips: ['Deposit', 'Withdraw', 'Transfer', 'History', 'Lock after 3 tries'],
      caption:
        'The menus are dialog boxes. Behind them, Bank finds the account and BankAccount enforces the rules.',
    },
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'Many beginner banking programs let anyone in. There is no login and nothing protects the balance, so they teach the arithmetic and skip the part that makes it a bank. Our intermediate programming course asked for a project that pulled several Java ideas together, so we chose a bank with passwords at its centre.',
          "We also wanted it to feel like a program, not an exercise. Instead of typing into a console, you answer dialog boxes (Java's JOptionPane).",
        ],
      },
      {
        heading: 'What we built',
        bullets: [
          {
            lead: 'Two classes with clear jobs.',
            text: "BankAccount holds one account's balance, password and history behind private fields. Bank keeps every account in an ArrayList, hands out account numbers from 1001 and moves money between accounts.",
          },
          {
            lead: 'A lock after three wrong passwords.',
            text: 'The account locks itself, and only the admin menu can unlock it or reset the password.',
          },
          {
            lead: 'Everyday banking.',
            text: 'Open an account with a first deposit, check the balance, deposit, withdraw (never below zero), transfer to another account and read the transaction list.',
          },
          {
            lead: 'An admin menu.',
            text: 'Unlock or reset an account, or view all accounts, behind its own password.',
          },
          {
            lead: 'Input checks.',
            text: 'Amounts and account numbers are checked before they are used, and every action ends with a message saying what happened.',
          },
        ],
      },
      {
        heading: 'How it turned out',
        paragraphs: [
          'It is a class project with no real users, so there are no figures to report. It runs from the dialog menus end to end, and the code is public.',
          'Our idea paper promised five features: account creation, login, deposit, withdrawal and balance. The finished program has four more: the transaction history, transfers, the three-strikes lock and the admin menu.',
        ],
      },
      {
        heading: 'What I would do differently',
        paragraphs: [
          'Everything lives in memory, so closing the program wipes every account; it needs a file or a database. Passwords are stored and compared as plain text and should be hashed. The admin password was written straight into the source, so in the public copy I replaced it with an obvious demo value. The amount check only accepts digits, which means 50.50 is rejected. And the paper promised try/catch validation where the code uses a hand-written digit check. A proper window with buttons and a table would also read better than a chain of dialog boxes.',
        ],
      },
    ],
    ctaHeading: 'Want to talk about what I can build now?',
  },
  {
    slug: 'seo',
    title: 'SEO on this site',
    shortTitle: 'SEO on this site',
    category: 'Technical SEO',
    group: 'search',
    eyebrow: null,
    summary:
      'Canonical and sharing tags on every page, a sitemap and robots file, and structured data that went from 2 blocks to 4, then checked with Lighthouse on the live pages. Lighthouse scored SEO 100 before and after, so I counted the tags instead.',
    tags: ['Technical SEO', 'JSON-LD', 'Open Graph', 'Lighthouse'],
    headline: 'What I did to make this site findable, and what the numbers could not show',
    lede:
      'This portfolio is my own test site for technical SEO. After the first build went live I added canonical tags, social-sharing tags, a sitemap, a robots file and more structured data, then measured the live pages with Lighthouse. The measurements are below, including the part where the tool could not see the work.',
    liveUrl: 'https://evanexanes.github.io/',
    repoUrl: 'https://github.com/evanexanes/evanexanes.github.io',
    practiceNote: null,
    facts: [
      {
        id: 'role',
        icon: 'person',
        label: 'Role',
        value: 'Solo: planning, build and measurement',
      },
      {
        id: 'timeline',
        icon: 'grid',
        label: 'Timeline',
        value: 'Added 28 September 2026, measured 5 October 2026',
      },
      {
        id: 'stack',
        icon: 'stack',
        label: 'Stack',
        value: 'JSON-LD · Open Graph · XML sitemap · Lighthouse 12',
      },
    ],
    diagram: {
      leftHeading: 'First build, 7 pages',
      leftItems: [
        'No canonical tags',
        'No Open Graph tags',
        'No sitemap or robots file',
        '2 JSON-LD blocks',
      ],
      arrowLabel: 'became',
      arrowDirection: 'forward',
      rightTitle: 'The build on 5 October',
      rightSubtitle: 'Counted across every page of the site',
      rightChips: [
        'Canonical 8 of 8',
        'Open Graph 8 of 8',
        '4 JSON-LD blocks',
        'Sitemap + robots.txt',
      ],
      caption: 'Tags counted in the first build and in the build live on 5 October.',
    },
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'A new site has no history for a search engine to trust, so the page itself has to say what it is. My first build looked right and scored well, but when I counted, none of its seven pages said which address was the real one, none had a sharing preview, and there was no sitemap or robots file at all.',
        ],
      },
      {
        heading: 'What I changed',
        bullets: [
          {
            lead: 'A canonical tag and Open Graph tags on every page.',
            text: 'Each page now names its own address and carries a title, description and preview for when someone shares it.',
          },
          {
            lead: 'A sitemap and a robots file.',
            text: 'The sitemap lists only pages that exist, and the build fails if one points at a missing file.',
          },
          {
            lead: 'More structured data.',
            text: 'JSON-LD went from 2 blocks to 4: the Person block gained an @id and a URL, Home gained a WebSite block and About gained a ProfilePage block.',
          },
          {
            lead: 'The four practice sites kept out of search.',
            text: 'The demo sites that sit under this one carry a noindex tag on every page (159 pages), so they cannot compete with the portfolio. The tag, not a blocked path, because a crawler has to read a page to see it.',
          },
          {
            lead: 'Checks that fail the build.',
            text: 'A missing canonical, a JSON-LD block that does not parse, or a sitemap entry with no file stops the publish step.',
          },
        ],
      },
      {
        heading: 'What the measurements showed',
        paragraphs: [
          'I ran Lighthouse 12 on the live pages on 5 October, and compared the first build with the current one on my own computer, with the same settings and the median of three runs. Every live page scored 99 or 100 in all four categories. On a simulated slow phone connection, the largest element on Home appeared in 1.8 seconds, and the page transferred 115 KB.',
          'Two things went wrong on the way, and I kept both in the record. The accessibility score of one page was 96 because links were told apart from text by colour alone; underlining them brought it to 100. And my first draft of this page said every page scores 100. The live re-run showed one page at 99 on mobile, so I corrected the claim before publishing.',
          'Speed did not improve. The comparison shows mobile performance at 99 for the first build and 98 now, because the site gained code and tags. So the accurate word is held, not improved.',
        ],
      },
      {
        heading: 'What the tool could not show',
        paragraphs: [
          "Lighthouse gave the SEO category 100 both before and after, so the score cannot show any of this work. That is why I counted the tags instead. On 7 October, Google's site: search listed 2 pages of the site (Home and About) and no case study yet, while Bing listed about 50 results. I resubmitted the sitemap to Search Console. There is no field data from real visitors, because a site this new has none, so I make no claim about rankings or traffic.",
        ],
      },
      {
        heading: 'What I would do differently',
        paragraphs: [
          'I would add the canonical tags, sitemap and structured data in the first build, since they cost almost nothing when the pages are being written and they took a second pass to add. I would run Lighthouse on a real phone and on Chrome, not only on an emulated one in Edge. And I would measure the pages that I only ran once more than once, because I do not know how much those scores move from run to run.',
        ],
      },
    ],
    ctaHeading: 'Want to talk about what I can build now?',
  },
];
