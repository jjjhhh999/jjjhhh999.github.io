import info from "../info";

const portfolioTranslations = [
  {
    name: "Daou Data — HR Platform Modernization & External Integrations",
    category: "HR Platform Modernization · API Integration · CI/CD",
    date: "2026.11.01 – Present",
    description: `
      <p>On the Daou Data HR project, I worked on the HR APIs, integrations with PC OFF, Daou Office, and SECOM, and the deployment setup.</p>

      <h4>Attendance and groupware integrations</h4>
      <p>I connected attendance data from PC OFF and HR data from Daou Office through REST APIs. For SECOM, I built an endpoint that accepts attendance records in batches, validates each record, and returns individual results. I also set up a scheduled job to apply the received records to the HR system.</p>

      <h4>API authentication and troubleshooting</h4>
      <p>I added Spring Security and JWT authentication and standardized request validation and response formats. I logged trace IDs so an integration error could be followed from the request through processing, and documented the interfaces in Swagger.</p>

      <h4>Deployment without taking the old instance offline</h4>
      <p>I split the HR application and external API into separate Jenkins build and deployment jobs. Each release goes to the standby instance first; Nginx switches traffic only after it starts successfully. I also separated development and production settings and tagged logs by instance to make it easier to see which one produced an error.</p>`,
  },
  {
    name: "Dorothy — Enterprise AI Chatbot Platform",
    category: "Enterprise AI Chatbot · RAG Search",
    date: "2026.07 – Present",
    description: `
      <p>I'm adding internal document search and answers to the existing Dorothy chatbot. My work has covered document management, the search and answer back end, and connecting the chat UI to the original sources.</p>

      <h4>From document upload to release</h4>
      <p>I built file upload and collection for groupware posts and attachments. The pipeline extracts text from PDF and Word files, runs OCR on scanned pages, and splits the text into chunks for embedding. Documents go through review and approval before being released to test and production.</p>

      <h4>Finding the right documents</h4>
      <p>I combined FAISS vector search and BM25 keyword search using RRF, then reranked the results. If there isn't enough relevant material, the system doesn't generate an answer. I also integrated Claude, OpenAI, Gemini, and Ollama and added admin controls for model settings, with API keys stored encrypted.</p>

      <h4>Chat and source previews</h4>
      <p>I connected the React and TypeScript chat UI to the back end, including JWT authentication, company-specific service access, and the ability to create, rename, and reopen conversations. Users can check which document and page an answer used and open the PDF or Word source. I also added loading indicators, error messages, and a retry option.</p>`,
  },
  {
    name: "iM Financial Group (Daegu Bank) HR System — Application Architect",
    date: "2026.06 – Present",
    description: `
      <p>I'm the Application Architect on the iM Financial Group HR project, responsible for the application structure, authentication, and the development and production setup.</p>

      <h4>Application structure and authentication</h4>
      <p>I designed the application around Java 21 and Spring Boot 3.4, added Spring Security with JWT, and set up JPA and QueryDSL for data access.</p>

      <h4>Production servers and deployment</h4>
      <p>I configured WebtoB and JEUS for development and production and supported deployment to an active and a standby server. We used GitHub for source control; I connected GitHub Actions, Jenkins, Docker Compose, and Docker Hub to automate configuration and deployment.</p>`,
  },
  {
    name: "Hyundai Hi-Life Loss Adjusting HR Solution Implementation",
    description: `
      <p>On the Hyundai Hi-Life HR implementation, I developed assigned HR features and helped set the team's development practices early in the project.</p>

      <h4>Working with the existing system</h4>
      <p>I started by tracing the existing application and HR workflows, then helped stabilize the initial environment and improve the features assigned to me. The stack included Java 17, Spring Boot, JWT, JPA, and QueryDSL.</p>

      <h4>Team practices and deployment</h4>
      <p>I updated coding conventions and development guides and used Scrum to share schedules and track issues. I finished key tasks early to leave time for verification and worked with the Azure development and deployment setup, using GitHub Actions, Jenkins, and Docker.</p>`,
  },
  {
    name: "Enterprise Expense & E-Voucher Solution Productization",
    description: `
      <p>This project turned an expense and electronic voucher system into a product that handles evidence, vouchers, and expenses in one place. I led a seven-person team of three back-end developers, three front-end developers, and one designer. I designed a back end of 24 business domains, 104 entities, and 636 APIs, organized into domain packages with four layers.</p>

      <h4>Team leadership and my areas</h4>
      <p>I managed work and schedules through Jira, Confluence, and Slack and coordinated the back-end, front-end, and design work. My overall contribution was 40%. I designed and built the back-end architecture, authentication, query functions, CI/CD, infrastructure, and file storage myself, and developed the voucher entry, corporate card, master data, approval line, and document numbering features.</p>

      <h4>Customer rules as configuration</h4>
      <p>To avoid changing code for every customer, I moved expense and approval rules into per-company configuration. Business logic does not hard-code rules; it reads the company's rules when a document is submitted or approved.</p>
      <div class="architecture-grid">
        <div class="architecture-module">
          <h5>Expense rules</h5>
          <p class="module-purpose">About 50 options</p>
          <ul>
            <li>Submission deadline, required receipts and vendors</li>
            <li>Payment month and day, holiday adjustment</li>
            <li>Non-deductible industries, fuel, travel, and family-event expenses</li>
          </ul>
        </div>
        <div class="architecture-module">
          <h5>Approval rules</h5>
          <p class="module-purpose">Review, delegation, proxy</p>
          <ul>
            <li>Sequential or parallel review</li>
            <li>Delegated, post-approval, and proxy approval</li>
            <li>Required approvers and approval delay</li>
          </ul>
        </div>
        <div class="architecture-module">
          <h5>Audit lines</h5>
          <p class="module-purpose">Assigned by condition</p>
          <ul>
            <li>Form × cost center × amount range</li>
            <li>Matching auditors appended to the approval line</li>
          </ul>
        </div>
      </div>
      <p class="architecture-note">Monthly closing by company and site and document numbering by company, date, and type are also configured. Every business record carries a company code so one system can serve several legal entities, and each type of master data has its own validator so invalid settings are not saved.</p>

      <h4>From submission to confirmation</h4>
      <p>I designed the flow so approval documents and vouchers change state together.</p>
      <ol class="process-list">
        <li><div><strong>Submission checks</strong>The submission period and approval line are checked against the expense rules, and submission is blocked if it exceeds the remaining budget for the account and cost center.</div></li>
        <li><div><strong>Approval and review</strong>Review can be sequential or parallel; in parallel review, everyone at a stage must approve before it moves on. Proxy approval is accepted only within the configured period.</div></li>
        <li><div><strong>Audit and confirmation</strong>When approval is complete, matching auditors are added automatically, and the voucher is confirmed after the audit.</div></li>
        <li><div><strong>Rejection and resubmission</strong>On rejection or withdrawal, the voucher is saved to history and the budget it used is released. A resubmission goes up under a new approval number.</div></li>
      </ol>

      <h4>Cloud infrastructure and delivery</h4>
      <p>I built the CI/CD pipeline with GitHub Actions, Docker Compose, and Docker Hub, set up development, production, and demo environments on AWS and on premises, and kept separate S3 buckets for production and demo. Neither the company nor I had prior AWS experience, so I studied for certification while building and running the demo system myself.</p>

      <h4>External integrations</h4>
      <p>I integrated NAVER CLOVA OCR for evidence recognition, Kakao Maps for location data, and exchange-rate data collection to cut down on manual expense entry.</p>`,
  },
  { name: "ILJIN Electric Electronic Voucher System", description: "I worked on ILJIN Electric's electronic voucher system, bringing expense evidence and voucher processing into one workflow." },
  { name: "Daewoo Lucoms After-Sales Service System", description: "I built request intake, status tracking, and automatic notifications for the after-sales team." },
  { name: "POSCO MC Materials Electronic Voucher System", description: "This project moved expense evidence and voucher processing into an electronic voucher system for POSCO MC Materials." },
  { name: "ILJIN Electric Quotation Management System", description: "I worked on ILJIN Electric's quotation management system. It covered design and manufacturing costs, along with logistics bidding, transport management, and settlement." },
  { name: "Alpinion Medical Systems Electronic Voucher System", description: "I worked on a system that lets Alpinion Medical manage expense evidence and electronic vouchers in one place." },
  { name: "ILJIN Steel Integrated Production Management System", description: "The integrated production system brought sales orders, production plans, work orders, and results into one place so teams could track and analyze progress." },
  { name: "HK Global Executive Information System (EIS)", description: "I built a cloud-based system for viewing executive reports in real time and used Billboard charts to display the data." },
  { name: "HK Global e-Po System", description: "I built HK Global's e-Po system on a cloud platform so users could check the current status in real time." },
  { name: "ILJIN Steel Logistics Cost Settlement System", description: "I built a web-based system for internal staff and logistics partners to share settlement information, with an interface to send settlement results to the ERP system." },
  { name: "KOEM E-Certificate Service Enhancement", description: "I updated KOEM's public-facing electronic certificate service and added support for information-processing requests." },
  { name: "Year-End Tax Settlement Version Update", category: "Algorithm", description: "I updated the year-end tax rules across supported product versions." },
  { name: "Lotte Global Logistics Integrated HR System", description: "I served as development lead for the integrated HR system and designed and built the HR, recruiting, and training modules." },
  { name: "Woori Credit Information Corporate Card Integration", description: "I connected BC Card data to the corporate card system." },
  { name: "Korea Foundation HR System Enhancement", description: "I updated the recruiting system for blind hiring, added application fields, and implemented changes required for web accessibility certification." },
  { name: "Year-End Tax Settlement Update", description: "I applied the revised year-end tax rules to the relevant system versions." },
  { name: "KOMSCO Performance Evaluation System", description: "I worked on a system for recording and managing employee performance reviews." },
  { name: "Foodpolis SmileEDI E-Tax Invoice Integration", description: "I built the integration that passes electronic tax invoice data to SmileEDI." },
  { name: "Korea Foundation HR System Enhancement", description: "I built and improved payroll and recruiting features for the Korea Foundation's HR system." },
  { name: "ZARA HR Attendance Management Enhancement", description: "I improved the attendance system so staff schedules and part-time shifts could be managed separately." },
  { name: "Lotte Chilsung Integrated HR System", description: "I built HR features for employee welfare, social insurance, and tuition assistance." },
];

const awardTranslations = [
  { name: "ILJIN C&S — Appointed R&D Team Lead", title: "ILJIN C&S — Appointed R&D Team Lead", description: "2025 personnel appointment" },
  {},
  {},
  { name: "SaaS Boot Camp", title: "SaaS Boot Camp", description: "SaaS Boot Camp" },
  { name: "ILJIN C&S — 2021 Individual KPI Review", title: "ILJIN C&S — 2021 Individual KPI Review", description: "2021 individual KPI review" },
  { name: "ILJIN C&S — 2021 Outstanding Employee Award", title: "ILJIN C&S — 2021 Outstanding Employee Award", date: "2021.12", description: "Outstanding Employee Award, December 2021" },
  { name: "Inbus — 2016 Outstanding Employee Award", title: "Inbus — 2016 Outstanding Employee Award", date: "2016.06", description: "2016 Outstanding Employee Award" },
];

type EducationTranslation = {
  name: string;
  date?: string;
  description?: string;
  pictureTitles?: string[];
};

const educationTranslations: EducationTranslation[] = [
  {
    name: "Chatbot Automation Program (8 Modules)",
    date: "2026.10",
    description: "Completed eight GetSmart Academy modules covering RAG, vector databases and embeddings, tool calling, LangChain workflows, knowledge-based chatbots, API-connected agents, multi-agent collaboration, evaluation, and web deployment. Total training time: 4 hours 2 minutes; completed October 26, 2026.",
    pictureTitles: [
      "1/8 Understanding the RAG Framework",
      "2/8 Vector Databases and Embeddings",
      "3/8 Agent Decision Logic and Tool Calling",
      "4/8 LangChain Architecture and Workflow Design",
      "5/8 Building a Knowledge-based Chatbot with Internal Documents",
      "6/8 Building an Action Agent with External APIs",
      "7/8 Implementing a Multi-Agent Collaboration System",
      "8/8 Chatbot Evaluation and Web Deployment",
    ],
  },
  {
    name: "Introduction to Generative AI Application Development (LLM)",
    date: "2026.10",
    description: "Completed GetSmart Academy training on introductory generative AI application development. Training time: 2 hours 53 minutes; completed October 27, 2026.",
  },
  {
    name: "Complete Guide to Using ChatGPT",
    date: "2026.10",
    description: "Completed GetSmart Academy training on practical ChatGPT use. Training time: 8 hours 40 minutes; completed October 26, 2026.",
  },
  { name: "Building LLM Applications with RAG (LangChain)", date: "2026.08", description: "Completed GetSmart Academy training on building LLM applications with RAG, including document processing, embedding, retrieval, and LangChain-based generation." },
  { name: "Build Your Own AWS Cloud Infrastructure — Fundamentals", date: "2025.01", description: "AWS architecture fundamentals, core services, detailed features, and configuration options." },
  { name: "AWS Certified Solutions Architect — Associate Preparation", date: "2024.10", description: "Preparation course for the AWS Certified Solutions Architect — Associate certification." },
  { name: "Docker Made Easy for Developers", date: "2024.04", description: "Containerized a three-tier application and practiced Docker Compose and GitHub Actions pipelines." },
  { name: "Testing Java Applications in Practice", date: "2024.01", description: "Java application testing techniques and performance testing methods." },
  { name: "Hands-on Docker and CI", date: "2023.12", description: "AWS cloud services, Travis CI, Docker, React, Node.js, and MySQL." },
  { name: "Learning GoF Design Patterns through Code", date: "2023.10", description: "Implemented all 23 GoF design patterns and studied their use in Java and Spring." },
  { name: "Practical QueryDSL", date: "2023.05", description: "Applied QueryDSL to dynamic and complex query problems in JPA-based applications." },
  { name: "Practical Spring Data JPA", date: "2023.04", description: "Studied the roles and differences of JPA and Spring Data JPA." },
  { name: "Spring Boot and JPA in Practice 1 — Web Application Development", date: "2023.03", description: "Developed a Java web application with Spring Boot and JPA." },
  { name: "Spring Boot and JPA in Practice 2 — API Development & Performance", date: "2023.02", description: "Studied JPA internals and correct object-relational modeling and mapping." },
  { name: "Spring Boot and JPA in Practice 2 — API Development & Performance", date: "2022.12", description: "Built APIs with Spring Boot and JPA and practiced query-performance tuning and production optimization." },
  { name: "Practical SQL Tuning", date: "2022.03", description: "Planned and performed SQL tuning and simplified complex statements with advanced SQL functions." },
  { name: "Git & GitHub", description: "Learned Git and GitHub concepts through practical exercises." },
  { name: "SQL Tuning for Optimizing Software Performance", description: "Analyzed database and stored-procedure bottlenecks, executed improvements, and evaluated performance quantitatively." },
  { name: "Advanced Java Functional & Reactive Programming", description: "Applied functional and reactive programming with Java 8+ and RxJava." },
  { name: "OpenAPI Service Development with Spring Framework", description: "Built RESTful services and OAuth-enabled OpenAPI providers and clients in Java." },
  { name: "Practical Vue.js Projects", description: "Learned component-based front-end development through practical Vue.js projects." },
  { name: "Java 9 Programming for Modern Web Development" },
  { name: "HTML5 & JavaScript" },
];

const englishInfo = {
  ...info,
  name: "Gu Siwan",
  description:
    "<p><strong>11 years of experience · Java/Spring Back-end Development · Application Architect</strong><br>" +
    "Design, implementation, productization, delivery, and operations for HR, ERP, and electronic voucher solutions<br>" +
    "Team Lead and Development Project Lead experience · Technical design, development standards, collaboration, and schedule management<br>" +
    "Building Dorothy enterprise AI chatbot features · Document ingestion, search, answer generation, and source review</p>",
  email: "<strong>Contact</strong><br>For collaboration and career opportunities, please use the contact form below.",
  certification: info.certification.map((item, index) => ({
    ...item,
    name: [
      "AWS Certified Solutions Architect",
      "AWS Certified Cloud Practitioner",
      "Engineer Information Processing",
      "SQL Developer (SQLD)",
    ][index],
  })),
  experience: [
    {
      ...info.experience[0],
      name: "GS Bizple",
      date: "2025.06 – Present",
      sections: [
        {
          title: "USTRA AI Chatbot | Back-end Developer",
          items: [
            "Built admin features that collect files and groupware posts, support review and approval, and release approved content to test and production",
            "Built RAG search that combines vector and BM25 results with RRF and reorders them with a reranker",
            "Connected Claude, OpenAI, Gemini, and Ollama and blocked answer generation when the retrieved documents were not relevant enough",
            "Connected the React chatbot UI with JWT authentication, conversation history, and PDF or Word source previews",
          ],
        },
        {
          title: "USTRA HR System | Application Architect · PL",
          items: [
            "Designed the HR application architecture and configured development and production servers",
            "Designed and developed HR, organization, appraisal, training, recruitment, and payroll modules",
            "Managed AWS and Azure delivery environments, schedules, and quality",
          ],
        },
      ],
    },
    {
      ...info.experience[1],
      name: "ILJIN C&S",
      position: "R&D Team Lead · Back-end Developer",
      highlights: [
        "Led the design, development, and productization of electronic voucher and expense-management solutions",
        "Led a seven-person team of three back-end developers, three front-end developers, and one designer",
        "Designed the back-end architecture and data model and implemented core authentication and query features",
        "Developed integrations with ERP, card issuers, SSO, OCR, and other enterprise systems",
        "Built AWS and on-premises infrastructure and automated CI/CD delivery",
      ],
    },
    {
      ...info.experience[2],
      position: "Full Stack Developer · Development PL",
      highlights: [
        "Designed and developed HR, payroll, recruitment, attendance, and appraisal systems",
        "Designed data models, migrated data, and developed system-to-system interfaces",
        "Integrated SAP, card issuers, and external business systems",
        "Managed requirements, schedules, and development quality",
        "Improved and operated features in response to client requirements and policy changes",
      ],
    },
  ],
  skills: [
    { ...info.skills[0], title: "Back-end & Architecture", info: ["Java 17/21", "Spring Boot", "JPA", "QueryDSL", "MyBatis", "REST API", "Domain & Data Design"] },
    { ...info.skills[1], title: "Authentication, Authorization & SSO", info: ["Spring Security", "Authentication & Authorization Design", "SSO", "OAuth 2.0", "JWT", "External Identity Integration"] },
    { ...info.skills[2], title: "Data & Performance", info: ["MariaDB", "Oracle", "SQL Server", "Data Modeling", "SQL Tuning", "Indexes", "Execution Plans", "Transactions"] },
    { ...info.skills[3], title: "AI & System Integration", info: ["FastAPI", "RAG", "EmbeddingGemma", "FAISS", "OCR", "LLM", "Enterprise API Integration"] },
    { ...info.skills[4], title: "Cloud & Delivery", info: info.skills[4].info },
    { ...info.skills[5], title: "Leadership & Quality", info: ["Application Architect", "Tech Lead", "Development PL", "Development Standards", "Code Review", "JUnit 5", "Monitoring"] },
    { ...info.skills[6], title: "Front-end", info: info.skills[6].info },
  ],
  portfolio: info.portfolio.map((item, index) => ({ ...item, ...portfolioTranslations[index] })),
  portfolio_design: info.portfolio_design.map((item, index) => {
    const translation = awardTranslations[index];
    const localizedTitle = translation?.title ?? translation?.name;

    return {
      ...item,
      ...translation,
      pictures: item.pictures?.map((picture) => ({
        ...picture,
        title: localizedTitle ?? picture.title,
      })),
    };
  }),
  portfolio_education: info.portfolio_education.map((item, index) => {
    const translation: EducationTranslation = educationTranslations[index] ?? {
      name: item.name,
    };
    const { pictureTitles = [], ...translationFields } = translation;

    return {
      ...item,
      ...translationFields,
      pictures: item.pictures?.map((picture, pictureIndex) => ({
        ...picture,
        title: pictureTitles[pictureIndex] ?? translation.name,
      })),
    };
  }),
};

export function getLocalizedInfo(locale: string) {
  return locale === "en" ? englishInfo : info;
}
