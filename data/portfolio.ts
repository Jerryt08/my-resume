export type LinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  dates: string;
  summary?: string;
  highlights: string[];
  projects?: {
    name: string;
    highlights: string[];
  }[];
};

export type SkillGroup = {
  name: string;
  skills: string[];
};

export type ProjectHighlight = {
  title: string;
  description: string;
  tags: string[];
};

export const profile = {
  name: "Jerry Torres",
  title: "Full-Stack & Cloud Software Engineer",
  location: "Puerto Rico (Hybrid / Remote)",
  email: "jerry.jtb@gmail.com",
  phone: "787-518-2417",
  valueStatement:
    "I build and support production systems with a focus on reliability, maintainability, and operational visibility.",
  summary:
    "Full-stack and cloud software engineer with 4+ years building production systems at scale, including satellite imagery ingest pipelines, enterprise billing workflows, payment integrations, and internal operational tools. My work centers on Java, Spring Boot, AWS serverless architecture, production support, and practical observability.",
  links: [
    {
      label: "Email",
      href: "mailto:jerry.jtb@gmail.com",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/jerry-l-torres",
      external: true,
    },
    // TODO: Replace this placeholder with your GitHub URL when ready.
    {
      label: "GitHub",
      href: "https://github.com/",
      external: true,
    },
    {
      label: "Resume PDF",
      href: "/resume.pdf",
    },
  ] satisfies LinkItem[],
};

export const skills: SkillGroup[] = [
  {
    name: "Languages",
    skills: ["Java", "Python", "JavaScript", "SQL", "C++", "PHP"],
  },
  {
    name: "Backend",
    skills: ["Spring Boot", "REST APIs", "Serverless Architecture", "Microservices"],
  },
  {
    name: "Cloud / AWS",
    skills: [
      "Lambda",
      "S3",
      "DynamoDB",
      "EC2",
      "CloudWatch",
      "CloudFormation",
      "SNS",
      "SQS",
      "SSM",
      "AWS CDK",
    ],
  },
  {
    name: "Databases",
    skills: ["PostgreSQL", "MySQL", "Oracle SQL", "DynamoDB"],
  },
  {
    name: "DevOps / Observability",
    skills: ["Jenkins", "Docker", "Git/GitHub", "Kibana", "Grafana"],
  },
  {
    name: "Frontend",
    skills: ["React", "Angular", "HTML/CSS"],
  },
  {
    name: "Testing",
    skills: ["Selenide", "Integration Testing", "Automated QA"],
  },
  {
    name: "AI-Assisted Development",
    skills: ["Codex", "Augment Code", "ChatGPT", "Claude", "MCP tooling"],
  },
];

export const experiences: ExperienceItem[] = [
  {
    company: "Vantor",
    role: "Software Development Engineer",
    location: "Puerto Rico - Hybrid",
    dates: "Jan 2025 - Jun 2026",
    summary:
      "Built and maintained serverless backend services for satellite imagery ingest and metadata processing.",
    highlights: [
      "Developed and maintained AWS serverless services supporting daily ingest and metadata processing of thousands of satellite imagery records.",
      "Reduced DynamoDB 412 conflict errors by about 80% by designing and implementing a retry strategy for high-concurrency ingest workflows.",
      "Built an EventBridge-scheduled Lambda monitoring agent on a 10-minute cadence to validate DynamoDB state and trigger Grafana alerts.",
      "Implemented Grafana alerting and structured logging for ingest health checks across a 24/7 production environment.",
      "Maintained Docker Lambda images, AWS CDK stacks, and CloudFormation infrastructure across S3, DynamoDB, SNS, SQS, and SSM.",
      "Resolved Wiz.io vulnerabilities, migrated Java services from v11 to v17, and upgraded AWS SDK from v1 to v2.",
      "Expanded Python integration test coverage and participated in 24/7 on-call incident response.",
      "Contributed to an MCP-based AI agent for on-call automation by integrating production support scripts with natural language workflows.",
    ],
  },
  {
    company: "Maxar Puerto Rico",
    role: "Software Developer I & II",
    location: "Puerto Rico - Hybrid",
    dates: "Sep 2022 - Jan 2025",
    highlights: [],
    projects: [
      {
        name: "Billing & Inventory Platform (United States Cold Storage)",
        highlights: [
          "Developed features and resolved production issues across enterprise billing, inventory, and shipping workflows.",
          "Built backend logic, SQL procedures, and Angular updates across Java Spring Boot, Angular, Oracle SQL, and C++ terminal frontend repositories.",
          "Resolved time-sensitive production incidents involving billing data integrity, inventory records, and dispatch workflows.",
          "Maintained 80% unit test coverage as a team delivery standard with Selenide automated QA integrated into every sprint.",
          "Delivered features end-to-end through Agile Scrum grooming, development, Jenkins CI/CD, demos, and production support.",
        ],
      },
      {
        name: "Kill Bill Payment Plugins",
        highlights: [
          "Built Java Spring Boot payment plugins integrating customer applications with third-party payment APIs.",
          "Developed a React-based internal tool to streamline feature selection and requirements gathering for new payment plugin engagements.",
        ],
      },
    ],
  },
  {
    company: "IN Servicio",
    role: "Web Developer & IT Support",
    location: "Guaynabo, PR",
    dates: "Jan 2021 - Sep 2022",
    highlights: [
      "Designed and built an inventory management web application using QR codes to modernize company asset tracking.",
      "Created the database schema for the inventory system.",
      "Developed internal web tools for maintenance registration and tracking.",
      "Automated Excel-based reporting workflows with VBA scripting.",
    ],
  },
];

export const projectHighlights: ProjectHighlight[] = [
  {
    title: "Satellite imagery ingest reliability",
    description:
      "Improved high-concurrency ingest workflows with retry logic, health checks, structured logging, and Grafana alerts for a 24/7 production environment.",
    tags: ["AWS Lambda", "DynamoDB", "EventBridge", "Grafana", "Python"],
  },
  {
    title: "Enterprise billing and inventory systems",
    description:
      "Delivered backend, database, frontend, test, and production support work across billing, inventory, shipping, and dispatch workflows.",
    tags: ["Java", "Spring Boot", "Angular", "Oracle SQL", "Jenkins"],
  },
  {
    title: "Payment plugin development",
    description:
      "Built Spring Boot payment plugins and an internal React tool for feature selection and requirements gathering.",
    tags: ["Java", "Spring Boot", "React", "Payment APIs"],
  },
  {
    title: "Operational AI support",
    description:
      "Contributed to an MCP-based AI agent that connected production support scripts to natural language on-call workflows.",
    tags: ["MCP tooling", "Production support", "Automation"],
  },
];

export const credentials = {
  certification: {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issued: "Issued Mar 2025",
    expires: "Expires Mar 2028",
  },
  education: {
    school: "University of Puerto Rico at Bayamon",
    degree: "B.S. in Computer Science",
    dates: "Aug 2017 - Jun 2022",
    gpa: "GPA: 3.5",
  },
};
