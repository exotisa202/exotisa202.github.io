/**
 * as-folio site configuration
 *
 * Update the values below to personalize your site.
 * All configuration is fully typed — your editor will catch mistakes.
 */

// ─── Navigation types (exported for use in Navbar.astro / SearchTrigger) ────

/** A simple navigation link. */
export type NavLeaf = { label: string; href: string };

/**
 * A dropdown group. `label` is the trigger text; `children` are the menu items.
 * Maximum supported depth is 2 levels (group → item). Do not nest further.
 */
export type NavDropdown = { label: string; children: NavLeaf[] };

/** A top-level nav entry — either a plain link or a dropdown group. */
export type NavItem = NavLeaf | NavDropdown;

/** Keys of `site.socials`, used to pick and order links (e.g. `hero.primaryLinks`). */
export type SocialKey =
  | 'email'
  | 'x_username'
  | 'linkedin_username'
  | 'github_username'
  | 'gitlab_username'
  | 'scholar_userid'
  | 'orcid_id'
  | 'inspire_id'
  | 'researchgate_username'
  | 'arxiv_id'
  | 'youtube_id'
  | 'instagram_username'
  | 'mastodon_url'
  | 'bluesky_handle'
  | 'medium_username'
  | 'cv_pdf'
  | 'rss_icon';

/** One web-ready photograph, with dimensions to avoid layout shift. */
type LandscapePhoto = {
  image: `/assets/photography/${string}.webp`;
  thumbnail: `/assets/photography/${string}.webp`;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

const photography = {
  /** Show the gallery and its nav link once selected images are available. */
  enabled: false,
  href: '/photography/',
  title: 'Photography',
  description: 'A selection of landscape photographs.',
  empty: 'The gallery is being prepared.',
  /** Curated order; the first photograph leads the gallery. */
  photos: [] as LandscapePhoto[],
};

const sectionTitles = {
  publications: 'Research',
  projects: 'Projects',
  blog: 'Blog',
  cv: 'CV',
  news: 'News',
  resources: 'Resources',
};

const sketch = (name: string) => `/assets/img/notebook/${name}.webp`;

export const site = {
  sectionTitles,
  /** Optional interactive project demo link configuration (disabled). */
  scopedMemory: { enabled: false, slug: '', href: '', launch: '', projects: [] as string[] },
  // ─── Derived deployment values ────────────────────────────────────────────

  /** Site origin from Astro's resolved `site` option. */
  url: import.meta.env.SITE.replace(/\/$/, ''),

  /** Base path from Astro's resolved `base` option. */
  base: import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL.replace(/\/$/, ''),

  // ─── Identity ──────────────────────────────────────────────────────────────

  /** Site title. Shown in the browser tab and navbar. */
  title: 'Afroza Parvin Disa',

  /** Site description. Used in meta tags. */
  description:
    'Academic and research portfolio of Afroza Parvin Disa — applying Computer Vision, Deep Learning, and Language Models across interdisciplinary domains.',

  /** Language code for the site. */
  lang: 'en',

  // ─── Author ────────────────────────────────────────────────────────────────

  author: {
    /** Full name shown in navbar, about page heading, and footer. */
    name: 'Afroza Parvin Disa',

    /** Short email address (used in social links). */
    email: 'afrozadisa202@gmail.com',

    /** Path to profile photo. Place image in public/assets/img/. */
    avatar: '/assets/img/prof_pic.svg',

    /**
     * Subtitle below your name on the about page.
     * HTML is supported.
     */
    subtitle: `Remote Researcher at <a href="https://www.rmit.edu.au/">RMIT University</a> <span aria-hidden="true">·</span> B.Sc. CSE, <a href="https://www.buet.ac.bd/">BUET</a>`,

    /**
     * Address block below profile photo.
     * HTML is supported.
     */
    moreInfo: '' as string,
  },

  artwork: {
    /** Use the illustrated masthead, portrait treatment and selected project sketches. */
    enabled: true,
    /** Animate the drawings on entry and interaction unless reduced motion is requested. */
    motion: true,
    /** Add the reversible portrait, day/night skyline, theme reveal and writing desk. */
    scenes: true,
    /** Use the woven theme across the site and the pullable thread on the homepage. */
    weave: {
      enabled: true,
      day: sketch('rivers'),
      night: sketch('rivers-night'),
      winter: sketch('rivers-winter'),
      goose: sketch('woven-goose'),
      streetcar: sketch('woven-tram'),
      loop: sketch('woven-knot'),
      origin: 'Dhaka',
      destination: 'Melbourne',
      /** Lead the homepage with the academic profile layout. */
      desk: {
        enabled: true,
        /** Use a portrait and text on the homepage. Other pages keep their artwork. */
        simple: true,
        /** Show the academic profile with affiliations, news and paper summaries. */
        academic: {
          enabled: true,
          focus:
            'I focus on applying <strong>Computer Vision</strong>, <strong>Deep Learning</strong>, and <strong>Language Models</strong> to real-world <strong>interdisciplinary domains</strong> — from physics-informed transportation safety and AI in healthcare / medical imaging to multilingual LLM safety, commonsense reasoning, and crisis emotion analysis.',
          links: ['email', 'github_username'] as SocialKey[],
          /** Link each stop on the academic timeline to work completed there. */
          path: {
            enabled: true,
            label: 'Education and experience',
            stops: [
              {
                name: 'BUET',
                org: 'Bangladesh University of Engineering and Technology',
                role: 'B.Sc. in CSE',
                when: 'Apr 2019 – Mar 2025',
                text: 'B.Sc. in Computer Science and Engineering at BUET. Completed an undergraduate thesis on augmenting transformers with external knowledge (ConceptNet, Wiktionary) and served as Treasurer of the Bangladesh Women in CSE Club (BWCSE).',
                links: [
                  ['Education', '/cv/#education'],
                  ['BUET', 'https://www.buet.ac.bd/'],
                ],
              },
              {
                name: 'Pubali Bank',
                org: 'Pubali Bank, Motijheel Headquarters',
                role: 'Software Development Intern',
                when: 'May 2023 – Jun 2023',
                text: 'Developed a Fixed Deposit Receipt (FDR) mobile banking module (Java, Kotlin, ASP.NET Core, Oracle, REST APIs, IIS) and earned the eSRD-Lab (BUET) & Pubali Bank Virtual Training certification, facilitated under the ICT Division, Government of Bangladesh.',
                links: [
                  ['Experience', '/cv/#experience'],
                  ['FDR Module & Certificate', '/projects/pubali-bank-fdr-module/'],
                  ['Certificate (PDF)', '/assets/pdf/pubali-bank-virtual-training-certificate.pdf'],
                ],
              },
              {
                name: 'Datalytics Labs',
                org: 'Datalytics Labs',
                role: 'CV Researcher',
                when: 'Aug 2024 – Sep 2024',
                text: 'Implemented the Florence2 model and fine-tuned vision models for precise object labeling and real-time weapon detection in videos.',
                links: [['Experience', '/cv/#experience']],
              },
              {
                name: 'RMIT University',
                org: 'RMIT University',
                role: 'Remote Researcher',
                when: 'May 2025 – Present',
                text: 'Collaborating on an intersection traffic-safety study integrating kinematic constraints (v = u + at) with YOLOv9 and DeepSORT for velocity estimation and surrogate safety metrics (ATRF 2026).',
                links: [
                  ['Research', '/publications/'],
                  ['Object Velocity Inference', '/projects/object-velocity-inference/'],
                ],
              },
            ],
          },
          research: 'Selected research',
          software: 'Software',
          overview: 'Overview',
          more: 'Full bio',
          expand: 'Enlarge figure',
          close: 'Close figure',
          studies: {
            disa2024commonsense: {
              image: 'kear-commonsense.png',
              alt: 'KEAR external-attention pipeline combining ConceptNet, Wiktionary, and training data with ELECTRA-base, lifting CommonsenseQA accuracy from 75.0% to 79.19%.',
              venue: 'BUET CSE Thesis',
            },
            disa2024sentiment: {
              image: 'ureporter-sentiment.png',
              alt: 'Three-stage uReporter multilingual emotion analysis pipeline across 124 anonymous reports with GPT-4o translation, NRC Lexicon, and 6 Hugging Face transformers.',
              venue: 'ACM CSCW',
            },
          } as Record<string, { image: string; alt: string; venue?: string }>,
        },
        /** Show one supporting section at a time below research and tools. */
        readingTabs: {
          enabled: true,
          label: 'More from the portfolio',
          writing: 'Writing',
          papers: sectionTitles.publications,
        },
        shortcuts: true,
        sourceLinks: true,
        researchLead: true,
        lead: {
          before: 'I work on ',
          topic: 'Computer Vision',
          after: ' and physics-informed deep learning for safety-critical systems.',
        },
        tickets: true,
        riverClock: {
          enabled: false,
          originZone: 'Asia/Dhaka',
          destinationZone: 'Australia/Melbourne',
          label: 'Compare local times',
          hint: 'Drag to compare times',
          reset: 'Back to now',
        },
        paperStamps: true,
        copyCitations: true,
        airMail: true,
        contactLabel: 'Send me a note',
        day: sketch('coding-day'),
        night: sketch('coding-night'),
        bio: [
          'I’m a Computer Vision researcher based in <strong>Edmonton, Canada</strong> (with a valid Canadian work permit), holding a B.Sc. in Computer Science and Engineering from <a href="https://www.buet.ac.bd/">BUET</a> and currently collaborating remotely with <a href="https://www.rmit.edu.au/">RMIT University</a> on applied deep learning for interdisciplinary research.',
        ],
        links: ['email', 'github_username'] as SocialKey[],
        aboutLinks: [] as SocialKey[],
        papersTitle: 'Selected research',
        code: [
          'tracks = tracker.update(detections)',
          'velocity = pinn.estimate(tracks)',
          'metrics = compute_ssm(velocity)',
        ],
        research: {
          title: 'Research',
          entries: [] as Array<{
            id: string;
            bookmark: string;
            title: string;
            summary: string | { before: string; highlight: string; after: string };
            detail: string;
            href: string;
            sources: Array<{ label: string; href: string }>;
            image: string;
            height: number;
            animation: string;
          }>,
        },
        tools: {
          title: 'Selected projects',
          entries: [
            {
              id: 'object-velocity-inference',
              detail: 'YOLOv9, DeepSORT, and physics-informed velocity estimation for intersection safety.',
              image: sketch('wheel'),
              height: 281,
              animation: 'steer',
            },
            {
              id: 'ray-tracing',
              detail: 'C++ ray tracer with interactive OpenGL preview and BMP output.',
              image: sketch('journal'),
              height: 231,
              animation: 'underline',
            },
            {
              id: 'beyond-the-seas',
              detail: 'Graduate-study explorer built with React, Express, and PostgreSQL for university discovery, SQL-based matching, and shortlisting.',
              image: sketch('anvil'),
              height: 280,
              animation: 'strike',
            },
          ],
        },
        location: 'Edmonton, AB, Canada · Valid Canadian Work Permit',
        back: 'Back to top',
      },
      ascii: true,
      asciiLabel: 'Toggle ASCII artwork',
      scholarLabel: 'Scholar',
      arcade: {
        enabled: false,
        title: 'Arcade',
        marquee: '/assets/img/arcade/marquee.svg',
        home: 'Portfolio',
        games: 'Choose a game',
        hopTitle: 'Branch Hop',
        memoryTitle: 'Memory Bits',
        night: '/assets/img/arcade/river.svg',
        hop: {
          instructions: 'Clear 10 bugs to cross the river. Tap the scene or press Space to jump.',
          score: 'Cleared',
          best: 'Best',
          play: 'Start run',
          jump: 'Jump',
          pause: 'Pause',
          resume: 'Resume',
          replay: 'Play again',
          paused: 'Run paused',
          lost: 'Caught a bug!',
          won: 'All checks passed!',
          goal: 10,
          chances: 3,
          lives: 'Lives',
          hit: 'Try that jump again!',
          retry: 'Continue',
        },
        memory: {
          instructions: 'Flip two tiles at a time to find all six pairs.',
          moves: 'Moves',
          pairs: 'Pairs',
          restart: 'Shuffle',
          replay: 'Play again',
          hidden: 'Face down',
          tile: 'Tile',
          selected: 'Find its twin.',
          miss: 'Different bits. Try again.',
          matched: 'Pair found!',
          won: 'All six pairs found!',
          sprites: {
            goose: 'Goose',
            bug: 'Bug',
            terminal: 'Terminal',
            heart: 'Heart',
            disk: 'Floppy disk',
            branch: 'Branch',
          },
        },
      },
      /** Portfolio prompt with local commands. */
      terminal: {
        enabled: true,
        ask: 'Ask',
        shortcut: '⌘ K',
        controlShortcut: 'Ctrl K',
        ai: {
          enabled: false,
          endpoint: '',
          hint: 'Local lookup across my research, projects, and CV.',
          thinking: 'Looking through my research and projects…',
          source: 'Source',
          followUp: 'Ask a follow-up…',
          missing:
            'I couldn’t find that in the portfolio. Try a paper, a project or a question about my background.',
          unavailable: 'I couldn’t get an answer. Try again or use a command below.',
          limited:
            'The question limit has been reached. Try again later or use the local commands.',
        },
        prompt: '~/disa',
        placeholder: 'Ask about my work…',
        label: 'Ask about my research, projects or experience',
        submit: 'Run query',
        close: 'Close answers',
        hint: 'Local lookup · Try a command or ask a question',
        unknown: 'I couldn’t match that to a topic. Try one of these commands.',
        actions: { demo: '/demo', journey: '/journey', ascii: '/ascii' },
        topics: [
          {
            command: '/research',
            keywords: ['paper', 'papers', 'publications', 'research', 'vision', 'healthcare', 'medical', 'llm'],
            answer:
              'My research spans Computer Vision, AI in Healthcare, Medical Imaging, physics-informed deep learning for intersection traffic safety, and graded prompt-safety classifiers for Bangla and code-mixed LLMs.',
            href: '/publications/',
            link: 'Browse research',
          },
          {
            command: '/atrf',
            keywords: ['atrf', 'velocity', 'traffic', 'rmit', 'pinn', 'yolov9', 'deepsort', 'intersection'],
            answer:
              'Our paper on physics-informed deep learning (v = u + at) with YOLOv9 and DeepSORT for estimating vehicle velocity at intersections was accepted at ATRF 2026 in Sydney (Paper 103).',
            href: '/publications/parvez2026velocity/',
            link: 'Read ATRF 2026 summary',
          },
          {
            command: '/projects',
            keywords: ['project', 'projects', 'code', 'software', 'github', 'ray tracing', 'beyondtheseas', 'learnearn'],
            answer:
              'I build computer vision pipelines, graphics engines, and full-stack software — including Object Velocity Inference, a C++ ray tracer, BeyondTheSeas, and LearnEarn.',
            href: '/projects/',
            link: 'Explore projects',
          },
          {
            command: '/cv',
            keywords: ['cv', 'resume', 'education', 'experience', 'buet', 'datalytics', 'pubali', 'ict division', 'awards'],
            answer:
              'I hold a B.Sc. in CSE from BUET, completed internships at Pubali Bank and Datalytics Labs, and collaborate remotely with RMIT University on traffic-safety research.',
            href: '/cv/',
            link: 'Read my CV',
          },
          {
            command: '/kear',
            keywords: ['kear', 'commonsense', 'commonsenseqa', 'electra', 'conceptnet', 'wiktionary', 'thesis'],
            answer:
              'Our BUET thesis augments ELECTRA-base (110M) with Knowledgeable External Attention (KEAR) using ConceptNet, Wiktionary, and training-set examples — lifting CommonsenseQA dev accuracy from 75.0% to 79.19% (+4.19 pp), beating fine-tuned GPT-3 175B (73.0%).',
            href: '/projects/kear-commonsense-reasoning/',
            link: 'Explore KEAR thesis',
          },
          {
            command: '/ureporter',
            keywords: ['ureporter', 'sentiment', 'emotion', 'bangladesh', 'crisis', 'cscw', 'lexicon', 'roberta', 'xlm'],
            answer:
              'Our uReporter study analyzes 124 anonymous crisis reports in English, Bangla, and Romanized Bangla using GPT-4o translation, the NRC Emotion Lexicon, and six Hugging Face transformer models (submitted to ACM CSCW).',
            href: '/projects/ureporter-sentiment-analysis/',
            link: 'Explore uReporter study',
          },
          {
            command: '/about',
            keywords: ['who', 'whoami', 'afroza', 'parvin', 'disa', 'bio', 'about', 'edmonton', 'canada', 'location', 'work permit'],
            answer:
              'I’m Afroza Parvin Disa, a Computer Vision researcher based in Edmonton, Canada (valid Canadian work permit), applying Computer Vision, Deep Learning, and Language Models across interdisciplinary domains — from transportation safety and AI in healthcare / medical imaging to multilingual LLM safety, commonsense reasoning, and crisis emotion analysis.',
            href: '#home-about',
            link: 'More about me',
          },
        ],
      },
      pull: 'Pull the thread',
      hint: 'Pull down or press to start. Drag sideways or use the arrow keys to explore my journey.',
      close: 'Close journey',
      stops: [
        {
          date: '2019–25',
          title: 'BUET',
          organization: 'Bangladesh University of Engineering and Technology',
          detail: 'B.Sc. in Computer Science and Engineering at BUET.',
          link: 'My education',
          href: '/cv/#education',
        },
        {
          date: '2023',
          title: 'Pubali Bank',
          organization: 'Pubali Bank, Motijheel Headquarters',
          detail: 'Software Development Intern building an FDR mobile banking module (certified via eSRD-Lab BUET & Pubali Bank, facilitated under the ICT Division).',
          link: 'My experience',
          href: '/cv/#experience',
        },
        {
          date: '2024',
          title: 'Datalytics Labs',
          organization: 'Datalytics Labs',
          detail: 'CV Researcher implementing Florence2 and real-time weapon detection.',
          link: 'My experience',
          href: '/cv/#experience',
        },
        {
          date: '2025–Present',
          title: 'RMIT University',
          organization: 'RMIT University',
          detail: 'Remote Researcher working on physics-informed deep learning for traffic safety.',
          link: 'Explore my research',
          href: '/publications/',
        },
      ],
      firstPaper: 'parvez2026velocity',
      researchLabel: 'All research',
      newsLabel: 'All news',
      showStories: false as boolean,
      workLabel: 'All projects',
      projects: {} as Record<
        string,
        { image: string; animation: 'dinner' | 'library' | 'sail'; line: string; trace: string }
      >,
      questions: {} as Record<
        string,
        { question: string; answer: string; takeaway?: string; choice?: boolean }
      >,
      choice: {
        request: '',
        withCue: '',
        shops: [] as string[],
        selected: '',
        label: '',
        explanation: '',
      },
      statuses: {
        parvez2026velocity: 'Accepted',
        disa2026promptsafety: 'In progress',
        disa2026trajectory: 'Under review',
        disa2024commonsense: 'BUET Thesis',
        disa2024sentiment: 'Submitted',
        disa2023bookcover: 'ML project',
      } as Record<string, string>,
      /** Short linked announcements for the homepage, keyed by Markdown entry ID. */
      news: {
        '2026-11-01-langcode-prompt-safety': {
          before: 'Ranked 2nd (96.14) on the LangCode dev leaderboard for ',
          label: 'graded prompt-safety classifiers',
          href: '/publications/disa2026promptsafety/',
          after: '.',
        },
        '2026-06-01-atrf-2026-paper-accepted': {
          before: 'Our physics-informed velocity estimation paper was accepted at ',
          label: 'ATRF 2026',
          href: '/publications/parvez2026velocity/',
          after: ' (Paper 103, Sydney).',
        },
        '2025-05-01-rmit-remote-researcher': {
          before: 'Started collaborating remotely as a researcher with ',
          label: 'RMIT University',
          href: '/cv/#experience',
          after: ' on intersection traffic safety.',
        },
      } as Record<string, { before: string; label: string; href: string; after: string }>,
    },
    /** Texture behind the homepage and its navigation. Set to '' for plain paper. */
    paper: sketch('paper'),
    paperPlane: true,
    interiors: true,
    sections: {
      publications: sketch('publications'),
      projects: sketch('projects'),
      blog: sketch('blog'),
      cv: sketch('cv'),
      news: sketch('news'),
      resources: sketch('resources'),
    },
    posts: {} as Record<string, string>,
    projectPreviews: {} as Record<string, string>,
    papers: {} as Record<string, string>,
    archives: sketch('catalogue'),
    photography: sketch('camera'),
    notFound: sketch('globe'),
    flipLabel: 'Flip portrait between photograph and ink sketch',
    signature: '',
    landscape: '/assets/img/notebook/river-valley.webp',
    sun: '/assets/img/notebook/sun.webp',
    aurora: '/assets/img/notebook/aurora.webp',
    streetcar: '/assets/img/notebook/streetcar.webp',
    portraitBack: '',
    writingDesk: '/assets/img/notebook/desk.webp',
    tape: '/assets/img/notebook/tape.webp',
    caption: '/assets/img/notebook/location.webp',
    captionText: '',
    projects: {} as Record<string, { image: string; animation?: 'sleep' | 'flow' | 'waves' }>,
  },

  // ─── Social links ──────────────────────────────────────────────────────────

  socials: {
    email: 'afrozadisa202@gmail.com',
    x_username: undefined as string | undefined,
    linkedin_username: undefined as string | undefined,
    github_username: 'exotisa202' as string | undefined,
    gitlab_username: undefined as string | undefined,
    scholar_userid: undefined as string | undefined,
    orcid_id: undefined as string | undefined,
    inspire_id: undefined as string | undefined,
    researchgate_username: undefined as string | undefined,
    arxiv_id: undefined as string | undefined,
    youtube_id: undefined as string | undefined,
    instagram_username: undefined as string | undefined,
    mastodon_url: undefined as string | undefined,
    bluesky_handle: undefined as string | undefined,
    medium_username: undefined as string | undefined,
    cv_pdf: undefined as string | undefined,
    rss_icon: false,
  },

  socialLabels: {
    email: 'Email',
    x_username: 'X (Twitter)',
    linkedin_username: 'LinkedIn',
    github_username: 'GitHub',
    gitlab_username: 'GitLab',
    scholar_userid: 'Google Scholar',
    orcid_id: 'ORCID',
    inspire_id: 'InspireHEP',
    researchgate_username: 'ResearchGate',
    arxiv_id: 'arXiv',
    youtube_id: 'YouTube',
    instagram_username: 'Instagram',
    mastodon_url: 'Mastodon',
    bluesky_handle: 'Bluesky',
    medium_username: 'Medium',
    cv_pdf: 'CV (PDF)',
    rss_icon: 'RSS',
  } satisfies Record<SocialKey, string>,

  // ─── Navigation ────────────────────────────────────────────────────────────

  navbar: {
    labels: {
      main: 'Main',
      search: 'Search',
      searchPanel: {
        placeholder: 'Search or jump to…',
        navigate: 'Navigate',
        select: 'Open',
        close: 'Close search',
        escape: 'Esc',
        empty: 'No results found.',
        navigation: 'Navigation',
        results: 'Search results',
        posts: 'Blog posts',
        projects: 'Projects',
        teaching: 'Teaching',
      },
      menu: 'Toggle navigation',
      theme: { light: 'Switch to light mode', dark: 'Switch to dark mode' },
    },
    fixed: true,
    socialIcons: false,
    items: [
      { label: 'Home', href: '/' },
      { label: sectionTitles.publications, href: '/publications/' },
      { label: sectionTitles.projects, href: '/projects/' },
      { label: sectionTitles.cv, href: '/cv/' },
      { label: sectionTitles.news, href: '/news/' },
    ] as NavItem[],
  },

  photography,

  // ─── Footer ────────────────────────────────────────────────────────────────

  footer: {
    text: '',
    lastUpdated: false,
    impressum: undefined as string | undefined,
    position: 'normal' as 'sticky' | 'normal' | 'hidden',
  },

  // ─── CV page ───────────────────────────────────────────────────────────────

  cv: {
    format: 'rendercv' as 'rendercv' | 'jsonresume',
    pdfPath: '',
    downloadLabel: 'Download PDF',
    awardsHeading: 'Honors, Awards & Certifications',
    illustrated: true,
    logos: {
      'Bangladesh University of Engineering and Technology': {
        src: '/assets/images/education/buet-logo.png',
        shape: 'crest',
      },
      'Pubali Bank, Motijheel Headquarters': {
        src: '/assets/images/orgs/pubali-bank.svg',
      },
      'Datalytics Labs': {
        src: '/assets/images/orgs/datalytics-labs.svg',
      },
      'RMIT University': {
        src: '/assets/images/orgs/rmit-university.svg',
      },
    } as Record<string, { src: string; shape?: 'circle' | 'crest' | 'padded' }>,
    drawings: {
      contact: sketch('cv-letter'),
      education: sketch('cv-graduation'),
      experience: sketch('cv-computer'),
      awards: sketch('cv-trophy'),
      skills: sketch('cv-tools'),
      publications: sketch('cv-manuscript'),
    } as Record<string, string>,
    labels: {
      description: 'Curriculum vitae',
      navigation: 'CV sections',
      contact: 'Profile',
      education: 'Education',
      experience: 'Experience',
      publications: sectionTitles.publications,
      publicationsHeading: 'Selected Research',
      awards: 'Awards',
      skills: 'Skills',
      interests: 'Interests',
      languages: 'Languages',
      degreeSeparator: ' in ',
      technologiesPrefix: 'Technologies:',
    },
  },

  // ─── Blog ──────────────────────────────────────────────────────────────────

  blog: {
    name: sectionTitles.blog,
    description: 'Notes on computer vision, AI in healthcare, and deep learning.',
    relatedPosts: true,
    relatedHeading: 'Related posts',
    postsPerPage: 5,
    displayTags: [] as string[],
    displayCategories: [] as string[],
    externalSources: [] as Array<{
      name: string;
      rssUrl?: string;
      posts?: Array<{ url: string; publishedDate: string }>;
      categories?: string[];
      tags?: string[];
    }>,
    wordsPerMinute: 200 as number,
    emptyMessage: 'No posts yet. Check back soon!',
  },

  // ─── About page sections ──────────────────────────────────────────────────

  hero: {
    aboutLabel: 'About',
    currentlyLabel: 'Currently',
    lead: 'I apply Computer Vision, Deep Learning, and Language Models across interdisciplinary domains.' as string,
    currently: [] as string[],
    primaryLinks: ['github_username', 'email'] as SocialKey[],
  },

  viewAllLabel: 'View all',

  announcements: {
    enabled: true,
    title: sectionTitles.news,
    description: 'News and announcements',
    empty: 'No announcements yet.',
    viewAllLabel: 'View all news',
    scrollable: false,
    limit: 3 as number | undefined,
  },

  latestPosts: {
    enabled: false,
    title: 'Latest posts',
    viewAllLabel: 'View all posts',
    scrollable: false,
    limit: 3 as number | undefined,
  },

  openSource: {
    enabled: false,
    href: '/projects/open-source/',
    title: 'Open source',
    homeLabel: 'Open source contributions',
    topic: {
      command: '/oss',
      keywords: ['open source', 'contributions'],
      answer: 'Open source contributions.',
      link: 'Browse contributions',
    },
    description: 'Selected contributions and merged pull requests in public repositories.',
    countLabel: 'merged pull requests across {count} repositories.',
    githubLabel: 'View on GitHub',
    river: sketch('git-river'),
    selectedTitle: 'Selected contributions',
    byRepoTitle: 'By repository',
    showAll: 'Show all {count} repositories',
    showLess: 'Show fewer repositories',
    visibleRepos: [] as string[],
    repoNames: {} as Record<string, string>,
    featured: [] as Array<{
      repo: string;
      number: number;
      title: string;
      summary: string;
      image: string;
    }>,
  },

  selectedWork: {
    featuredProject: {
      enabled: false,
      id: '',
      label: 'Research project',
      summary: '',
      caption: '',
      outcomes: [] as Array<{ label: string; count: number }>,
      open: 'View project',
      source: 'Source code',
    },
    enabled: true,
    interactivePreview: true,
    title: 'Selected work',
    viewAllLabel: 'View all projects',
    projects: ['object-velocity-inference', 'graded-prompt-safety', 'kear-commonsense-reasoning', 'ureporter-sentiment-analysis', 'ray-tracing'] as string[],
    summaries: {
      'object-velocity-inference':
        'YOLOv9, DeepSORT, and kinematic constraints for vehicle velocity estimation at intersections.',
      'graded-prompt-safety':
        'LoRA-tuned 14B–32B language models and ensembles for Bangla and code-mixed prompt safety.',
      'kear-commonsense-reasoning':
        'ELECTRA-base (110M) augmented with ConceptNet, Wiktionary, and training-set knowledge (79.19% CSQA).',
      'ureporter-sentiment-analysis':
        'Multilingual emotion analysis of 124 anonymous uReporter crisis reports (GPT-4o, NRC Lexicon, 6 transformers).',
      'ray-tracing':
        'C++ ray tracer with an interactive OpenGL preview and BMP output.',
    } as Record<string, string>,
  },

  selectedPapers: {
    enabled: true,
    title: 'Selected research',
    viewAllLabel: 'View all research',
  },

  // ─── Features ─────────────────────────────────────────────────────────────

  features: {
    darkmode: true,
    search: true,
    progressBar: true,
    backToTop: true,
    masonry: true,
    mediumZoom: true,
    tooltips: false,
    cookieConsent: false,
    newsletter: false,
    videoEmbedding: false,
    viewTransitions: true,
    socialShare: true,
  },

  // ─── Giscus comments ──────────────────────────────────────────────────────

  giscus: {
    enabled: false,
    lazyLoad: true,
    repo: '' as `${string}/${string}`,
    repoId: '',
    category: 'Comments',
    categoryId: '',
    mapping: 'title' as 'pathname' | 'url' | 'title' | 'og:title',
    strict: true,
    reactionsEnabled: true,
    inputPosition: 'bottom' as 'top' | 'bottom',
    darkTheme: 'dark',
    lightTheme: 'light',
    lang: 'en',
  },

  // ─── Analytics ────────────────────────────────────────────────────────────

  analytics: {
    ga4: '' as string,
    cronitor: '' as string,
    pirsch: '' as string,
    openpanel: '' as string,
    googleVerification: '' as string,
    bingVerification: '' as string,
  },

  // ─── Open Graph ───────────────────────────────────────────────────────────

  og: {
    enabled: true,
    image: '' as string,
  },

  // ─── Newsletter ───────────────────────────────────────────────────────────

  newsletter: {
    endpoint: '' as string,
  },

  // ─── Teaching page ────────────────────────────────────────────────────────

  teaching: {
    calendarId: '' as string,
    timezone: 'Asia/Dhaka' as string,
  },

  // ─── Publications ─────────────────────────────────────────────────────────

  publications: {
    badges: {
      altmetric: false,
      dimensions: false,
      googleScholar: false,
      inspirehep: false,
    },
    maxAuthorLimit: 6 as number | undefined,
    rememberSearch: true,
    thumbnails: true,
    authorLastName: 'Disa' as string | undefined,
    previewDir: '/assets/img/publication_preview/',
    pdfDir: '/assets/pdf/',
    labels: {
      abstract: 'Abstract',
      bibtex: 'BibTeX',
      copyBibtex: 'Copy BibTeX',
      copied: 'Copied',
      manualCopy: 'Copy the selected BibTeX citation manually.',
      closeCitation: 'Close citation',
      details: 'Details',
      arxiv: 'arXiv',
      pdf: 'PDF',
      award: 'Award',
      supp: 'Supp',
      searchLabel: 'Search publications',
      searchPlaceholder: 'Title, author, topic',
      clearSearch: 'Clear search',
      resultCount: 'Showing {count} of {total} papers',
      noResults: 'No publications match your search.',
    },
  },

  // ─── Repositories ────────────────────────────────────────────────────────

  repositories: {
    githubUsers: true,
    githubRepos: true,
    trophies: false,
    themeLight: 'default' as string,
    themeDark: 'dark' as string,
    trophyThemeLight: 'flat' as string,
    trophyThemeDark: 'gitdimmed' as string,
  },

  // ─── Comments ─────────────────────────────────────────────────────────────

  comments: {
    disqusShortname: '' as string,
  },

  // ─── Page copy ────────────────────────────────────────────────────────────

  pages: {
    resources: {
      description: 'Writing and resources I find useful.',
      items: [] as Array<{ title: string; author: string; date: string; href: string }>,
    },
    publications: {
      description:
        'Research spanning physics-informed computer vision, traffic safety, multilingual LLM safety, and knowledge-enhanced transformers.',
      scholarLinkLabel: 'Google Scholar profile',
    },
    projects: {
      description:
        'Research prototypes, computer vision pipelines, graphics, and full-stack software projects.',
      categoriesLabel: 'Project categories',
      detailsLabel: 'Details',
    },
    teaching: {
      description: 'Course materials, schedules, and resources for classes taught.',
    },
  },

  // ─── Theme defaults ───────────────────────────────────────────────────────

  theme: {
    default: 'system' as 'light' | 'dark' | 'system',
    color: {
      light: '#103cc7' as string,
      dark: '#a4caff' as string,
      hoverLight: 'auto' as string,
      hoverDark: 'auto' as string,
    },
  },
} as const;

export const wovenTheme = site.artwork.enabled && site.artwork.scenes && site.artwork.weave.enabled;
export const illustratedHome = wovenTheme && site.artwork.weave.desk.enabled;
export const simpleHome = illustratedHome && site.artwork.weave.desk.simple;
export type SiteConfig = typeof site;
