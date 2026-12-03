import {
  BlogArticle,
  CoreHighlight,
  HeroSlide,
  JobListing,
  MetricItem,
  OfficeLocation,
  PricingTier,
  ProcessStep,
  ProjectCase,
  ServiceNowSubSection,
  ServiceOffering,
  TestimonialItem,
  WebinarItem,
} from '../types/apn';

export const COMPANY_CONTACT = {
  name: 'APN Consulting, Inc.',
  email: 'contactus@apnconsultinginc.com',
  phone: '+1 (609) 924-3400',
  phoneHref: 'tel:+16099243400',
  nowEdgeUrl: 'https://MyNowEdge.com',
  headquarters: {
    region: 'United States',
    title: 'Corporate Headquarters',
    lines: [
      'Princeton Park Corporate Center',
      '1100 Cornwall Road, Suite 219',
      'Monmouth Junction, NJ 08852',
    ],
    phone: '+1 (609) 924-3400',
    email: 'contactus@apnconsultinginc.com',
  } as OfficeLocation,
};

export const GLOBAL_OFFICES: OfficeLocation[] = [
  {
    region: 'Canada',
    title: 'Canada Office',
    lines: [
      'APN Consulting Canada Inc.',
      '200 Bay Street, North Tower, Suite 1200',
      'Toronto, ON M5J 2J2, Canada',
    ],
    email: 'contactus@apnconsultinginc.com',
  },
  {
    region: 'United Kingdom',
    title: 'United Kingdom Office',
    lines: [
      'APN Consulting UK Ltd.',
      '30 St Mary Axe, Level 28',
      'London EC3A 8BF, United Kingdom',
    ],
    email: 'contactus@apnconsultinginc.com',
  },
  {
    region: 'India',
    title: 'India Office',
    lines: [
      'APN Consulting Delivery Center',
      'HITEC City, Madhapur, Tower B',
      'Hyderabad, Telangana 500081, India',
    ],
    email: 'contactus@apnconsultinginc.com',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'servicenow-digitization',
    kicker: 'ServiceNow Premier Consulting Practice',
    headline: 'Digitize enterprise workflows with ServiceNow architecture built to scale',
    subheadline:
      'From ITSM and ITOM visibility to enterprise GRC and Customer Service Management, APN Consulting designs, implements, and supports ServiceNow platforms that eliminate operational friction.',
    ctaLabel: 'Free Consultation',
    secondaryLabel: 'Explore ServiceNow',
    secondaryRoute: 'services-servicenow',
    image: '/src/assets/images/hero_servicenow_enterprise_1796224021306.jpg',
    imageAlt: 'Enterprise technology consultants reviewing ServiceNow workflow diagrams in a modern glass office',
  },
  {
    id: 'it-talent',
    kicker: 'Two Decades of Specialized Staffing',
    headline: 'The right talent, less hiring friction, and greater business momentum',
    subheadline:
      'We connect Fortune 500 enterprises and high-growth technology teams with vetted ServiceNow architects, cloud engineers, data specialists, and domain leaders.',
    ctaLabel: 'Free Consultation',
    secondaryLabel: 'View Staffing Services',
    secondaryRoute: 'services-staffing',
    image: '/src/assets/images/hero_talent_collaboration_1796224024011.jpg',
    imageAlt: 'Senior IT consultants and software engineers collaborating at a conference table',
  },
  {
    id: 'modernization',
    kicker: 'Global Capability Center (GCC) & Enablement',
    headline: 'Build your India capability with the talent model that works for you',
    subheadline:
      'Establish and scale your own India GCC under flexible Velocity or Compliance pathways—paired with compliant international Country Enablement while retaining full operational control.',
    ctaLabel: 'Free Consultation',
    secondaryLabel: 'Explore Global Capability Center',
    secondaryRoute: 'services-gcc',
    image: '/src/assets/images/project_cloud_engineering_1796224023596.jpg',
    imageAlt: 'Modern enterprise server infrastructure and precision cloud engineering environment',
  },
];

export const CORE_HIGHLIGHTS: CoreHighlight[] = [
  {
    id: 'it-management',
    index: '01',
    title: 'IT Management',
    description:
      'Unified ITSM, CMDB governance, and service operations workflows that bring predictable SLA accountability across hybrid estates.',
    metric: '99.4% SLA adherence',
    iconName: 'server',
  },
  {
    id: 'cloud-services',
    index: '02',
    title: 'Cloud Services',
    description:
      'Multi-cloud discovery, automated provisioning, and cost optimization across AWS, Azure, and private infrastructure.',
    metric: '38% faster provisioning',
    iconName: 'cloud',
  },
  {
    id: 'data-security',
    index: '03',
    title: 'Data Security',
    description:
      'Automated SecOps, Vulnerability Response, and continuous HIPAA, SOC 2, and ISO 27001 compliance controls.',
    metric: 'Zero critical audit gaps',
    iconName: 'shield',
  },
  {
    id: 'machine-learning',
    index: '04',
    title: 'Machine Learning',
    description:
      'Predictive intelligence, intelligent ticket routing, and AI-assisted talent matching calibrated to domain requirements.',
    metric: '45% triage reduction',
    iconName: 'cpu',
  },
];

export const SERVICES_OVERVIEW: ServiceOffering[] = [
  {
    id: 'servicenow',
    index: '01',
    title: 'ServiceNow',
    subtitle: 'ServiceNow. Simplified',
    description:
      'From business need to working solution across ITOM, CSM, IRM/GRC, and HRSD—combining consulting & implementation, specialized ServiceNow talent & Academy, and managed services optimization.',
    route: 'services-servicenow',
    ctaLabel: 'Learn More',
    highlightPoints: [
      'ServiceNow Solutions & Expertise (ITOM, CSM, IRM/GRC, HRSD)',
      'Consulting & Implementation + ServiceNow Talent & Academy',
      'Managed Services & Optimization after go-live',
    ],
    featured: true,
  },
  {
    id: 'talent-that-delivers',
    index: '02',
    title: 'Staffing Services',
    subtitle: 'The Right Talent. Less Hiring Friction.',
    description:
      'Over 20 years of specialized enterprise IT and professional staffing precision—delivering contract, contract-to-hire, and direct hire talent across the US, Canada, and India.',
    route: 'services-staffing',
    ctaLabel: 'Learn More',
    highlightPoints: [
      'Contract Staffing, Contract-to-Hire & Direct Hire models',
      'ServiceNow, Cloud, Data & AI, Full Stack & Quality Engineering',
      'Precision candidate alignment over resume volume',
    ],
  },
  {
    id: 'global-capability-center',
    index: '03',
    title: 'Global Capability Center (GCC)',
    subtitle: 'Your GCC. Your People. Your Control.',
    description:
      'Flexible, talent-led India GCC build-out solutions through our Velocity (contract-to-permanent) and Compliance (direct hire) models while you retain full operational ownership.',
    route: 'services-gcc',
    ctaLabel: 'Learn More',
    highlightPoints: [
      'The Velocity Model: Identify, Deploy, Validate & Convert',
      'The Compliance Model: Define, Recruit, Verify & Hire Direct',
      'U.S. and India business alignment with client ownership',
    ],
  },
  {
    id: 'build-smart-scale-faster',
    index: '04',
    title: 'Country Enablement',
    subtitle: 'Build Smart · Scale Faster',
    description:
      'Expand engineering and consulting capacity seamlessly across the US, Canada, the United Kingdom, and India with compliant local hiring, payroll, and entity-free enablement.',
    route: 'services-country-enablement',
    ctaLabel: 'Learn More',
    highlightPoints: [
      'Build Smart: Embedded pods & Academy-trained talent',
      'Scale Faster: Multi-country compliance & onboarding',
      'Unified governance from Princeton HQ to global hubs',
    ],
  },
];

export const IMPACT_METRICS: MetricItem[] = [
  {
    id: 'happy-clients',
    label: 'Happy Clients',
    target: 1450,
    suffix: '+',
    context: 'Enterprise stakeholders supported across IT & ServiceNow programs',
  },
  {
    id: 'companies',
    label: 'Companies',
    target: 320,
    suffix: '+',
    context: 'Fortune 1000 & mid-market organizations served globally',
  },
  {
    id: 'projects-done',
    label: 'Projects Done',
    target: 890,
    suffix: '+',
    context: 'Completed workflow implementations, migrations & QA engagements',
  },
];

export const WORKING_PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'Audit existing service architectures, talent bottlenecks, CMDB health, and operational SLAs alongside business and IT leadership.',
    deliverable: 'Current-state diagnostic & readiness blueprint',
  },
  {
    number: '02',
    title: 'Planning',
    description:
      'Define phased release roadmaps, target workflow specifications, staffing skill matrices, and measurable acceptance criteria.',
    deliverable: 'Phased architecture roadmap & resource plan',
  },
  {
    number: '03',
    title: 'Execute',
    description:
      'Deploy certified ServiceNow engineers, QA automation squads, and domain specialists in transparent two-week delivery sprints.',
    deliverable: 'Configured workflows, integrations & automated test suites',
  },
  {
    number: '04',
    title: 'Deliver',
    description:
      'Transition smoothly to production with executive KPI dashboards, organizational enablement, and 24/7 managed support options.',
    deliverable: 'Production launch, runbooks & hypercare support',
  },
];

export const PROJECT_CASES: ProjectCase[] = [
  {
    id: 'innovative-interfaces',
    category: 'Employee & Customer Portals',
    title: 'Innovative Interfaces',
    clientSector: 'Global Financial Services',
    summary:
      'Redesigned fragmented legacy IT and HR request portals into a unified ServiceNow Employee Center serving 42,000 global employees.',
    outcome: '64% self-service resolution rate within 90 days of launch',
    architectureNotes: [
      'Unified Service Catalog taxonomy reduced from 480 items to 95 guided workflows',
      'Role-aware virtual agent integrated with Microsoft Teams and Okta SSO',
      'WCAG 2.1 AA compliant Service Portal component library',
    ],
    image: '/src/assets/images/hero_servicenow_enterprise_1796224021306.jpg',
    imageAlt: 'Enterprise digital portal collaboration workspace',
  },
  {
    id: 'product-engineering',
    category: 'Custom Scoped Applications',
    title: 'Product Engineering',
    clientSector: 'Enterprise Logistics Provider',
    summary:
      'Engineered custom scoped applications on ServiceNow App Engine to replace 14 spreadsheet-driven freight exception workflows.',
    outcome: '11,200 operational hours reclaimed annually across regional hubs',
    architectureNotes: [
      'Event-driven IntegrationHub spokes linking ERP, WMS, and carrier APIs',
      'Automated SLA escalation matrices by shipment priority tier',
      '100% Automated Test Framework (ATF) regression coverage prior to release',
    ],
    image: '/src/assets/images/project_cloud_engineering_1796224023596.jpg',
    imageAlt: 'Enterprise infrastructure and custom product engineering racks',
  },
  {
    id: 'analytic-solutions',
    category: 'Performance Analytics & CMDB',
    title: 'Analytic Solutions',
    clientSector: 'Multi-Hospital Healthcare Network',
    summary:
      'Implemented ServiceNow ITOM Discovery and Performance Analytics to establish a single source of truth across 68,000 clinical assets.',
    outcome: '41% reduction in mean time to resolution (MTTR) for P1 incidents',
    architectureNotes: [
      'Service Mapping for critical EHR and diagnostic imaging dependencies',
      'Executive CISO & CIO real-time compliance and capacity scorecards',
      'Automated CMDB reconciliation eliminating duplicate CI records',
    ],
    image: '/src/assets/images/blog_healthcare_grc_1796224024055.jpg',
    imageAlt: 'Healthcare IT governance specialists reviewing analytics',
  },
  {
    id: 'product-design',
    category: 'Experience Architecture',
    title: 'Product Design',
    clientSector: 'Specialty Insurance Carrier',
    summary:
      'Crafted an intuitive ServiceNow CSM workspace for claims adjusters and broker support teams handling complex policy endorsements.',
    outcome: '32% faster case handoff between underwriting and claims operations',
    architectureNotes: [
      'Configurable Workspace layout unifying policy history, SLA timers, and notes',
      'Contextual knowledge surfacing tied to claim category codes',
      'Usability validation sessions conducted directly with 35 senior adjusters',
    ],
  },
  {
    id: 'growth-strategies',
    category: 'Talent & Country Enablement',
    title: 'Growth Strategies',
    clientSector: 'SaaS Platform Scale-Up',
    summary:
      'Built a 28-person cross-border cloud and ServiceNow delivery pod spanning New Jersey, Toronto, and Hyderabad in under 8 weeks.',
    outcome: '4.2x faster engineering onboarding compared to traditional agency cycles',
    architectureNotes: [
      'Dedicated technical screening calibrated by APN principal architects',
      'Entity-free Country Enablement payroll and statutory benefits compliance',
      'Coordinated follow-the-sun incident and release coverage',
    ],
    image: '/src/assets/images/hero_talent_collaboration_1796224024011.jpg',
    imageAlt: 'Cross-border IT consulting team collaborating',
  },
  {
    id: 'platform-integration',
    category: 'Enterprise Systems Integration',
    title: 'Platform Integration',
    clientSector: 'Biopharma & Life Sciences',
    summary:
      'Connected ServiceNow GRC, Jira, Workday, and AWS Security Hub into an automated audit trail and change-approval pipeline.',
    outcome: '100% automated GxP & SOX change evidence collection',
    architectureNotes: [
      'Bi-directional REST & GraphQL integration orchestration via IntegrationHub',
      'Automated risk scoring on production deployment pull requests',
      'Immutable audit logs mapped directly to regulatory control objectives',
    ],
    image: '/src/assets/images/about_princeton_office_1796224023241.jpg',
    imageAlt: 'Modern corporate headquarters building in New Jersey',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'silver',
    name: 'Silver',
    cadence: 'Advisory & Core Support',
    price: '$4,500',
    summary:
      'Ideal for organizations stabilizing core ServiceNow ITSM workflows or augmenting specialized IT delivery capacity.',
    features: [
      'Dedicated ServiceNow Administrator (shared pod)',
      'Up to 40 monthly configuration & enhancement hours',
      'Bi-weekly backlog grooming & health check review',
      'Standard business-hours incident response SLA',
      'Quarterly upgrade readiness assessment',
    ],
  },
  {
    id: 'gold',
    name: 'Gold',
    cadence: 'Full-Stack Managed Delivery',
    price: '$9,800',
    summary:
      'Designed for multi-module enterprise programs combining ServiceNow implementation, automated QA governance, and ongoing optimization.',
    recommended: true,
    features: [
      'Certified ServiceNow Architect + Senior Developer pod',
      'Up to 100 monthly implementation & integration hours',
      'Automated Test Framework (ATF) regression suite included',
      '24/7 priority P1/P2 operational support coverage',
      'NowEdge accelerator templates & CMDB governance',
    ],
  },
  {
    id: 'platinum',
    name: 'Platinum',
    cadence: 'Enterprise Transformation Partner',
    price: '$18,500',
    summary:
      'Comprehensive strategic partnership for global multi-instance enterprises scaling ServiceNow, GCC teams, and cross-border talent.',
    features: [
      'Dedicated Principal Architect, QA Lead & Delivery Squad',
      '220+ monthly engineering, ITOM, CSM & GRC capacity',
      'Full ATF automation & release readiness engineering',
      '24/7/365 white-glove SLA with 15-minute P1 response',
      'Executive Steering Committee & APN Academy upskilling',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'APN Consulting transformed our fragmented IT service desk into a disciplined ServiceNow ITSM and ITOM operation. Their architects understood our regulatory constraints from day one and delivered ahead of our audit deadline.',
    author: 'Margaret Holloway',
    role: 'VP of Enterprise Infrastructure',
    company: 'Meridian Health Systems',
    outcome: 'Cut P1 resolution times by 41% and passed HIPAA IT controls with zero findings.',
  },
  {
    id: 'test-2',
    quote:
      'We had struggled for four months to fill senior ServiceNow HRSD and IntegrationHub roles through conventional agencies. APN delivered three thoroughly vetted specialists in ten business days—every one of them is still on our core team.',
    author: 'Rajesh Narayanan',
    role: 'Senior Director of Corporate Systems',
    company: 'Vanguard Logistics Group',
    outcome: 'Reduced time-to-productivity by 60% across a global ERP modernization.',
  },
  {
    id: 'test-3',
    quote:
      'Partnering with APN’s ServiceNow Managed Services & Optimization team took the anxiety out of semi-annual family upgrades. Their automated regression scripts caught edge-case integration breaks before a single business user was impacted.',
    author: 'Elena Kovacs',
    role: 'Head of Quality Engineering',
    company: 'Atlantic Mutual Insurance',
    outcome: 'Compressed upgrade testing cycles from 5 weeks to 6 days.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'ai-trends-recruitment',
    slug: 'ai-trends-in-recruitment-2026',
    sourceUrl: 'https://apnconsultinginc.com/ai-trends-in-recruitment-2026/',
    category: 'Talent & AI · Hiring Trends',
    date: 'September 30, 2026',
    readTime: '8 min read',
    title: 'AI Trends in Recruitment 2026: How AI Is Changing Hiring',
    excerpt:
      'From recruitment intelligence and skills-based hiring to agentic workflows and responsible governance—how AI and human judgment combine in 2026.',
    author: 'APN Consulting Editorial',
    authorRole: 'Enterprise IT Staffing & Talent Intelligence',
    image: 'https://apnconsultinginc.com/wp-content/uploads/2026/09/wmremove-transformed.png',
    imageAlt: 'AI Trends in Recruitment 2026: How AI Is Changing Hiring',
    introParagraphs: [
      'Recruitment is entering a different kind of AI era.',
      'A few years ago, conversations about AI in recruitment were mostly about resume screening, chatbots, and automating repetitive tasks. Today, AI is becoming part of a much larger talent acquisition process—from finding candidates and understanding skills to screening applications, engaging talent, supporting assessments, and helping recruiters manage large talent pools.',
      'LinkedIn’s 2026 research found that 93% of recruiters plan to increase their use of AI in 2026, while 59% said AI is already helping them identify candidates with skills they might not have found otherwise. In India, Deloitte’s 2026 campus workforce research found that 86% of surveyed organizations reported that AI or Agentic AI is transforming recruitment, with resume screening, AI-based assessments, candidate engagement, and predictive hiring among the reported use cases.',
      'But the real story is not that AI is replacing recruiters—it is that the role of the recruiter is changing. For companies competing for specialized technology talent, the important question is: Where can AI make recruitment faster and more intelligent without removing the human judgment that makes a good hire possible?',
    ],
    sections: [
      {
        heading: '1. AI Is Moving From Automation to Recruitment Intelligence',
        paragraphs: [
          'Traditional recruitment automation focused on reducing manual work. Modern AI tools move further by helping recruiters interpret skills, identify related experience, summarize candidate information, and surface potential matches across larger talent pools.',
          'This matters because technology candidates do not always describe their experience using the exact terminology found in a job description. A ServiceNow developer, for example, may have relevant experience across ITSM, ITOM, workflows, integrations, JavaScript, APIs, and platform development without using every keyword written in a requisition.',
          'An AI-enabled recruitment workflow helps identify relationships between those skills. That does not mean AI makes the final hiring decision—it means recruiters spend less time searching through information and more time evaluating whether a candidate can actually deliver.',
        ],
      },
      {
        heading: '2. Skills-Based Hiring Is Becoming More Important',
        paragraphs: [
          'One of the most important developments in AI-powered recruitment is the shift from job-title matching toward skills-based evaluation. Job titles can be misleading: two people with the same title may have very different capabilities, while someone without the exact title may possess highly relevant skills.',
          'AI helps recruiters analyze experience at a granular level by looking at skills, projects, technologies, certifications, responsibilities, and adjacent experience. For specialized technology hiring, that helps surface candidates with substantial adjacent platform experience and fast learning velocity who would otherwise be missed by rigid years-of-experience filters.',
        ],
      },
      {
        heading: '3. AI Is Helping Recruiters Find the “Hidden” Candidate',
        paragraphs: [
          'Recruiters are increasingly dealing with fewer obvious matches alongside larger application volumes. LinkedIn reported that two-thirds of recruiters surveyed said finding qualified talent had become harder over the previous year, while 59% said AI helped them discover candidates with skills they would not otherwise have found.',
          'Instead of asking “Which candidates match this job description?”, recruiters can increasingly ask “Which candidates have the capabilities needed to succeed in this role?”—expanding searches beyond exact titles, keywords, and traditional career paths.',
        ],
      },
      {
        heading: '4. AI-Powered Candidate Screening Is Becoming More Sophisticated',
        paragraphs: [
          'Deloitte India’s 2026 research reported that 72% of surveyed organizations use AI for resume screening, making it the most commonly reported AI recruitment use case. Rather than simply filtering candidates in or out, AI supports recruiters in structured ways:',
          'The human recruiter still remains essential: a resume shows what someone has done, but human evaluation determines how well they performed, how they collaborate, and how they fit the client environment.',
        ],
        bullets: [
          'Summarize candidate experience and project scope',
          'Identify relevant technical skills and domain depth',
          'Compare experience against role requirements and highlight potential skill gaps',
          'Organize large candidate pools and surface related or transferable experience',
          'Reduce repetitive manual review across high-volume requisitions',
        ],
      },
      {
        heading: '5. Agentic AI Could Change the Recruiter’s Workflow',
        paragraphs: [
          'One of the newer developments in 2026 is the movement toward agentic AI—systems designed to handle connected workflows with greater autonomy rather than responding only to isolated prompts. Platforms such as LinkedIn Hiring Assistant 2 are built to help identify candidates, surface context, and coordinate talent-pool workflows.',
          'Instead of manually toggling across sourcing, research, screening, and pipeline tools, AI agents can coordinate routine handoffs—giving recruiters more time for understanding people, business priorities, and making informed hiring decisions.',
        ],
      },
      {
        heading: '6. Candidate Experience Will Become an AI Differentiator',
        paragraphs: [
          'Candidates evaluate employers just as closely as employers evaluate candidates. AI helps organizations respond faster, provide consistent information, answer common questions, and keep candidates informed throughout hiring stages so qualified talent does not disengage.',
          'At the same time, over-automation risks making candidates feel unheard. The differentiator is deciding which workflow steps benefit from automated speed and where candidates need direct human engagement.',
        ],
      },
      {
        heading: '7. Responsible AI in Recruitment Will Matter More',
        paragraphs: [
          'Morgan McKinley’s 2026 talent acquisition research found that 51% of surveyed organizations said their AI policies were not keeping pace with adoption, while 37% identified losing the human touch as the biggest AI-related risk.',
          'Responsible implementation means maintaining clear guidelines over what information AI tools rely on, how recommendations are reviewed, and ensuring AI supports a hiring process rather than becoming the hiring process.',
        ],
      },
      {
        heading: '8. AI Is Changing What Recruiters Need to Be Good At',
        paragraphs: [
          'As AI absorbs repetitive administrative steps, the human side of recruiting becomes even more valuable. High-performing recruiters increasingly combine AI literacy with deeper advisory capabilities:',
        ],
        bullets: [
          'Structured candidate evaluation and skills assessment',
          'Stakeholder communication and workforce planning',
          'Talent-market intelligence and data interpretation',
          'Long-term relationship building with specialized practitioners',
        ],
      },
      {
        heading: 'What Employers Should Do Next: AI + Human Expertise',
        paragraphs: [
          'At APN Consulting, we see AI + human expertise as essential for specialized technology hiring across ServiceNow, cloud, data, AI/ML, cybersecurity, DevOps, and enterprise platforms. Organizations evaluating AI in recruitment should focus on five practical steps:',
          'The future of hiring is not AI versus people—it is AI helping people make better-informed hiring decisions. Talk to APN Consulting about building your specialized technology teams.',
        ],
        bullets: [
          '1. Identify repetitive recruitment tasks across screening, scheduling, and coordination',
          '2. Define required technical and business skills before searching by job title',
          '3. Use AI to expand—not unnecessarily narrow—the qualified talent pool',
          '4. Keep experienced humans involved in every critical candidate evaluation decision',
          '5. Measure concrete outcomes: time-to-fill, quality of hire, engagement, and retention',
        ],
      },
    ],
    status: 'published',
    updatedAt: '2026-11-28T14:20',
    analytics: {
      views: 1842,
      portalReads: 612,
      avgReadSeconds: 318,
      shares: 94,
      dailyViews: [195, 224, 248, 286, 271, 304, 314],
    },
  },
  {
    id: 'itsm-vs-itom',
    slug: 'servicenow-itom-vs-itsm-whats-right-for-your-business',
    sourceUrl: 'https://apnconsultinginc.com/servicenow-itom-vs-itsm-whats-right-for-your-business/',
    category: 'Platform Strategy',
    date: 'October 7, 2025',
    readTime: '4 min read',
    title: 'ServiceNow ITOM vs ITSM: What’s Right for Your Business?',
    excerpt:
      'Understanding the functional boundary between IT Service Management and IT Operations Management—and how pairing both accelerates digital transformation.',
    author: 'APN Consulting ServiceNow Practice',
    authorRole: 'ITSM & ITOM Advisory Team',
    image: 'https://apnconsultinginc.com/wp-content/uploads/2025/10/Untitled-design-33.png',
    imageAlt: 'ServiceNow ITOM vs ITSM comparison banner',
    introParagraphs: [
      'In today’s fast-paced digital world, businesses feel the need to operate more efficiently and reduce downtime while improving services. Platforms like ServiceNow can be critical to achieving these goals, but organizations will often have to evaluate whether to hold a footing in ITSM (IT Service Management) or ITOM (IT Operations Management).',
      'Understanding the salient point of difference in either is instrumental to the organization making the decision and speeding their digital transformation along.',
    ],
    sections: [
      {
        heading: 'Understanding ServiceNow ITSM',
        paragraphs: [
          'ITSM aims to deliver IT services in a more effective manner, enhancing end-user experience across the board. It empowers organizations to streamline their IT operational environment in a more structured manner for incident response and resolution workflows alongside demands from service requests.',
          'ITSM is best for organizations that want to create workflow efficiencies, alleviate labor-intensive processes, and ultimately create a more predictable, consistent, high-quality IT service delivery across the board.',
        ],
        bullets: [
          'Automate Incident Management: Resolve IT issues much faster for organizations to lessen disruption to business operations.',
          'Streamlined Service Request for Workflow and Resolution: Request and consolidate workflow by managing, resolving, and reporting.',
          'Enhanced Reporting and Analytics: Insights on service improvement to identify service quality and efficiency.',
        ],
      },
      {
        heading: 'ServiceNow ITOM Defined',
        paragraphs: [
          'While IT Service Management (ITSM) allows for delivery of IT Services, IT Operations Management (ITOM) allows you to deliver those services through management of the environment that is the IT service delivery infrastructure. ServiceNow ITOM allows organizations to proactively monitor, manage, and automate IT operations.',
          'For an organization on a journey of end-to-end digital transformation, ITOM is the enabling line of sight from service delivery to the infrastructure that enables service delivery by IT.',
        ],
        bullets: [
          'Visibility: Monitor the overall health and performance of your IT systems.',
          'Proactive Issue Resolution: Identify and remediate issues prior to impacting the business.',
          'Automation: Move IT people from routine work into strategic work.',
        ],
      },
      {
        heading: 'ITSM vs ITOM: Key Differences',
        paragraphs: [
          'To summarize, ITSM is about how IT services are delivered and ITOM is about whether the services work properly. Together, ITSM and ITOM form an entire solution for managing enterprise IT.',
        ],
      },
      {
        heading: 'Kickstart Your Digital Transformation Today',
        paragraphs: [
          'Choosing between ServiceNow ITSM & ITOM doesn’t have to be hard. With the right strategy and partner, you can drive efficiency, automate processes, and deliver high-quality service across both ITSM and ITOM.',
          'At APN Consulting, our extensive experience and knowledge of ServiceNow allows your team to effectively execute ITSM and ITOM strategies while aligning to your organization’s level of quality. Contact APN Consulting today to find out about the best ServiceNow solutions for your organization.',
        ],
      },
    ],
    status: 'published',
    updatedAt: '2026-11-25T10:15',
    analytics: {
      views: 1490,
      portalReads: 518,
      avgReadSeconds: 245,
      shares: 68,
      dailyViews: [162, 184, 198, 215, 228, 241, 262],
    },
  },
  {
    id: 'insurance-csm',
    slug: 'csm-readiness-workbook-aligning-insurance-operations-for-transformation',
    sourceUrl:
      'https://apnconsultinginc.com/csm-readiness-workbook-aligning-insurance-operations-for-transformation/',
    category: 'Insurance CSM',
    date: 'January 21, 2021',
    readTime: '4 min read',
    title: 'CSM Readiness Workbook: Aligning Insurance Operations for Transformation',
    excerpt:
      'A 5-step operational readiness framework for insurers preparing to deploy ServiceNow Customer Service Management across FNOL, claims, and policy servicing.',
    author: 'APN Insurance Solutions Practice',
    authorRole: 'ServiceNow CSM Advisory',
    image:
      'https://apnconsultinginc.com/wp-content/uploads/2021/01/Blog-Banner-for-Website-Content.png',
    imageAlt: 'CSM Readiness Workbook for Insurance Operations',
    introParagraphs: [
      'ServiceNow Customer Service Management (CSM) is intended to fundamentally change how insurers serve their policyholders, brokers, and agents to provide better service: faster resolutions, improved communication, and integrated experience across each interaction.',
      'Attaining those results does not happen without consideration and effort. Success starts with ensuring strong internal alignment among teams, processes, and objectives long before setting up the platform. Our practical Insurance CSM Implementation Workbook provides a step-by-step process to align your organization so you deploy ServiceNow CSM with clarity, intent, and a common vision for success.',
    ],
    sections: [
      {
        heading: 'What the Insurance CSM Workbook Does for You',
        paragraphs: [
          'Whether you are beginning to explore ServiceNow CSM or actively planning your deployment, investing initial time to align people and processes on technology helps avoid costly mistakes, shorten time-to-value, and improve policyholder, broker, and agent experiences on day one.',
        ],
        bullets: [
          '1) Map current customer service workflows through different channels: From phone to email to portals, chatbots, and in-branch, document the complete picture of how service is delivered today.',
          '2) Identify pain points related to FNOL, policy servicing, and claims: Pinpoint where delays, lag, handoff issues, or miscommunication occur so you can target efforts where they matter most.',
          '3) Align CX objectives with operational realities: Ensure customer experience aspirations—faster claims resolution, first contact resolution, and clear communication—match your current people, process, and tool capacity.',
          '4) Determine success measures beyond ticket volume: Define metrics that capture true business value including CSAT, NPS, claim cycle times, and operational efficiency.',
          '5) Clarify stakeholder responsibilities from IT, operations, claims, and customer experience: Articulate ownership across every step of the service journey to eliminate confusion and strengthen accountability.',
        ],
      },
      {
        heading: 'Want a Copy of the CSM Readiness Workbook?',
        paragraphs: [
          'Email contactus@apnconsultinginc.com to request your free copy of the Insurance CSM Implementation Workbook and schedule a consultation with our ServiceNow CSM team.',
        ],
      },
    ],
    status: 'published',
    updatedAt: '2026-11-20T09:30',
    analytics: {
      views: 985,
      portalReads: 342,
      avgReadSeconds: 212,
      shares: 41,
      dailyViews: [110, 128, 134, 145, 148, 156, 164],
    },
  },
  {
    id: 'healthcare-grc-hipaa',
    slug: 'what-healthcare-needs-from-grc-hipaa-compliance-in-real-time',
    sourceUrl:
      'https://apnconsultinginc.com/what-healthcare-needs-from-grc-hipaa-compliance-in-real-timetech-products-that-makes-its-easier-to-stay-at-home/',
    category: 'Healthcare GRC & HIPAA',
    date: 'January 21, 2021',
    readTime: '5 min read',
    title: 'What Healthcare Needs from GRC: HIPAA Compliance in Real Time',
    excerpt:
      'Moving healthcare organizations from episodic audit checklists to continuous HIPAA control tracking, automated attestations, and centralized audit readiness on ServiceNow GRC.',
    author: 'APN Healthcare Risk & Compliance Practice',
    authorRole: 'ServiceNow GRC Advisory',
    image:
      'https://apnconsultinginc.com/wp-content/uploads/2021/01/Blue-and-White-Modern-Healthcare-Facebook-Cover.png',
    imageAlt: 'Healthcare GRC and real-time HIPAA compliance on ServiceNow',
    introParagraphs: [
      'Today’s healthcare organizations must balance extremely complex risks and demands to protect patient data and maintain compliance. From evolving ransomware threats to intentional or unintentional data breaches that violate HIPAA or other regulations, compliance is no longer a yearly checklist—it is a continuous, organization-wide effort.',
      'Compliance, security, and IT leaders no longer ask “Are we compliant today?” Instead, they ask “How do we keep our compliance in a real-time environment as we grow and evolve?” ServiceNow Governance, Risk, and Compliance (GRC) helps healthcare organizations move from reactive compliance to proactive, real-time risk management.',
    ],
    sections: [
      {
        heading: '1. Active Tracking for HIPAA Controls',
        paragraphs: [
          'ServiceNow provides the ability to assess the effectiveness of HIPAA controls in real time, rather than solely relying on manual monitoring or episodic audits. This active compliance approach enables immediate identification of legitimate issues as they arise—giving organizations maximum opportunity for remediation before a fine or reputational damage occurs.',
          'Controls can also be mapped to complementary frameworks such as NIST or HITRUST, streamlining industry alignment and providing near-continual visibility into compliance posture.',
        ],
      },
      {
        heading: '2. Automating Attestations and Training',
        paragraphs: [
          'Ongoing training and active policy review for staff are core HIPAA requirements, yet manual attestation tracking across multi-department health systems is overwhelming. ServiceNow automates the entire attestation workflow—pushing policy acknowledgements to employees, tracking completions, and triggering reminders for retraining.',
          'This ensures clinical teams and IT resources remain aligned with organizational HIPAA policies and clearly aware of their responsibilities to safeguard patient information.',
        ],
      },
      {
        heading: '3. Centralized Compliance Documentation',
        paragraphs: [
          'No more scrambling before an audit to gather evidence. ServiceNow establishes a single, secure repository for all compliance artifacts—including risk assessments, audit trails, control test results, and remediation actions—improving audit readiness and cross-functional collaboration.',
        ],
      },
      {
        heading: '4. Role-Based Dashboards for Clarity and Accountability',
        paragraphs: [
          'Different stakeholders require tailored insights. ServiceNow role-based dashboards give compliance officers live control-effectiveness metrics, help IT teams prioritize incidents and remediations, and provide executive leadership with unified risk posture trends in one view.',
        ],
      },
      {
        heading: '5. Intelligent Workflow Automation',
        paragraphs: [
          'When a risk or control gap is identified, response speed is critical. ServiceNow automatically routes risk issues to appropriate owning teams, tracks unresolved escalations and remediation SLAs, and maintains a complete audit trail of every status update.',
        ],
      },
      {
        heading: 'Fostering a Culture of Compliance and Risk Awareness',
        paragraphs: [
          'ServiceNow GRC embeds privacy, security, and accountability directly into daily operational workflows—relieving manual burden on personnel and moving organizations into continuous resilience. Looking to strengthen HIPAA compliance with GRC? Email contactus@apnconsultinginc.com to speak with our Healthcare GRC team.',
        ],
        bullets: [
          'Fewer surprises during regulatory or external audits',
          'Greater transparency across enterprise clinical and IT environments',
          'Stronger collaboration across compliance, IT, and security functions',
          'A safer, more resilient care environment for patients',
        ],
      },
    ],
    status: 'published',
    updatedAt: '2026-11-18T16:45',
    analytics: {
      views: 1215,
      portalReads: 430,
      avgReadSeconds: 274,
      shares: 57,
      dailyViews: [142, 150, 168, 174, 185, 192, 204],
    },
  },
  {
    id: 'servicenow-itom',
    slug: 'servicenow-itom-rollout-planner-key-milestones',
    sourceUrl: 'https://apnconsultinginc.com/necessity-may-give-us-your-best-virtual-court-system/',
    category: 'ServiceNow ITOM',
    date: 'January 21, 2021',
    readTime: '4 min read',
    title: 'ServiceNow ITOM Rollout Planner: Key Milestones & Stakeholder Inputs',
    excerpt:
      'A sequential 5-phase blueprint—from Planning & Alignment through Continuous Optimization—for deploying ServiceNow ITOM with measurable uptime and MTTR gains.',
    author: 'APN ServiceNow ITOM Practice',
    authorRole: 'Infrastructure & Operations Architecture',
    image:
      'https://apnconsultinginc.com/wp-content/uploads/2021/01/Your-5-Phase-Roadmap-to-a-Successful-ITOM-Rollout-on-ServiceNow.png',
    imageAlt: 'Your 5-Phase Roadmap to a Successful ITOM Rollout on ServiceNow',
    introParagraphs: [
      'A solid ITOM approach on ServiceNow does not happen by simply enabling modules. It requires an intentional phased approach where technology is aligned with business objectives.',
      'This roadmap highlights the five key sequential phases to successfully implementing an ITOM strategy—from initial planning to continuous improvement—so you deploy the right capabilities while building the operational maturity required for lower downtime, stronger SLA compliance, and real-time infrastructure visibility.',
    ],
    sections: [
      {
        heading: 'PHASE 1: Planning & Alignment',
        paragraphs: [
          'Align executive sponsorship, scope, and cross-team ownership before touching technical configuration.',
        ],
        bullets: [
          'Establish scope across Event Management, Discovery, CMDB, and Cloud Management',
          'Define business drivers such as reducing outages and improving SLA compliance',
          'Designate an executive sponsor and dedicated ITOM product owner',
          'Obtain stakeholder alignment across IT, security, operations, and compliance',
        ],
      },
      {
        heading: 'PHASE 2: Architecture & Design',
        paragraphs: [
          'Validate underlying telemetry and design your target CMDB and event-correlation architecture.',
        ],
        bullets: [
          'Evaluate environment stability across networks, monitoring tools, and existing integrations',
          'Finalize design artifacts to support the CMDB, Service Mapping, and event correlation',
          'Agree on measurable success KPIs including MTTR, uptime, and reduced alert volumes',
        ],
      },
      {
        heading: 'PHASE 3: Implementation',
        paragraphs: [
          'Execute iterative configuration in non-production with continuous validation from operations teams.',
        ],
        bullets: [
          'Stand up non-production environments and MID Server topology',
          'Configure ITOM modules and third-party monitoring integrations',
          'Conduct iterative testing cycles with direct stakeholder feedback',
          'Document as-built architecture and configuration governance decisions',
        ],
      },
      {
        heading: 'PHASE 4: Go-Live & Hypercare',
        paragraphs: [
          'Transition smoothly into production operations with structured enablement and threshold tuning.',
        ],
        bullets: [
          'Execute production cutover plan with documented fallback contingencies',
          'Empower IT support teams with knowledge articles and role-specific training',
          'Monitor operational KPIs and fine-tune alert thresholds and escalation rules',
          'Run structured end-user feedback loops and rapid defect resolution',
        ],
      },
      {
        heading: 'PHASE 5: Continuous Optimization',
        paragraphs: [
          'Compound ITOM value over time by automating manual toil and connecting operations to ITSM.',
        ],
        bullets: [
          'Conduct monthly operational performance and CMDB health reviews',
          'Automate low-value remediation tasks and continuously tune alert noise logic',
          'Integrate ITOM deeply with ITSM and adjacent digital operations platforms',
          'Provide business stakeholders with ongoing visibility into reliability metrics',
        ],
      },
      {
        heading: 'Need an Experienced ITOM Rollout Partner?',
        paragraphs: [
          'Email contactus@apnconsultinginc.com to connect with a ServiceNow-certified APN Consulting team that can help you plan, implement, and optimize your ITOM journey with confidence.',
        ],
      },
    ],
    status: 'published',
    updatedAt: '2026-11-12T11:10',
    analytics: {
      views: 1124,
      portalReads: 396,
      avgReadSeconds: 230,
      shares: 49,
      dailyViews: [130, 144, 152, 160, 172, 179, 187],
    },
  },
  {
    id: 'servicenow-ai-pilot',
    slug: 'servicenow-ai-implementation-from-pilot-to-production',
    category: 'ServiceNow AI & NowEdge',
    date: 'December 16, 2026',
    readTime: '6 min read',
    title: 'ServiceNow AI Implementation: From Pilot to Production Governance',
    excerpt:
      'A practical governance checklist for moving Now Assist and Virtual Agent pilots into audited, measurable enterprise production workflows.',
    author: 'Vikram Deshmukh',
    authorRole: 'Principal ServiceNow Architect',
    image: '/src/assets/images/hero_servicenow_enterprise_1796224021306.jpg',
    imageAlt: 'Enterprise ServiceNow AI architecture review',
    introParagraphs: [
      'Many enterprise teams launch promising ServiceNow Now Assist pilots in non-production instances, only to stall before enterprise-wide rollout due to data hygiene, prompt governance, and CMDB ownership gaps.',
      'In this scheduled briefing, we outline the readiness gates APN Consulting uses to move ServiceNow AI workloads cleanly from sandbox proof-of-value into production.',
    ],
    sections: [
      {
        heading: '1. Clean Knowledge & CMDB Grounding First',
        paragraphs: [
          'Generative summarization and Virtual Agent deflection only perform as well as the underlying knowledge articles and service catalog definitions.',
        ],
        bullets: [
          'Retire stale or conflicting KB articles prior to Now Assist indexing',
          'Align assignment groups and CI ownership rules in CSDM 4.0',
          'Establish human-in-the-loop review metrics during the first 30 days',
        ],
      },
    ],
    status: 'scheduled',
    scheduledFor: '2026-12-16T09:00',
    updatedAt: '2026-12-01T17:05',
    analytics: {
      views: 0,
      portalReads: 0,
      avgReadSeconds: 0,
      shares: 0,
      dailyViews: [0, 0, 0, 0, 0, 0, 0],
    },
  },
  {
    id: 'testing-coe-atf-draft',
    slug: 'automated-testing-coe-playbook-for-servicenow-upgrades',
    category: 'Testing CoE',
    date: 'Draft',
    readTime: '5 min read',
    title: 'Inside APN Testing CoE: Cutting Family Upgrade Cycles by 75%',
    excerpt:
      'Editorial draft detailing modular Automated Test Framework (ATF) patterns for zero-surprise semi-annual ServiceNow releases.',
    author: 'Elena Kovacs',
    authorRole: 'Testing CoE Practice Lead',
    image: '/src/assets/images/project_cloud_engineering_1796224023596.jpg',
    imageAlt: 'Automated ServiceNow Testing CoE pipeline',
    introParagraphs: [
      'Semi-annual ServiceNow family upgrades shouldn’t stall sprint delivery for five weeks while teams manually re-test core ITSM and HRSD flows.',
    ],
    sections: [
      {
        heading: 'Modular ATF Regression Suites',
        paragraphs: [
          'Drafting step-by-step reusable test templates covering incident creation, catalog approvals, and IntegrationHub webhooks.',
        ],
      },
    ],
    status: 'draft',
    updatedAt: '2026-12-02T08:40',
    analytics: {
      views: 0,
      portalReads: 0,
      avgReadSeconds: 0,
      shares: 0,
      dailyViews: [0, 0, 0, 0, 0, 0, 0],
    },
  },
];

export interface ServiceNowSectionContent {
  title: string;
  subtitle: string;
  headline: string;
  summary: string;
  ctaLabel: string;
  pillars: { title: string; detail: string }[];
  modules?: { title: string; summary: string; capabilities: string[] }[];
  additionalCoverage?: string;
  industries?: { name: string; focus: string; paths: string }[];
  journeyStages?: { stage: string; activity: string; output: string }[];
  talentRoles?: { category: string; roles: string }[];
  engagementWays?: string[];
  academyNote?: string;
  supportOptions?: { title: string; detail: string }[];
  riskHighlights?: {
    title: string;
    subtitle: string;
    items: string[];
  }[];
  whyChooseItems?: string[];
}

const SHARED_JOURNEY_STAGES = [
  {
    stage: 'Discover',
    activity: 'Stakeholder interviews, current-state review, requirements.',
    output: 'Prioritized problem statement.',
  },
  {
    stage: 'Design',
    activity: 'Process, data, integration and solution design.',
    output: 'Approved solution blueprint.',
  },
  {
    stage: 'Configure',
    activity: 'Build, configure, integrate and iterate.',
    output: 'Working solution increments.',
  },
  {
    stage: 'Validate',
    activity: 'Testing, user acceptance and issue resolution.',
    output: 'Validated release candidate.',
  },
  {
    stage: 'Launch',
    activity: 'Deployment, training and transition.',
    output: 'Production release and handover.',
  },
  {
    stage: 'Optimize',
    activity: 'Measure adoption, resolve gaps, plan.',
    output: 'Enhancement backlog, roadmap.',
  },
];

const SHARED_THREE_WAYS = [
  {
    title: 'Consulting & Implementation',
    detail:
      'Translate operational priorities into practical ServiceNow solutions. We help assess current-state processes, design workflows, configure modules, integrate systems and support deployment.',
  },
  {
    title: 'Specialized ServiceNow Talent',
    detail:
      'Find the architects, administrators, developers, analysts and implementation specialists your initiative needs. Choose contract staffing, project-aligned talent or longer-term workforce support.',
  },
  {
    title: 'Managed Services & Optimization',
    detail:
      'Keep the platform useful and efficient after go-live. APN supports administration, enhancements, upgrades, incident resolution and continuous improvements as your business needs evolve.',
  },
];

const SHARED_RISK_HIGHLIGHTS = [
  {
    title: 'Integrated Risk Management (IRM)',
    subtitle:
      'Strengthen enterprise risk management with structured processes for identifying, assessing, monitoring, and managing organizational risks.',
    items: [
      'Enterprise Risk Management',
      'Policy and Compliance Management',
      'Risk Assessment and Monitoring',
      'Audit and Control Management',
      'Risk Reporting and Visibility',
    ],
  },
  {
    title: 'Third-Party Risk Management (TPRM)',
    subtitle:
      'Improve oversight of vendors, suppliers, and external business relationships with more structured third-party risk management processes.',
    items: [
      'Vendor Risk Assessments',
      'Third-Party Onboarding',
      'Risk Identification and Evaluation',
      'Continuous Risk Monitoring',
      'Assessment and Reporting Workflows',
    ],
  },
];

const SHARED_WHY_CHOOSE = [
  '20+ Years of Technology Consulting Experience',
  'ServiceNow Consulting & Implementation Capabilities',
  'Specialized ServiceNow Talent',
  'US–India Delivery Capabilities',
  'Flexible Engagement Models',
  'Consulting, Implementation & Staffing Support',
];

export const SERVICENOW_SUBSECTIONS: Record<ServiceNowSubSection, ServiceNowSectionContent> = {
  'servicenow-solutions': {
    title: 'ServiceNow Solutions',
    subtitle: 'From Business Need to Working Solution.',
    headline: 'ServiceNow Solutions That Align Workflows With Real Operations',
    summary:
      'Effective ServiceNow programs begin with a clear understanding of the process, stakeholders and measurable objective. APN combines discovery, solution design, engineering and validation to help teams implement workflows that fit the way their organizations operate.',
    ctaLabel: 'Discuss Your ServiceNow Priorities',
    pillars: SHARED_THREE_WAYS,
    journeyStages: SHARED_JOURNEY_STAGES,
    riskHighlights: SHARED_RISK_HIGHLIGHTS,
    whyChooseItems: SHARED_WHY_CHOOSE,
  },
  'solutions-expertise': {
    title: 'Solutions & Expertise',
    subtitle: 'Solve the Workflow Problems That Matter Most.',
    headline: 'Core ServiceNow Solution Conversations & Industry Focus',
    summary:
      'Disconnected systems, fragmented service experiences and manual controls create friction. APN helps organizations apply ServiceNow capabilities to improve visibility, coordination and execution across the enterprise.',
    ctaLabel: 'Discuss Solution Scope',
    pillars: SHARED_THREE_WAYS,
    modules: [
      {
        title: 'IT Operations Management (ITOM)',
        summary: 'Understand what you operate, how components relate and where service disruption can occur.',
        capabilities: [
          'CMDB quality and governance',
          'Discovery and infrastructure visibility',
          'Service Mapping',
          'Event Management and alert correlation',
        ],
      },
      {
        title: 'Customer Service Management (CSM)',
        summary: 'Connect customer requests, cases, knowledge and service operations across channels.',
        capabilities: [
          'Case management and routing',
          'Knowledge and self-service',
          'Customer journey workflows',
          'Field Service integration where applicable',
        ],
      },
      {
        title: 'Integrated Risk Management (IRM / GRC)',
        summary: 'Make risk, compliance and audit activity easier to coordinate and evidence.',
        capabilities: [
          'Policy and Compliance Management',
          'Risk and Issue Management',
          'Third-Party Risk Management',
          'Audit Management and controls',
        ],
      },
      {
        title: 'Human Resources Service Delivery (HRSD)',
        summary: 'Give employees a more consistent experience while reducing manual HR handoffs.',
        capabilities: [
          'HR case and knowledge management',
          'Onboarding and employee lifecycle events',
          'Employee Center and self-service',
          'HR and HCM integrations',
        ],
      },
    ],
    additionalCoverage:
      'Depending on the engagement and confirmed team capability, APN can also support talent or solution requirements involving ITSM, ITAM, SecOps, FSM, App Engine, Integration Hub, Strategic Portfolio Management, Now Assist and Moveworks. Scope and delivery ownership should be established during discovery.',
    industries: [
      {
        name: 'Banking & Financial Services',
        focus:
          'Policy and control workflows, risk and audit coordination, third-party due diligence, customer service processes.',
        paths: 'Relevant solution paths: Explore IRM / GRC and CSM',
      },
      {
        name: 'Insurance',
        focus:
          'Risk visibility, compliance evidence, service request routing and operational coordination.',
        paths: 'Relevant solution paths: Explore IRM / GRC and CSM',
      },
      {
        name: 'Healthcare',
        focus:
          'HR onboarding, employee case management, compliance workflows and customer/patient inquiry operations where appropriate.',
        paths: 'Relevant solution paths: Explore HRSD, IRM and CSM',
      },
    ],
  },
  'consulting-implementation': {
    title: 'Consulting & Implementation',
    subtitle: 'From Business Need to Working Solution.',
    headline: 'Structured Discovery, Architecture, Configuration & Release Readiness',
    summary:
      'Effective ServiceNow programs begin with a clear understanding of the process, stakeholders and measurable objective. APN combines discovery, solution design, engineering and validation to help teams implement workflows that fit the way their organizations operate.',
    ctaLabel: 'Plan an Implementation Discussion',
    pillars: [
      {
        title: 'Current-State Assessments & Process Mapping',
        detail:
          'Stakeholder discovery, workflow gap identification, and prioritized requirements alignment before configuration begins.',
      },
      {
        title: 'Solution Architecture, Configuration & Integrations',
        detail:
          'Module implementations, platform enhancements, and U.S.-based client engagement aligned with India-based engineering and support resources.',
      },
      {
        title: 'Industry Context, Not Generic Configuration',
        detail:
          'In regulated environments, implementation decisions must reflect control ownership, auditability, security and operational realities across financial services, insurance, and healthcare.',
      },
    ],
    journeyStages: SHARED_JOURNEY_STAGES,
    engagementWays: [
      'Current-state assessments, stakeholder discovery and process mapping.',
      'Solution architecture, configuration, integrations and workflow development.',
      'Module implementations and platform enhancements.',
      'Testing, user acceptance, release readiness and knowledge transfer.',
      'Project-based, time-and-materials and blended delivery structures as appropriate.',
    ],
    riskHighlights: SHARED_RISK_HIGHLIGHTS,
    whyChooseItems: SHARED_WHY_CHOOSE,
  },
  'talent-academy': {
    title: 'ServiceNow Talent & Academy',
    subtitle: 'ServiceNow Talent That Understands the Work, Not Just the Platform.',
    headline: 'Specialized ServiceNow Professionals Matched to Role, Module & Stage',
    summary:
      'The right specialist can make the difference between a stalled backlog and a productive release. APN helps organizations find ServiceNow professionals matched to the role, module, delivery environment and project stage.',
    ctaLabel: 'Request ServiceNow Talent',
    pillars: SHARED_THREE_WAYS,
    talentRoles: [
      {
        category: 'Architecture & Leadership',
        roles: 'Solution Architects; Technical Leads; Implementation Specialists',
      },
      {
        category: 'Build & Operations',
        roles: 'ServiceNow Developers; Platform Administrators; Integration Specialists',
      },
      {
        category: 'Business & Quality',
        roles: 'Business Analysts; QA / Test Specialists; Project / Delivery Leads',
      },
    ],
    engagementWays: [
      'Contract staffing for defined project and operational needs.',
      'Contract-to-hire where the client wants to evaluate fit before conversion.',
      'Direct-hire recruiting for permanent capability building.',
      'Project-aligned teams, subject to mutually agreed scope and delivery ownership.',
    ],
    academyNote:
      'ServiceNow skills evolve as the platform expands. APN’s Academy and knowledge-sharing practices support continuous development through structured learning, mentoring and practical exposure. Share the module, required certifications, experience level, work location, engagement type and expected outcomes so APN can align the search and screening process to your actual needs.',
    journeyStages: SHARED_JOURNEY_STAGES,
    whyChooseItems: SHARED_WHY_CHOOSE,
  },
  'managed-services-optimization': {
    title: 'Managed Services & Optimization',
    subtitle: 'Your ServiceNow Platform Doesn’t Stand Still. Neither Should Its Support.',
    headline: 'Operate, Maintain & Improve ServiceNow After Go-Live',
    summary:
      'Going live is only the beginning. Releases, new requirements, integrations and changing user expectations demand ongoing attention. APN helps organizations operate, maintain and improve ServiceNow after implementation.',
    ctaLabel: 'Explore Platform Support',
    pillars: SHARED_THREE_WAYS,
    supportOptions: [
      {
        title: 'Admin-as-a-Service',
        detail:
          'Day-to-day platform administration, user and configuration support, routine requests and operational upkeep.',
      },
      {
        title: 'Enhancements & Backlog Delivery',
        detail:
          'Prioritize and deliver improvements that remove friction or extend workflow value.',
      },
      {
        title: 'Upgrades & Release Readiness',
        detail:
          'Plan updates, assess impact, test changes and coordinate release adoption.',
      },
      {
        title: 'Integrations & Platform Health',
        detail:
          'Support integrations, issue triage, configuration quality and operational visibility.',
      },
      {
        title: 'Roadmap & Optimization',
        detail:
          'Review adoption, pain points and future opportunities to keep the platform aligned with business priorities.',
      },
    ],
    engagementWays: [
      'Support may be structured around an agreed scope, allocated capacity, a backlog or a defined managed-service arrangement.',
      'Service levels, hours of coverage, responsibilities and escalation routes are agreed during scoping.',
    ],
    journeyStages: SHARED_JOURNEY_STAGES,
    whyChooseItems: SHARED_WHY_CHOOSE,
  },
};

export const STAFFING_PAGE_DATA = {
  kicker: 'Staffing Services',
  heroTitle: 'The Right Talent. Less Hiring Friction. Greater Business Momentum.',
  heroDescription:
    "When business priorities depend on talent, every hiring decision matters. APN Consulting helps organizations find, evaluate, deploy and retain the professionals they need, combining specialized recruiting expertise, flexible workforce models and more than two decades of enterprise staffing experience.",
  heroSubnote:
    "Whether you're filling a critical technology position, expanding a project team, or building a scalable workforce across geographies, we bring the recruiting expertise, operational discipline, and responsiveness to help you move forward with confidence.",
  ctaLabel: 'Discuss Your Hiring Needs',
  challenges: [
    {
      title: 'Hard-to-Find Skills',
      challenge:
        'Specialized technology and domain expertise can be difficult to source through conventional recruiting channels.',
      approach:
        'Focused recruiting expertise, established talent networks, and targeted sourcing strategies help identify professionals with the skills and experience your environment demands.',
    },
    {
      title: 'Hiring Delays That Impact Delivery',
      challenge:
        'Every unfilled critical position can affect project schedules, team productivity, and business commitments.',
      approach:
        'Dedicated recruiting resources, clear requirement alignment, and responsive candidate management help keep hiring processes moving.',
    },
    {
      title: 'Too Many Resumes. Too Few Qualified Candidates.',
      challenge:
        'Reviewing large volumes of poorly matched profiles wastes valuable time for hiring managers and talent acquisition teams.',
      approach:
        'We emphasize candidate relevance, qualification, and alignment over submission volume, helping clients spend more time evaluating credible candidates and less time filtering unsuitable ones.',
    },
    {
      title: 'Changing Workforce Demands',
      challenge:
        'Business priorities evolve. Projects expand, contract, or require new capabilities, often faster than permanent workforce plans can accommodate.',
      approach:
        'Flexible staffing models enable organizations to access talent without committing to a single employment structure.',
    },
    {
      title: 'The Complexity of Managing Contingent Talent',
      challenge:
        'Onboarding, workforce administration, supplier coordination, and ongoing contractor support can create operational overhead.',
      approach:
        'APN combines recruiting delivery with established staffing operations and ongoing engagement support, helping clients manage contingent workforce requirements more effectively.',
    },
  ],
  models: [
    {
      title: 'Contract Staffing',
      tagline: 'Access the Skills You Need. When You Need Them.',
      summary:
        'Build capacity, address specialized skill gaps, or support time-sensitive initiatives without expanding your permanent workforce. Our contract staffing solutions help organizations bring in qualified professionals for project-based, short-term, and long-term assignments.',
      benefits: [
        'Respond quickly to changing workload and project requirements.',
        'Access specialized skills without long-term employment commitments.',
        'Maintain workforce flexibility and greater cost predictability.',
        'Supplement internal teams without disrupting existing operations.',
        'Scale resources as business needs evolve.',
      ],
      bestSuitedFor:
        'Technology implementations, application development, cloud initiatives, data programs, business transformation, seasonal demand, and enterprise project staffing.',
    },
    {
      title: 'Contract-to-Hire',
      tagline: 'Make Better Long-Term Hiring Decisions Through Real-World Experience.',
      summary:
        "A resume and interview can reveal a great deal about a candidate, but actual performance in your environment provides a deeper understanding of technical capability, collaboration, adaptability, and organizational fit. APN's contract-to-hire model allows organizations to evaluate professionals in the workplace before extending permanent employment offers.",
      benefits: [
        'Evaluate skills and performance in real business conditions.',
        'Reduce uncertainty in permanent hiring decisions.',
        'Assess cultural and team compatibility over time.',
        'Maintain flexibility while long-term staffing requirements become clearer.',
        'Create a practical pathway from contingent to permanent employment.',
      ],
      bestSuitedFor:
        'Emerging teams, specialized roles, evolving business functions, and organizations seeking greater confidence before making permanent hiring commitments.',
    },
    {
      title: 'Direct Hire',
      tagline: 'Find the Professionals Who Will Shape Your Future.',
      summary:
        'Some positions require more than technical competence. They demand the right combination of expertise, judgment, leadership potential, and alignment with long-term business objectives. Our direct-hire recruiting services help organizations identify and attract professionals who can make a lasting contribution.',
      benefits: [
        'Access targeted candidate networks beyond traditional job postings.',
        'Reduce the burden on internal talent acquisition teams.',
        'Evaluate candidates against both immediate requirements and long-term expectations.',
        'Support confidential or specialized hiring needs.',
        'Build teams with the capabilities to support sustained growth.',
      ],
      bestSuitedFor:
        'Critical technology roles, specialized individual contributors, business professionals, team leads, and management positions.',
    },
  ],
  disciplines: [
    {
      title: 'ServiceNow',
      subtitle: 'Specialized Talent Across the ServiceNow Ecosystem',
      description:
        'From platform administration and development to architecture, implementation, integration, and module-specific expertise, APN helps organizations build and support ServiceNow capabilities. Experience spans ITSM, ITOM, CMDB, Discovery, Service Mapping, IRM/GRC, TPRM, HRSD, CSM, SecOps, and ITAM.',
      linkToServiceNow: true,
    },
    {
      title: 'Cloud & Infrastructure',
      subtitle: 'Build, Modernize, and Support Your Technology Foundation',
      description:
        'Access professionals across cloud architecture, engineering, migration, DevOps, infrastructure operations, cybersecurity, and enterprise platform support across AWS, Microsoft Azure, and Google Cloud.',
    },
    {
      title: 'Data, Analytics & AI',
      subtitle: 'Turn Data Investments Into Business Capabilities',
      description:
        'Find the talent required to design data platforms, engineer pipelines, modernize analytics environments, and support AI-driven initiatives across data engineering, architecture, BI, data science, and ML.',
    },
    {
      title: 'Application Development & Full Stack Engineering',
      subtitle: 'Build the Applications That Power Your Business',
      description:
        'Source developers, architects, engineers, and technical leads across Java, .NET, Python, JavaScript, React, Angular, APIs, microservices, and modern digital platforms.',
    },
    {
      title: 'Testing & Quality Engineering',
      subtitle: 'Improve Software Quality Without Slowing Innovation',
      description:
        'Support application reliability, release readiness, and continuous improvement with professionals skilled in functional testing, automation, performance testing, API testing, and quality engineering.',
    },
    {
      title: 'Enterprise Applications & Business Technology',
      subtitle: 'Connect Technology Expertise With Business Operations',
      description:
        'Support hiring requirements across enterprise systems, business analysis, project management, product management, ERP, CRM, and technology-enabled business functions.',
    },
    {
      title: 'Business & Professional Staffing',
      subtitle: 'The Right People Beyond Technology',
      description:
        'Extend recruiting capabilities to non-IT professional and operational roles, helping clients address workforce requirements across business functions and industry environments.',
    },
  ],
  differentiators: [
    {
      title: 'Precision Over Resume Volume',
      subtitle: 'Better Candidate Alignment Starts With Better Requirement Understanding.',
      body: 'We emphasize requirement clarity, focused sourcing, candidate evaluation, and relevant submissions—so your team spends more time in productive interviews and less time filtering unsuitable resumes.',
    },
    {
      title: 'Specialized Recruiting Backed by Scale',
      subtitle: 'Focused Expertise. The Capacity to Deliver.',
      body: 'Our combination of domain-focused recruiting and broader sourcing capacity supports both highly specialized single hires and changing enterprise hiring volumes.',
    },
    {
      title: 'Experience Within Enterprise Staffing Ecosystems',
      subtitle: 'We Understand That Enterprise Staffing Is More Than Recruiting.',
      body: 'Practical familiarity with MSP partners, vendor management systems (VMS), compliance requirements, reporting processes, and structured procurement service expectations.',
    },
    {
      title: 'Global Recruiting Reach With Local Market Understanding',
      subtitle: 'Talent Needs Cross Borders. Our Capabilities Do Too.',
      body: 'With operations across the United States, Canada, and India, APN addresses domestic project teams, Canadian expansion, and India technology capabilities seamlessly.',
    },
    {
      title: 'Flexible Engagement Models That Work for Your Business',
      subtitle: "Your Workforce Strategy Shouldn't Be Dictated by Your Staffing Supplier.",
      body: 'Whether requirements call for contract professionals, contract-to-hire flexibility, permanent placements, or phased team expansion, APN aligns the model with your priorities.',
    },
    {
      title: 'Accountability That Continues Beyond Placement',
      subtitle: 'A Successful Placement Is the Beginning of the Relationship, Not the End.',
      body: 'We emphasize communication, onboarding coordination, contractor engagement, and timely issue resolution throughout the entire assignment lifecycle.',
    },
  ],
  experienceGlance: [
    'Established in 2002: More than two decades in staffing and technology services.',
    'Enterprise staffing experience: Supporting complex hiring requirements and structured contingent workforce environments.',
    'Specialized technology recruiting: Experience across ServiceNow, Cloud, Data, Application Development, AI/ML, and other disciplines.',
    'U.S., Canada & India: Recruiting and workforce delivery capabilities across three major talent markets.',
    'NMSDC-Certified Minority Business Enterprise: A qualified diverse supplier supporting enterprise supplier-diversity objectives.',
  ],
  outcomes: [
    'More relevant candidates and more efficient hiring conversations.',
    'Access to specialized talent for business-critical requirements.',
    'Greater flexibility in workforce planning and deployment.',
    'Reduced administrative friction through experienced staffing operations.',
    'Long-term supplier relationships built on responsiveness, trust, and accountability.',
  ],
  stakeholders: [
    {
      audience: 'For Technology & Business Leaders',
      detail:
        'Access specialized professionals who can contribute to critical initiatives, strengthen existing teams, and support changing delivery requirements.',
    },
    {
      audience: 'For Talent Acquisition Teams',
      detail:
        'Extend your recruiting reach, access specialized sourcing expertise, and reduce the effort involved in identifying and evaluating suitable candidates.',
    },
    {
      audience: 'For Procurement & MSP Organizations',
      detail:
        'Work with a supplier familiar with structured enterprise staffing programs, operational requirements, and reliable communication and process discipline.',
    },
    {
      audience: 'For HR & Workforce Leaders',
      detail:
        'Balance hiring flexibility, candidate quality, and long-term workforce planning through engagement models aligned with organizational priorities.',
    },
    {
      audience: 'For Organizations Expanding Across Geographies',
      detail:
        'Access recruiting support and flexible workforce models to help establish, scale, and strengthen teams across the United States, Canada, and India.',
    },
  ],
};

export const GCC_PAGE_DATA = {
  kicker: 'Global Capability Center (GCC)',
  heroTitle: 'Build Your India Capability With the Talent Model That Works for You.',
  heroHighlight: 'Your GCC. Your People. Your Control.',
  heroDescription:
    'Establishing or scaling a Global Capability Center in India requires balancing speed, talent quality, workforce stability, and operational control. APN Consulting offers flexible, talent-led GCC build-out solutions that allow you to establish and grow your own India workforce while retaining full operational ownership.',
  ctaLabel: 'Discuss Your GCC Strategy',
  ownershipBenefits: [
    {
      title: 'Greater Control',
      detail: 'Build teams around your own operating model and business priorities.',
    },
    {
      title: 'Workforce Flexibility',
      detail: 'Choose between contract-to-permanent and direct-hire pathways.',
    },
    {
      title: 'Reduced Dependency',
      detail:
        'Avoid unnecessary reliance on a provider-operated delivery structure when your business can manage operations directly.',
    },
    {
      title: 'Scalable Recruiting',
      detail:
        'Expand from an initial group of critical hires into broader technology and business functions.',
    },
    {
      title: 'Long-Term Talent Ownership',
      detail: 'Develop a workforce that becomes an integral part of your organization.',
    },
  ],
  velocityModel: {
    badge: 'Build Fast. Prove Fit. Convert With Confidence.',
    title: 'The Velocity Model',
    description:
      "For organizations that need to establish or expand their India capability quickly, APN's Velocity Model provides a practical pathway to building a permanent workforce without waiting for every long-term hiring decision to be finalized. We deploy qualified professionals on a contract basis while you evaluate fit, then transition selected professionals into permanent roles under an agreed conversion framework.",
    steps: [
      {
        step: '01 · Identify',
        detail: 'Define priority roles, skills, deployment requirements, and workforce objectives.',
      },
      {
        step: '02 · Deploy',
        detail: 'Recruit and onboard contract professionals to support immediate business needs.',
      },
      {
        step: '03 · Validate',
        detail: 'Evaluate performance, collaboration, and suitability within your actual operating environment.',
      },
      {
        step: '04 · Convert',
        detail: 'Transition selected professionals into permanent roles as your workforce strategy matures.',
      },
    ],
    advantage:
      'Accelerate workforce formation, maintain flexibility, and make permanent hiring decisions informed by demonstrated performance.',
    idealFor:
      'Organizations establishing new GCC teams, expanding existing India operations, or building technology and business capabilities in phases.',
  },
  complianceModel: {
    badge: 'Hire Direct. Establish Control. Scale Deliberately.',
    title: 'The Compliance Model',
    description:
      "For organizations operating under stringent regulatory, governance, or internal employment requirements, direct hiring may be the preferred route from the outset. APN's Compliance Model focuses on building your GCC workforce through structured permanent recruitment aligned with your standards.",
    steps: [
      {
        step: '01 · Define',
        detail: 'Establish hiring requirements, employment expectations, and applicable screening criteria.',
      },
      {
        step: '02 · Recruit',
        detail: 'Identify and engage professionals aligned with the required skills and experience.',
      },
      {
        step: '03 · Verify',
        detail: 'Coordinate candidate assessments, documentation, and applicable pre-employment checks.',
      },
      {
        step: '04 · Hire',
        detail: 'Support the selection and hiring process for direct employment by your organization.',
      },
    ],
    advantage:
      'Build a permanent workforce under your employment and governance framework from the beginning, without introducing an intermediate contract employment phase.',
    idealFor:
      'Regulated businesses, organizations with direct-employment policies, and companies prioritizing long-term workforce ownership from day one.',
  },
  whyApnGcc: [
    {
      title: 'Established Recruiting Infrastructure',
      detail:
        'With more than two decades of staffing experience, APN brings established recruiting capabilities supporting complex enterprise talent requirements.',
    },
    {
      title: 'Specialized Technology Expertise',
      detail:
        'Recruiting experience spanning ServiceNow, Cloud, Data, AI/ML, Full Stack Engineering, Testing, enterprise applications, and specialized disciplines.',
    },
    {
      title: 'Technology and Business Functions',
      detail:
        'Experience extends beyond software engineering to quality assurance, enterprise applications, and business operations roles.',
    },
    {
      title: 'Flexible Workforce Models',
      detail:
        "We adapt recruiting and employment pathways to the client's strategy rather than requiring a single predetermined BOT/BOE model.",
    },
    {
      title: 'U.S. and India Business Alignment',
      detail:
        'Presence in both markets helps align U.S.-based stakeholders and India recruiting teams on requirements and execution.',
    },
    {
      title: 'Client Ownership at the Center',
      detail:
        'Our objective is to help clients develop their own long-term capabilities, not create dependence on APN for operational ownership.',
    },
  ],
  chooseVelocityWhen: [
    'You need to establish hiring momentum quickly.',
    'Your organization can accommodate contract professionals.',
    'You want to evaluate performance before permanent conversion.',
    'Your permanent workforce structure is still evolving.',
    'You expect to scale your India team in phases.',
  ],
  chooseComplianceWhen: [
    'Your policies favor direct employment from the outset.',
    'Regulatory or governance considerations shape your hiring decisions.',
    'You have an established India employment structure.',
    'Long-term workforce ownership is an immediate priority.',
    'You want a structured permanent recruitment program.',
  ],
};

export const SUSTAINABILITY_CSR_DATA = {
  pageSubtitle:
    'Maintaining a balanced environment, uplifting our local communities through Trenton Area Soup Kitchen and Pencils of Promise, and upholding ethical labor standards worldwide.',
  sustainableLiving: {
    heading: 'Sustainable Living & Environmental Stewardship',
    image: '/assets/csr/sustainability-hero.jpg',
    imageAlt: 'Hand cradling a young green seedling growing in rich soil',
    paragraphs: [
      'Sustainable living is reflected in actions and conduct that help maintain a balanced environment in which we can make optimal use of resources with a minimal impact to our ecology so we may enhance our current and future potential to meet human needs.',
      'APN recognizes that it is an integral part of the larger supply chain that links the vendor-client-customer ecosystem. We understand that we have a direct and real impact to our customers’ business and their customers in turn.',
      'Through sustainable practices we pay mindful attention to how we utilize resources, reduce wastage, and measure progress. Some examples of our sustainability initiatives are:',
    ],
    initiatives: [
      'Printing documents only when absolutely necessary.',
      'Phasing out use of disposable plates, cups, & cutlery.',
      'Using efficient faucets.',
      'Using reusable water bottles.',
      'Shutting off lights when room is not in use. Using energy efficient lighting.',
      'Recycling paper, plastic, glass, metal, old computers, printers, toners & batteries.',
      'Building awareness and propagating sustainable practices at home and within our community.',
    ],
    cdpStatement:
      'We have sustainability advocates and stewards who are charged with the responsibility to encourage, foster, monitor, measure and report on metrics. We have well defined areas of measurement and plan to report our progress on The Carbon Disclosure Project.',
  },
  csrOverview: {
    heading: 'Corporate Social Responsibility',
    image: '/assets/csr/environmental-living.jpg',
    imageAlt: 'Community members forming a circle together on green grass',
    paragraphs: [
      'We believe everyone should make positive contributions to society and the environment in order to make the world a better place for future generations. As an organization, we have structured ourselves to inspire employees to be agents of social change and encourage staff to work towards social goals in order to feel good about their role in society. Our goal is to instill a strong sense of moral responsibility in both work-related and social interactions, now and for the long term.',
      'To achieve this objective, we lead by example; working with corporate charity partners and matching donations with employee goals. We also encourage staff to explore their own passion by getting involved in their charity of choice and providing yearly volunteer hours.',
    ],
  },
  trentonSoupKitchen: {
    heading: 'Trenton Soup Kitchen',
    image: '/assets/csr/trenton-soup-kitchen.jpg',
    imageAlt: 'APN Consulting team volunteering outside the Trenton Area Soup Kitchen (TASK)',
    linkUrl: 'https://www.trentonsoupkitchen.org/',
    linkLabel: 'Learn more about the Trenton Area Soup Kitchen (TASK)',
    paragraphs: [
      'Along with our parent company, APN Consulting, we volunteered at our local soup kitchen in Trenton. It was a humbling experience to give back to the Trenton community by helping feed the hungry.',
      'TASK is always looking for volunteers; if you are interested please visit their website for more information.',
    ],
  },
  charityPartner: {
    heading: 'Our Corporate Charity Partner',
    partnerName: 'Pencils of Promise',
    logo: '/assets/csr/pencils-of-promise-logo.png',
    logoAlt: 'Pencils of Promise corporate charity partner logo',
    schoolImage: '/assets/csr/pencils-of-promise-school.png',
    schoolImageAlt:
      'School building completed with Pencils of Promise in Aflao-Agblekpui, Ghana serving 266 students',
    paragraphs: [
      'APN Consulting is proud to partner with Pencils of Promise to further our goal of helping children around the world gain access to quality education. Pencils of Promise (“PoP”) works with communities across the globe to build schools and create programs that provide educational opportunities. To date, PoP has built over 300 schools and helped more than 30,000 students throughout Laos, Guatemala and Ghana.',
      'We are thrilled to announce that we completed our first project in Aflao-Agblekpui Ghana. This school serves 266 students! The community currently utilizes mud and thatch buildings for most of the students, and the rest assemble outside beneath a large mango tree with little protection from the hot sun. Please check our blog for updates on this important project.',
      'APN Consulting is proud to support the work of this important organization, and hope you will join us to help support children around the world through Pencils of Promise!',
    ],
  },
  ethicalLabor: {
    heading: 'APN’s Commitment to Ethical Labor Practices and Worker Wellbeing',
    paragraphs: [
      'At APN, we are dedicated to upholding the highest standards of ethical conduct in all aspects of our operations, including our supply chain. We actively work to eliminate any forms of slavery, forced labor, or child labor, ensuring that all workers involved in our business processes are treated with respect and dignity. Our approach to worker health and safety emphasizes maintaining safe working conditions and promoting overall wellbeing across every facet of our operations.',
      'To achieve these goals, we follow globally recognized standards and frameworks, such as the UN Global Compact and the International Labour Organization (ILO) conventions. We ensure transparency through regular auditing of our supply chain and commit to corrective action if any violations are identified.',
      'At APN, we believe that a sustainable business is one that prioritizes human rights and actively works to improve the welfare of all its stakeholders. Through our ongoing commitment to ethical labor practices and transparent reporting, we aim to lead by example in creating a positive and sustainable impact.',
    ],
    standards: [
      'UN Global Compact Alignment',
      'International Labour Organization (ILO) Conventions',
      'Zero Tolerance for Forced or Child Labor',
      'Regular Supply Chain Audits & Transparent Reporting',
    ],
  },
};

export const OPEN_JOBS: JobListing[] = [
  {
    id: 'job-sn-arch',
    title: 'Senior ServiceNow Technical Architect (ITSM / ITOM)',
    practice: 'ServiceNow',
    location: 'Monmouth Junction, NJ (Hybrid)',
    type: 'Full-Time',
    experience: '8+ years',
    posted: '2 days ago',
    summary:
      'Lead multi-module ServiceNow architecture, CSDM alignment, and IntegrationHub governance for enterprise healthcare and financial clients.',
    skills: ['ServiceNow CSA/CIS', 'ITOM Discovery', 'CSDM 4.0', 'IntegrationHub'],
  },
  {
    id: 'job-sn-csm',
    title: 'ServiceNow CSM & App Engine Developer',
    practice: 'ServiceNow',
    location: 'Remote (US / Canada)',
    type: 'Contract-to-Hire',
    experience: '5+ years',
    posted: '4 days ago',
    summary:
      'Build Configurable Workspace portals, Flow Designer automations, and REST integrations for a Fortune 500 insurance transformation.',
    skills: ['ServiceNow CSM', 'UI Builder', 'Flow Designer', 'JavaScript'],
  },
  {
    id: 'job-qa-atf',
    title: 'Lead QA Automation Engineer (Quality Engineering)',
    practice: 'Quality Engineering',
    location: 'Toronto, ON / Remote',
    type: 'Full-Time',
    experience: '6+ years',
    posted: '1 week ago',
    summary:
      'Design continuous regression pipelines combining ServiceNow Automated Test Framework (ATF), Playwright, and API contract testing.',
    skills: ['ServiceNow ATF', 'Playwright', 'CI/CD', 'Performance Testing'],
  },
  {
    id: 'job-cloud-sec',
    title: 'Cloud Security & ServiceNow SecOps Consultant',
    practice: 'Cloud & Data',
    location: 'London, UK (Hybrid)',
    type: 'Contract',
    experience: '5+ years',
    posted: '1 week ago',
    summary:
      'Implement Vulnerability Response and cloud posture integrations connecting AWS Security Hub and CrowdStrike to ServiceNow IRM.',
    skills: ['ServiceNow SecOps', 'AWS Security', 'GRC / IRM', 'HIPAA / ISO 27001'],
  },
  {
    id: 'job-recruiter',
    title: 'Senior Technical Recruiter — Enterprise IT',
    practice: 'IT Staffing',
    location: 'Monmouth Junction, NJ / Hyderabad',
    type: 'Full-Time',
    experience: '4+ years',
    posted: '2 weeks ago',
    summary:
      'Partner with Fortune 1000 hiring managers to source, qualify, and place certified ServiceNow, Cloud, and Data Engineering talent.',
    skills: ['Enterprise IT Staffing', 'ServiceNow Market', 'Boolean Sourcing', 'Account Delivery'],
  },
];

export const WEBINARS: WebinarItem[] = [
  {
    id: 'web-upcoming-1',
    status: 'Upcoming',
    topicFocus: 'ServiceNow CSDM & ITOM',
    date: 'December 18, 2026 · 1:00 PM EST',
    duration: '45 mins',
    title: 'CSDM 4.0 Without the Complexity: Building a CMDB Your Ops Team Actually Trusts',
    speakers: 'APN ServiceNow Architecture Practice',
    summary:
      'A practical walkthrough of incremental service modeling, automated Discovery reconciliation, and linking CMDB health directly to faster P1 incident resolution.',
    takeaways: [
      'Incremental Common Service Data Model (CSDM) rollout without halting operations',
      'Automated Discovery & Service Mapping reconciliation rules',
      'Connecting CMDB topology directly to change risk & incident routing',
    ],
    externalUrl: 'https://apnconsultinginc.com/webinars/',
  },
  {
    id: 'web-upcoming-2',
    status: 'Upcoming',
    topicFocus: 'ServiceNow Upgrades & ATF',
    date: 'January 14, 2027 · 11:00 AM EST',
    duration: '60 mins',
    title: 'Zero-Stress ServiceNow Upgrades: Automated Regression & Release Readiness',
    speakers: 'APN ServiceNow Managed Services & Quality Leads',
    summary:
      'See how enterprise teams cut family-release regression cycles by 75% using modular ServiceNow Automated Test Framework (ATF) suites and CI/CD quality gates.',
    takeaways: [
      'Structuring reusable ATF test suites across ITSM, HRSD, and CSM',
      'Automating integration & API contract checks before production clones',
      'Maintaining upgrade readiness across semi-annual ServiceNow releases',
    ],
    externalUrl: 'https://apnconsultinginc.com/webinars/',
  },
  {
    id: 'web-ondemand-1',
    status: 'On-Demand',
    topicFocus: 'ServiceNow ITOM, GRC & AI',
    date: 'Available to Watch Online',
    duration: 'Full Session Video',
    title: 'Navigating the Future of ServiceNow: Unlocking Business Transformation with ITOM, GRC, and AI',
    speakers: 'APN ServiceNow & Risk Advisory Leadership',
    summary:
      'Discover how ServiceNow ITOM, GRC, and AI solutions can drive efficiency, compliance, and growth in your organization. Explore real-world case studies and practical strategies for streamlining IT operations, enhancing governance, and accelerating digital transformation.',
    takeaways: [
      'Harness ServiceNow IT Operations Management (ITOM) to streamline operations',
      'Strengthen Governance, Risk, and Compliance (GRC) oversight',
      'Apply AI-driven automation to reduce complexity and improve decision-making',
    ],
    videoUrl: 'https://apnconsultinginc.com/wp-content/uploads/2025/09/Untitled-design-5.mp4',
    posterUrl: 'https://apnconsultinginc.com/wp-content/uploads/2025/09/Design.png',
    externalUrl: 'https://apnconsultinginc.com/webinars/',
  },
  {
    id: 'web-ondemand-2',
    status: 'On-Demand',
    topicFocus: 'ServiceNow AI · GRC, HR & CSM',
    date: 'Available to Watch Online',
    duration: 'Full Session Video',
    title: 'Unlocking ServiceNow AI: Real-World Use Cases in GRC, HR, and Customer Service',
    speakers: 'APN NowEdge & AI Solutions Team',
    summary:
      'Learn how ServiceNow AI is making a measurable impact in Governance, Risk, and Compliance (GRC), Human Resources (HR), and Customer Service using Now Assist, Virtual Agent, and Predictive Intelligence.',
    takeaways: [
      'How a machine learning driven routing solution impacts faster, smarter risk remediation in GRC',
      'How HR professionals use Now Assist to automate case management and speed resolution time',
      'How Virtual Agents help customer service teams execute at scale',
    ],
    videoUrl: 'https://apnconsultinginc.com/wp-content/uploads/2025/09/2nd-Video.mp4',
    posterUrl: 'https://apnconsultinginc.com/wp-content/uploads/2025/09/Thumbnail_2nd-Video.png',
    externalUrl: 'https://apnconsultinginc.com/webinars/',
  },
  {
    id: 'web-ondemand-3',
    status: 'On-Demand',
    topicFocus: 'CMDB & ITOM Strategy',
    date: 'Available to Watch Online',
    duration: 'Full Session Video',
    title: 'Is Your CMDB a Trusted Source of Truth or Just Technical Clutter?',
    speakers: 'APN CMDB & ITOM Architecture Practice',
    summary:
      'Understand what a modern, resilient Configuration Management Database (CMDB) looks like and how to build a dependable foundation for ITOM visibility, automation, incident response, and AIOps.',
    takeaways: [
      'Differentiate between a disorganized CMDB and a credible, governance-led CMDB',
      'Embed CMDB into core ITOM processes for daily operational visibility and control',
      'Practical shifts that power productive automations, incident response, and AIOps',
    ],
    videoUrl: 'https://apnconsultinginc.com/wp-content/uploads/2025/09/3rd-Video.mp4',
    posterUrl: 'https://apnconsultinginc.com/wp-content/uploads/2025/09/Thumbnail_3rd-Video.png',
    externalUrl: 'https://apnconsultinginc.com/webinars/',
  },
];
