const header = {
  homepage: "https://mubbycodes.vercel.app",
  title: "MUBARAK",
};

const about = {
  name: "Mubarak Ibrahim",
  role: ["DevOps Engineer", "Platform Engineer"],
  description: [
    "I build and operate cloud infrastructure for regulated environments, where a bad release costs more than it does elsewhere.",
    "My work spans AWS, Kubernetes, Terraform, Argo CD, CI/CD and observability, with multi-cloud experience across OCI and GCP. I focus on reducing manual operations, making deployments safe to repeat, and meeting PCI DSS and ISO 27001 without slowing teams down.",
  ],
  resume:
    "https://drive.google.com/file/d/1Z3YYaffkXBpl7UcCZXeT3-5naMjUa18U/view?usp=sharing",
  social: {
    linkedin: "https://www.linkedin.com/in/mubarakibrahimofficial5/",
    github: "https://github.com/mubbyrex",
  },
  image: "/images/dp.jpeg",
};

// Set to [] to hide the Highlights section entirely (the component already
// returns null on an empty array). See the note in the handover.
// Employment only. The GitOps platform lives in `projects`, where it is
// clearly a project of my own rather than client work.
const achievements = [
  {
    title: "Multi-cloud infrastructure for banking workloads",
    description:
      "Designed and maintained production infrastructure spanning AWS, OCI and GCP for treasury and banking applications, with RBAC controls, disaster recovery and IaC-driven compliance built in.",
  },
  {
    title: "Jenkins to GitHub Actions migration",
    description:
      "Migrated legacy Jenkins pipelines to GitHub Actions with reusable workflow templates, removing manual deployment steps across production environments.",
  },
  {
    title: "End-to-end observability on Kubernetes",
    description:
      "Rolled out observability with OpenTelemetry, Prometheus and Grafana, giving teams the visibility to catch and resolve incidents across Kubernetes and cloud-native services.",
  },
];

const projects = [
  {
    name: "GitOps delivery platform",
    description:
      "Two services whose release requirements genuinely conflict, released differently on purpose: a stateless API in weighted steps behind a gate that reads live traffic, and a settlement job by replacement that must never run twice at once.",
    stack: [
      "AWS EKS",
      "Kubernetes",
      "Terraform",
      "Argo CD",
      "Argo Rollouts",
      "Helm",
      "Prometheus",
      "Grafana",
      "GitHub Actions",
    ],
    sourceCode: "https://github.com/mubbyrex/gitops-delivery-platform",
  },
  {
    name: "SNS alert router",
    description:
      "A Terraform module that routes AWS alerts to Slack, email and Teams with severity tiers and noise filtering, built on a receiver architecture that does not depend on alert type. Published to the Terraform Registry.",
    stack: ["Terraform", "AWS", "SNS", "Slack"],
    sourceCode: "https://github.com/mubbyrex/terraform-aws-sns-alert-router",
    previewLabel: "Terraform Registry",
    livePreview:
      "https://registry.terraform.io/modules/mubbyrex/sns-alert-router/aws/latest",
  },
  {
    name: "Multi-distribution Java installer role",
    description:
      "A reusable Ansible role that installs and configures Java across multiple Linux distributions, published to Ansible Galaxy. Built around role structure, idempotency and testing rather than a single working playbook.",
    stack: ["Ansible", "Ansible Galaxy", "Linux"],
    sourceCode: "https://github.com/mubbyrex/ansible-role-java_installer",
    previewLabel: "Ansible Galaxy",
    livePreview:
      "https://galaxy.ansible.com/ui/standalone/roles/mubbyrex/java_installer/install/",
  },
];

const skills = [
  // Cloud
  "AWS",
  "OCI",
  "GCP",
  // Containers & orchestration
  "Kubernetes",
  "Docker",
  "Helm",
  // IaC & config management
  "Terraform",
  "Ansible",
  "CloudFormation",
  // CI/CD & delivery
  "GitHub Actions",
  "Jenkins",
  "Argo CD",
  "GitOps",
  // Observability
  "Prometheus",
  "Grafana",
  "OpenTelemetry",
  // Core
  "Linux",
  "Site Reliability Engineering",
  "Infrastructure as Code",
];

const contact = {
  email: "mubarak.olalekan.ibrahim@gmail.com",
};

const certifications = [
  {
    title: "AWS Certified DevOps Engineer – Professional",
    provider: "Amazon Web Services",
    year: "2025",
    link: "https://www.credly.com/badges/aa3f6d9a-7039-47d5-8c12-93559ba95663",
  },
  {
    title: "AWS Certified SysOps Administrator – Associate",
    provider: "Amazon Web Services",
    year: "2024",
    link: "https://cp.certmetrics.com/amazon/en/public/verify/credential/672660aea75e4de3b81c1ed0b4ba24d0",
  },
];

// One line of scope per role, then the stack. The CV carries the detail;
// this section is here to be scanned.
const workExperience = [
  {
    jobTitle: "Independent DevOps Consultant",
    company: "Self-employed",
    duration: "Feb 2026 – Present",
    description:
      "Cloud infrastructure and delivery pipelines for client teams, alongside open-source modules and technical writing.",
    stack: ["AWS", "Kubernetes", "Terraform", "Argo CD", "Ansible"],
  },
  {
    jobTitle: "DevOps Engineer",
    company: "Seaico Technologies Limited",
    duration: "Jun 2023 – Nov 2026",
    description:
      "Owned multi-cloud infrastructure for a regulated financial services platform, from provisioning through to observability.",
    stack: [
      "AWS",
      "OCI",
      "GCP",
      "Kubernetes",
      "Terraform",
      "Ansible",
      "Prometheus",
    ],
  },
  {
    jobTitle: "Cloud DevOps Engineer",
    company: "Zepto Leaps",
    duration: "Nov 2022 – Apr 2023",
    description:
      "Built cost-efficient AWS infrastructure for an early-stage startup.",
    stack: ["AWS", "Spot Instances", "Auto Scaling", "RDS", "Systems Manager"],
  },
  {
    jobTitle: "Cloud Engineer",
    company: "Cloud Heroes Africa",
    duration: "Jul 2022 – May 2023",
    description:
      "Cloud migration and containerisation for client workloads, with ongoing infrastructure advisory.",
    stack: ["Linode", "Docker", "Linux"],
  },
];

const openSource = [
  {
    title: "Terraform Registry – published alerting module",
    description:
      "A Terraform module for routing AWS alerts to Slack, email and Teams, with severity tiers and noise filtering. Published to the Terraform Registry for community use.",
    link: "https://registry.terraform.io/modules/mubbyrex/sns-alert-router/aws/latest",
  },
  {
    title: "Ansible Galaxy – published automation role",
    description:
      "A reusable Ansible role for installing Java across multiple Linux distributions, published to Ansible Galaxy for community use.",
    link: "https://galaxy.ansible.com/ui/standalone/roles/mubbyrex/java_installer/install/",
  },
];

const articles = [
  {
    title: "A Terraform Module for AWS Alerts That People Actually Read",
    // Inferred from the Terraform Registry publication date (16 Aug 2026).
    // Correct this if the article went out in a different month.
    date: "August 2026",
    summary:
      "Why most infrastructure alerts get ignored, and how severity tiers, noise filtering and a receiver architecture that ignores alert type fix it.",
    link: "https://medium.com/@mubbyrex/a-terraform-module-for-aws-alerts-that-people-actually-read-2d980cd1e644",
  },
  {
    title:
      "Building Production-Ready Ansible Roles: Lessons from Creating a Multi-Distribution Java Installer",
    date: "June 2025",
    summary:
      "A deep dive into the design and development of a reusable Ansible role for installing Java across multiple Linux distributions. Covers best practices for role structure, idempotency, testing, and publishing to Ansible Galaxy.",
    link: "https://medium.com/@mubbyrex/building-production-ready-ansible-roles-lessons-from-creating-a-multi-distribution-java-installer-8d5a13660d45",
  },
];

export {
  header,
  about,
  projects,
  skills,
  contact,
  certifications,
  workExperience,
  achievements,
  openSource,
  articles,
};
