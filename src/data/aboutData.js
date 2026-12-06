export const ABOUT_STATS = [
  {
    id: 'certificates',
    number: '33',
    label: 'completed certificates',
    actionLabel: 'PDF for every certificate',
    actionType: 'scroll',
    target: '#certificatesSection',
  },
  {
    id: 'case-studies',
    number: '7',
    label: 'case studies on this site',
    actionLabel: 'Read them',
    actionType: 'navigate',
    target: { page: 'home', hash: '#work' },
  },
  {
    id: 'repos',
    number: '10+',
    label: 'public repositories on GitHub',
    actionLabel: 'Open GitHub',
    actionType: 'external',
    target: 'https://github.com/evanexanes',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'build-daily',
    label: 'Build daily',
    isPrimary: true,
    items: ['WordPress', 'Elementor', 'ACF', 'JetEngine', 'HTML / CSS', 'Wix'],
    note: null,
  },
  {
    id: 'search-data',
    label: 'Search & structured data',
    isPrimary: false,
    items: [
      'On-page SEO',
      'Technical SEO',
      'Schema markup (JSON-LD)',
      'FAQPage & LocalBusiness schema',
      'Slug audits',
      '301 redirects',
      'Redirect-chain repair',
      'AEO / GEO / AIO',
      'Google Search Console',
      'Google Analytics 4',
      'Rich Results Test',
      'Ubersuggest',
    ],
    note: 'Slugs audited before a rename, redirect chains collapsed back to one hop.',
  },
  {
    id: 'comfortable',
    label: 'Comfortable with',
    isPrimary: false,
    items: ['Responsive layout', 'WCAG AA basics', 'Figma', 'Git'],
    note: null,
  },
  {
    id: 'learning',
    label: 'Still learning',
    isPrimary: false,
    items: ['React', 'Tailwind CSS', 'Python', 'Java', 'SQL'],
    note: 'Building fluency through coursework and practical projects.',
  },
];

export const CERT_CATEGORIES = [
  {
    id: 'prog',
    count: 15,
    title: 'Programming & data structures',
    summary: 'Java, Python, recursion, linked lists, stacks and trees',
  },
  {
    id: 'm365',
    count: 12,
    title: 'Business, project management & Microsoft 365',
    summary: 'Project management, career skills and the Microsoft 365 apps',
  },
  {
    id: 'net',
    count: 3,
    title: 'Networking & Linux',
    summary: 'Cisco Packet Tracer and the Linux command line',
  },
  {
    id: 'ai',
    count: 3,
    title: 'AI & workspace tools',
    summary: 'Prompt engineering, ChatGPT agents and Notion',
  },
];

export const CERTIFICATE_GROUPS = [
  {
    id: 'prog',
    title: 'Programming & data structures',
    countLabel: '15 certificates',
    items: [
      {
        id: 'oracle-java-foundations',
        title: 'Java Foundations',
        issuer: 'Oracle Academy',
        pdf: 'assets/certificates/oracle-java-foundations.pdf',
        verifyUrl: null,
      },
      {
        id: 'datacamp-intro-java',
        title: 'Introduction to Java',
        issuer: 'DataCamp',
        pdf: 'assets/certificates/datacamp-introduction-to-java.pdf',
        verifyUrl: null,
      },
      {
        id: 'datacamp-intermediate-java',
        title: 'Intermediate Java',
        issuer: 'DataCamp',
        pdf: 'assets/certificates/datacamp-intermediate-java.pdf',
        verifyUrl: null,
      },
      {
        id: 'datacamp-oop-java',
        title: 'Introduction to Object-Oriented Programming in Java',
        issuer: 'DataCamp',
        pdf: 'assets/certificates/datacamp-oop-in-java.pdf',
        verifyUrl: null,
      },
      {
        id: 'linkedin-java-11',
        title: 'Learning Java 11',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-learning-java-11.pdf',
        verifyUrl:
          'https://www.linkedin.com/learning/certificates/5e227eea0f0b5d51c6be31c85f93ede5e0e9e613166cddbca9b652727cee5e72',
      },
      {
        id: 'datacamp-intro-python',
        title: 'Introduction to Python',
        issuer: 'DataCamp',
        pdf: 'assets/certificates/datacamp-introduction-to-python.pdf',
        verifyUrl: null,
      },
      {
        id: 'datacamp-intermediate-python',
        title: 'Intermediate Python',
        issuer: 'DataCamp',
        pdf: 'assets/certificates/datacamp-intermediate-python.pdf',
        verifyUrl: null,
      },
      {
        id: 'linkedin-python-non-prog',
        title: 'Python for Non-Programmers',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-python-for-non-programmers.pdf',
        verifyUrl:
          'https://www.linkedin.com/learning/certificates/feb793d12759a1afca8086e19fe1069960782a7a439c50d6dd40aabc8b69b02c',
      },
      {
        id: 'linkedin-learning-python',
        title: 'Learning Python',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-learning-python.pdf',
        verifyUrl:
          'https://www.linkedin.com/learning/certificates/ae433077758f1baa7e156836f4fc7a4d118c8458b0f07b454a052c8894a0c3da',
      },
      {
        id: 'linkedin-python-recursion',
        title: 'Python: Recursion',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-python-recursion.pdf',
        verifyUrl:
          'https://www.linkedin.com/learning/certificates/c348df6c920cf55e7f144c3b630d49f7d7a706f427ddc0bc5f95dc8d98a93ff4',
      },
      {
        id: 'linkedin-python-linked-lists',
        title: 'Python Data Structures: Linked Lists',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-python-linked-lists.pdf',
        verifyUrl:
          'https://www.linkedin.com/learning/certificates/f843a45ca3bf9e12fe1662be8169087d56285497dfaf67b48d5c46a107e584fd',
      },
      {
        id: 'linkedin-python-stacks',
        title: 'Python Data Structures: Stacks, Deques, and Queues',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-python-stacks-deques-queues.pdf',
        verifyUrl:
          'https://www.linkedin.com/learning/certificates/aa478b8592f4f62399150c522a1813aeb30bbbe668d911d863fcc60b59531376',
      },
      {
        id: 'linkedin-python-trees',
        title: 'Python Data Structures: Trees',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-python-trees.pdf',
        verifyUrl:
          'https://www.linkedin.com/learning/certificates/6a6ff6dcc10b8d3bce9f21509a5ac1b4ba8550913bf71d9069ee4c2b3d0a6e24',
      },
      {
        id: 'codecombat-intro-cs',
        title: 'Introduction to Computer Science (Python)',
        issuer: 'CodeCombat',
        pdf: 'assets/certificates/codecombat-introduction-to-computer-science.pdf',
        verifyUrl: null,
      },
      {
        id: 'linkedin-coding-interview',
        title: 'Get Ready for Your Coding Interview',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-coding-interview.pdf',
        verifyUrl:
          'https://www.linkedin.com/learning/certificates/bde98190f9bc829b3e002f420eb8a1f0901a27b014258cfab507d4e3d77b6e85',
      },
    ],
  },
  {
    id: 'm365',
    title: 'Business, project management & Microsoft 365',
    countLabel: '12 certificates',
    items: [
      {
        id: 'ibm-pm',
        title: 'Project Management Fundamentals',
        issuer: 'IBM SkillsBuild · Credly',
        pdf: 'assets/certificates/ibm-project-management-fundamentals.pdf',
        verifyUrl: 'https://www.credly.com/go/Py6nTpje',
      },
      {
        id: 'ibm-career',
        title: 'Career Management Essentials',
        issuer: 'IBM SkillsBuild · Credly',
        pdf: 'assets/certificates/ibm-career-management-essentials.pdf',
        verifyUrl: 'https://www.credly.com/badges/1df012a1-92ec-438c-b377-a71666d5154f',
      },
      {
        id: 'linkedin-excel',
        title: 'Excel Essential Training (Microsoft 365)',
        issuer: 'LinkedIn Learning · NASBA CPE credit',
        pdf: 'assets/certificates/linkedin-excel-essential-training.pdf',
        verifyUrl:
          'https://www.linkedin.com/learning/certificates/970d48c12590f7038524f17ba11b0b4f202b026212ab518ae66fc94e4de1fef3',
      },
      {
        id: 'linkedin-teams',
        title: 'Microsoft Teams Essential Training',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-teams-essential-training.pdf',
        verifyUrl: null,
      },
      {
        id: 'linkedin-outlook',
        title: 'Outlook Essential Training (Microsoft 365)',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-outlook-essential-training.pdf',
        verifyUrl: null,
      },
      {
        id: 'linkedin-word',
        title: 'Word Essential Training (Microsoft 365)',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-word-essential-training.pdf',
        verifyUrl: null,
      },
      {
        id: 'linkedin-powerpoint',
        title: 'PowerPoint Essential Training (Microsoft 365)',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-powerpoint-essential-training.pdf',
        verifyUrl: null,
      },
      {
        id: 'linkedin-onedrive',
        title: 'OneDrive for Business Essential Training',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-onedrive-essential-training.pdf',
        verifyUrl: null,
      },
      {
        id: 'linkedin-onenote',
        title: 'OneNote for Windows 10 Essential Training',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-onenote-essential-training.pdf',
        verifyUrl: null,
      },
      {
        id: 'linkedin-sharepoint',
        title: 'Learning SharePoint Online',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-sharepoint-online.pdf',
        verifyUrl: null,
      },
      {
        id: 'linkedin-team-collab',
        title: 'Team Collaboration in Microsoft 365',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-team-collaboration-m365.pdf',
        verifyUrl: null,
      },
      {
        id: 'linkedin-working-smarter',
        title: 'Working Smarter with Microsoft 365 (learning path)',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-working-smarter-m365.pdf',
        verifyUrl:
          'https://www.linkedin.com/learning/certificates/b229408dddc86561ad20c3d65e0150f4ab546a605e5cd14cfa199cd2661740fd',
      },
    ],
  },
  {
    id: 'net',
    title: 'Networking & Linux',
    countLabel: '3 certificates',
    items: [
      {
        id: 'cisco-getting-started',
        title: 'Getting Started with Cisco Packet Tracer',
        issuer: 'Cisco Networking Academy',
        pdf: 'assets/certificates/cisco-getting-started-packet-tracer.pdf',
        verifyUrl: null,
      },
      {
        id: 'cisco-exploring-networking',
        title: 'Exploring Networking with Cisco Packet Tracer',
        issuer: 'Cisco Networking Academy',
        pdf: 'assets/certificates/cisco-exploring-networking-packet-tracer.pdf',
        verifyUrl: null,
      },
      {
        id: 'linux-lfs101',
        title: 'Introduction to Linux (LFS101)',
        issuer: 'Linux Foundation',
        pdf: 'assets/certificates/linux-foundation-introduction-to-linux.pdf',
        verifyUrl: null,
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI & workspace tools',
    countLabel: '3 certificates',
    items: [
      {
        id: 'datacamp-prompt-eng',
        title: 'Understanding Prompt Engineering',
        issuer: 'DataCamp',
        pdf: 'assets/certificates/datacamp-understanding-prompt-engineering.pdf',
        verifyUrl: null,
      },
      {
        id: 'linkedin-prompt-agents',
        title: 'Prompt Engineering and AI Agents with ChatGPT',
        issuer: 'LinkedIn Learning',
        pdf: 'assets/certificates/linkedin-prompt-engineering-ai-agents-chatgpt.pdf',
        verifyUrl:
          'https://www.linkedin.com/learning/certificates/d8b713615d2545d2776ef70861ba16e569b1432a37897a4f3cbc76b6d18c2df7',
      },
      {
        id: 'notion-essentials',
        title: 'Notion Academy: Essentials',
        issuer: 'Notion Academy',
        pdf: 'assets/certificates/notion-academy-essentials.pdf',
        verifyUrl: null,
      },
    ],
  },
];

export const COURSEWORK_ASSESSMENTS = [
  {
    id: 'english-it-1',
    title: 'English for IT, Part 1',
    result: 'OpenEDG · Aug 2025 · passed, 90%',
  },
  {
    id: 'english-it-2',
    title: 'English for IT, Part 2',
    result: 'OpenEDG · Oct 2025 · passed, 100%',
  },
];
