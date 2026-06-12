import {
  Employee,
  Client,
  Lead,
  Project,
  Sprint,
  Task,
  ResourceAllocation,
  Ticket,
  Bug,
  Release,
  Contract,
  Invoice,
  AuditLog
} from '../types';

// Let's model a 372-employee software company structure
export const DEPARTMENT_STATS = {
  'Sales & Marketing': { count: 48, lead: 'Sarah Jenkins' },
  'Project Delivery': { count: 215, lead: 'Alex Mercer', subTeams: '15 Agile Squads (Avg 14.3 members)' },
  'QA & Testing': { count: 38, lead: 'Elena Rostova' },
  'Support': { count: 32, lead: 'David Vance' },
  'Finance & Accounts': { count: 12, lead: 'Miriam Rogers' },
  'HR': { count: 15, lead: 'Clara Oswald' },
  'Management': { count: 12, lead: 'Marcus Sterling (CEO)' }
};

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'emp-01',
    name: 'Marcus Sterling',
    email: 'marcus.sterling@enterpriseflow.com',
    role: 'Management',
    department: 'Management',
    skills: ['Enterprise Strategy', 'M&A', 'Public Relations', 'Financial Governance'],
    capacityHours: 40,
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120',
    performanceScore: 4.8,
    joinedDate: '2019-03-01',
    activeProjectsCount: 5
  },
  {
    id: 'emp-02',
    name: 'Alex Mercer',
    email: 'alex.mercer@enterpriseflow.com',
    role: 'Project Manager',
    department: 'Project Delivery',
    skills: ['Scrum', 'Agile Product Management', 'Risk Assessment', 'Client Communication'],
    capacityHours: 40,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120',
    performanceScore: 4.7,
    joinedDate: '2020-05-12',
    activeProjectsCount: 2
  },
  {
    id: 'emp-03',
    name: 'Elena Rostova',
    email: 'elena.rostova@enterpriseflow.com',
    role: 'QA Engineer',
    department: 'QA & Testing',
    skills: ['Selenium', 'Cypress', 'Penetration Testing', 'Load Runner', 'CI/CD Pipelines'],
    capacityHours: 40,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120',
    performanceScore: 4.9,
    joinedDate: '2021-01-20',
    activeProjectsCount: 3
  },
  {
    id: 'emp-04',
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@enterpriseflow.com',
    role: 'Sales Team',
    department: 'Sales & Marketing',
    skills: ['Enterprise SaaS Sales', 'Strategic Negotiation', 'Lead Qualification', 'GTM Planning'],
    capacityHours: 40,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120',
    performanceScore: 4.6,
    joinedDate: '2020-09-15',
    activeProjectsCount: 0
  },
  {
    id: 'emp-05',
    name: 'David Vance',
    email: 'david.vance@enterpriseflow.com',
    role: 'Support Team',
    department: 'Support',
    skills: ['Technical Troubleshooting', 'SLA Management', 'Customer Relations', 'Incident Response'],
    capacityHours: 40,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120',
    performanceScore: 4.5,
    joinedDate: '2022-02-14',
    activeProjectsCount: 0
  },
  {
    id: 'emp-06',
    name: 'Jordan Finch',
    email: 'jordan.finch@enterpriseflow.com',
    role: 'Developer',
    department: 'Project Delivery',
    skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redux', 'TailwindCSS'],
    capacityHours: 40,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120',
    performanceScore: 4.9,
    joinedDate: '2021-06-01',
    activeProjectsCount: 2
  },
  {
    id: 'emp-07',
    name: 'Maya Patel',
    email: 'maya.patel@enterpriseflow.com',
    role: 'Developer',
    department: 'Project Delivery',
    skills: ['Python', 'FastAPI', 'PyTest', 'Docker', 'Kubernetes', 'Redis'],
    capacityHours: 40,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=120',
    performanceScore: 4.4,
    joinedDate: '2022-04-10',
    activeProjectsCount: 1
  },
  {
    id: 'emp-08',
    name: 'Liam Chen',
    email: 'liam.chen@enterpriseflow.com',
    role: 'Developer',
    department: 'Project Delivery',
    skills: ['NestJS', 'Go', 'gRPC', 'PostgreSQL', 'Apache Kafka', 'AWS Architecture'],
    capacityHours: 40,
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120',
    performanceScore: 4.8,
    joinedDate: '2021-11-05',
    activeProjectsCount: 2
  },
  {
    id: 'emp-09',
    name: 'Clara Oswald',
    email: 'clara.oswald@enterpriseflow.com',
    role: 'HR Team',
    department: 'HR',
    skills: ['Talent Acquisition', 'Role Hierarchy Tuning', 'Conflict Resolution', 'Employee Engagement'],
    capacityHours: 40,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
    performanceScore: 4.3,
    joinedDate: '2022-01-10',
    activeProjectsCount: 0
  },
  {
    id: 'emp-10',
    name: 'Miriam Rogers',
    email: 'miriam.rogers@enterpriseflow.com',
    role: 'Finance Team',
    department: 'Finance & Accounts',
    skills: ['Financial Controls', 'Revenue Recognition', 'SaaS Licensing Audits', 'Contract Billing'],
    capacityHours: 40,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120',
    performanceScore: 4.7,
    joinedDate: '2020-03-24',
    activeProjectsCount: 0
  },
  {
    id: 'emp-11',
    name: 'Sven Lindqvist',
    email: 'sven.lindqvist@enterpriseflow.com',
    role: 'QA Engineer',
    department: 'QA & Testing',
    skills: ['Appium', 'JMeter', 'E2E Testing', 'Security Compliance Auditing'],
    capacityHours: 40,
    avatar: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80&w=120',
    performanceScore: 4.2,
    joinedDate: '2022-08-30',
    activeProjectsCount: 1
  }
];

export const INITIAL_CLIENTS: Client[] = [
  {
    id: 'cli-01',
    name: 'Zenith Enterprise Inc.',
    industry: 'Financial Services',
    contactPerson: 'David Sterling',
    email: 'ops@zenithenterprise.com',
    phone: '+1 (555) 019-2834',
    accountManagerId: 'emp-04'
  },
  {
    id: 'cli-02',
    name: 'Apex Global Logistics',
    industry: 'Supply Chain & Retail',
    contactPerson: 'Rachel McAdams',
    email: 'rachel@apexlogistics.com',
    phone: '+1 (555) 182-4910',
    accountManagerId: 'emp-04'
  },
  {
    id: 'cli-03',
    name: 'Horizon Telecom Ltd',
    industry: 'Telecommunications',
    contactPerson: 'Nate Harris',
    email: 'n.harris@horizontelecom.co.uk',
    phone: '+44 20 7946 0958',
    accountManagerId: 'emp-04'
  },
  {
    id: 'cli-04',
    name: 'Quantum Cloud Solutions',
    industry: 'Artificial Intelligence & Biotech',
    contactPerson: 'Dr. Aris Thorne',
    email: 'thorne@quantumcloud.ai',
    phone: '+1 (555) 902-1244',
    accountManagerId: 'emp-04'
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-01',
    companyName: 'Apex Logistics LLC', // Similarity target for duplicate detection
    contactName: 'Rachel McAdams (Duplicate Check Flag)',
    email: 'rachel@apexlogistics.com',
    stage: 'Lead',
    estimatedValue: 120000,
    confidence: 15,
    salesRepId: 'emp-04',
    createdAt: '2026-06-10T14:30:00Z',
    lastActivityDate: '2026-06-11T16:00:00Z',
    numActivities: 1,
    duplicateChecked: false,
    notes: 'Incoming marketing list lead. High similarity to Apex Global Logistics.'
  },
  {
    id: 'lead-02',
    companyName: 'Nordic Retail Group',
    contactName: 'Freja Lind',
    email: 'freja@nordicretail.se',
    stage: 'Qualification',
    estimatedValue: 245000,
    confidence: 30,
    salesRepId: 'emp-04',
    createdAt: '2026-05-20T09:00:00Z',
    lastActivityDate: '2026-06-08T11:20:00Z',
    numActivities: 4,
    duplicateChecked: true,
    notes: 'Pre-qualified lead. Looking to replace aging IBM inventory system with custom ERP.'
  },
  {
    id: 'lead-03',
    companyName: 'Sovereign Bank Inc.',
    contactName: 'Gregory Vance',
    email: 'g.vance@sovereignbank.com',
    stage: 'Meeting/Demo',
    estimatedValue: 550000,
    confidence: 45,
    salesRepId: 'emp-04',
    createdAt: '2026-05-15T08:15:00Z',
    lastActivityDate: '2026-06-12T10:00:00Z',
    numActivities: 6,
    duplicateChecked: true,
    notes: 'Completed core architecture demo. The VP of Credit Operations loved the real-time velocity dashboard.'
  },
  {
    id: 'lead-04',
    companyName: 'Skyline Media Corp',
    contactName: 'Thomas Wright',
    email: 'tw@skylinemedia.com',
    stage: 'Proposal',
    estimatedValue: 180000,
    confidence: 70,
    salesRepId: 'emp-04',
    createdAt: '2026-04-10T10:00:00Z',
    lastActivityDate: '2026-06-09T15:30:00Z',
    numActivities: 12,
    duplicateChecked: true,
    notes: 'Proposal sent. Reviewing cloud subscription tiers vs custom on-prem enterprise integrations.'
  },
  {
    id: 'lead-05',
    companyName: 'Hyperion Energy Systems',
    contactName: 'Julian Draxler',
    email: 'jdrax@hyperionenergy.de',
    stage: 'Negotiation',
    estimatedValue: 620000,
    confidence: 85,
    salesRepId: 'emp-04',
    createdAt: '2026-03-01T11:00:00Z',
    lastActivityDate: '2026-06-12T09:12:00Z',
    numActivities: 18,
    duplicateChecked: true,
    notes: 'Legal reviewing non-disclosure agreements and indemnity terms. Final pricing discount is capped at 5%.'
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-01',
    name: 'Zenith Core Banking Upgrade',
    clientId: 'cli-01',
    status: 'Active',
    startDate: '2026-01-15',
    endDate: '2026-09-30',
    budget: 450000,
    costEstimate: 360000,
    riskRating: 'High',
    riskPredictionReason: 'Sprint 2 points targets missed, QA backlog exceeding safety threshold, 2 high-priority dependencies currently blocked.',
    description: 'Upgrading the legacy core middleware of Zenith Enterprise Inc. incorporating resilient gRPC channels, audit trailing, and real-time Kafka messaging queues with low footprint.',
    epics: [
      { id: 'epic-01-1', title: 'Data Migration Core', description: 'Migrating legacy schemas to high-performance indexed tables', status: 'Completed' },
      { id: 'epic-01-2', title: 'Middleware Ledger Engine', description: 'Integrating atomic transaction routing logic with high safety parameters', status: 'In Progress' },
      { id: 'epic-01-3', title: 'Automated Compliance Reporting', description: 'Audit trails and report engines for annual clearing regulatory compliance', status: 'Not Started' }
    ]
  },
  {
    id: 'proj-02',
    name: 'Apex SaaS Integration Suite',
    clientId: 'cli-02',
    status: 'Active',
    startDate: '2026-03-01',
    endDate: '2026-08-15',
    budget: 280000,
    costEstimate: 210000,
    riskRating: 'Medium',
    riskPredictionReason: 'Minor delays due to API credential provisioning, but capacity allocations remain balanced.',
    description: 'Developing high-availability middleware connectors linking Apex’s transport fleet systems to central Salesforce ERP cloud layers.',
    epics: [
      { id: 'epic-02-1', title: 'Fleet Tracking API Connectors', description: 'Connecting GPS telemetry devices directly to backend REST webhooks', status: 'Completed' },
      { id: 'epic-02-2', title: 'Real-time Routing Visualizer', description: 'Interactive React components displaying vehicle positions and SLAs', status: 'In Progress' }
    ]
  },
  {
    id: 'proj-03',
    name: 'Horizon IoT Portal Redesign',
    clientId: 'cli-03',
    status: 'Active',
    startDate: '2026-07-01',
    endDate: '2026-12-31',
    budget: 350000,
    costEstimate: 290000,
    riskRating: 'Low',
    riskPredictionReason: 'Thorough backlog design ready, critical engineers already mapped, skills match is excellent.',
    description: 'Developing high-speed visual reporting portals tracking millions of telemetry devices across several remote wind-power installations.',
    epics: [
      { id: 'epic-03-1', title: 'Telemetry Ingestion Gateway', description: 'Developing ultra-fast raw UDP packets parsing pipelines', status: 'Not Started' }
    ]
  },
  {
    id: 'proj-04',
    name: 'Quantum Analytics Platform',
    clientId: 'cli-04',
    status: 'Completed',
    startDate: '2025-10-01',
    endDate: '2026-05-15',
    budget: 190000,
    costEstimate: 165000,
    riskRating: 'Low',
    description: 'A visual BI intelligence framework aggregating machine learning clinical parameters for high-end biometric medical sensors.',
    epics: [
      { id: 'epic-04-1', title: 'Aggregated Chart Suite', description: 'BI tools using d3.js with high interactivity', status: 'Completed' }
    ]
  }
];

export const INITIAL_SPRINTS: Sprint[] = [
  // Zenith Core (proj-01)
  {
    id: 'spr-01',
    projectId: 'proj-01',
    name: 'Zenith Sprint 1 - Core Setup',
    status: 'Completed',
    startDate: '2026-05-01',
    endDate: '2026-05-14',
    targetPoints: 30,
    completedPoints: 30,
    daysRemaining: 0
  },
  {
    id: 'spr-02',
    projectId: 'proj-01',
    name: 'Zenith Sprint 2 - Ledger Middleware',
    status: 'Completed',
    startDate: '2026-05-15',
    endDate: '2026-05-28',
    targetPoints: 28,
    completedPoints: 22, // Missed target -> Delay Trend alert triggered
    daysRemaining: 0
  },
  {
    id: 'spr-03',
    projectId: 'proj-01',
    name: 'Zenith Sprint 3 - QA Hardening & API',
    status: 'Active',
    startDate: '2026-06-01',
    endDate: '2026-06-15',
    targetPoints: 35,
    completedPoints: 8,
    daysRemaining: 3
  },
  // Apex SaaS Integration (proj-02)
  {
    id: 'spr-04',
    projectId: 'proj-02',
    name: 'Apex Sprint 1 - Fleet API',
    status: 'Completed',
    startDate: '2026-05-10',
    endDate: '2026-05-24',
    targetPoints: 25,
    completedPoints: 25,
    daysRemaining: 0
  },
  {
    id: 'spr-05',
    projectId: 'proj-02',
    name: 'Apex Sprint 2 - Real-time Rendering',
    status: 'Active',
    startDate: '2026-05-25',
    endDate: '2026-06-12',
    targetPoints: 30,
    completedPoints: 18,
    daysRemaining: 0
  }
];

export const INITIAL_TASKS: Task[] = [
  // Zenith Core (proj-01), Sprint 3 (spr-03)
  {
    id: 'task-01',
    projectId: 'proj-01',
    sprintId: 'spr-03',
    epicId: 'epic-01-2',
    title: 'Implement Atomic Transaction Mutex Hooks',
    description: 'Ensure double-spend security by integrating distributed transactional locking metrics on high load DB tables.',
    status: 'In Progress',
    priority: 'Critical',
    type: 'Feature',
    storyPoints: 8,
    assigneeId: 'emp-06',
    dependencies: []
  },
  {
    id: 'task-02',
    projectId: 'proj-01',
    sprintId: 'spr-03',
    epicId: 'epic-01-2',
    title: 'Migrate Transaction Ledger Accounts schema',
    description: 'Rewrite the migration files using Knex queries for the core ledger database tables with indexes.',
    status: 'Done',
    priority: 'High',
    type: 'Feature',
    storyPoints: 5,
    assigneeId: 'emp-08',
    dependencies: [],
    cycleTimeDays: 4
  },
  {
    id: 'task-03',
    projectId: 'proj-01',
    sprintId: 'spr-03',
    epicId: 'epic-01-2',
    title: 'Integrate Token Exchange API with Sovereign',
    description: 'Establish standard gRPC TLS handshakes and packet verification pipelines to sovereign API.',
    status: 'QA',
    priority: 'High',
    type: 'Feature',
    storyPoints: 5,
    assigneeId: 'emp-08',
    dependencies: ['task-02']
  },
  {
    id: 'task-04',
    projectId: 'proj-01',
    sprintId: 'spr-03',
    epicId: 'epic-01-2',
    title: 'Deploy High-Volume Transaction Proxy API',
    description: 'Deploy transaction proxies on Kubernetes cluster with rigorous replica controls and failover charts.',
    status: 'Todo',
    priority: 'High',
    type: 'Feature',
    storyPoints: 8,
    assigneeId: 'emp-06',
    dependencies: ['task-03']
  },
  {
    id: 'task-05',
    projectId: 'proj-01',
    sprintId: 'spr-03',
    epicId: 'epic-01-2',
    title: 'Fix Race Condition in Multithread-Sync',
    description: 'Verify atomic state registers on concurrent lock calls. Memory leaks occasionally observed on high benchmark tests.',
    status: 'In Progress',
    priority: 'Critical',
    type: 'Bug',
    storyPoints: 5,
    assigneeId: 'emp-07',
    dependencies: []
  },
  {
    id: 'task-06',
    projectId: 'proj-01',
    sprintId: 'spr-03',
    epicId: 'epic-01-2',
    title: 'Design Regulatory Audit Dashboard UI',
    description: 'Build responsive admin interface tracking incoming trade confirmations with real-time feedback loops.',
    status: 'Backlog',
    priority: 'Medium',
    type: 'Feature',
    storyPoints: 3,
    assigneeId: undefined,
    dependencies: []
  },
  {
    id: 'task-07',
    projectId: 'proj-01',
    sprintId: 'spr-03',
    epicId: 'epic-01-1',
    title: 'Setup Indexed Data Migration Scripts',
    description: 'Wrote script pipeline pushing massive rows safely with multi-threading indices.',
    status: 'Done',
    priority: 'Low',
    type: 'Feature',
    storyPoints: 3,
    assigneeId: 'emp-06',
    dependencies: [],
    cycleTimeDays: 2
  }
];

export const INITIAL_ALLOCATIONS: ResourceAllocation[] = [
  { id: 'alloc-01', employeeId: 'emp-06', projectId: 'proj-01', allocatedHours: 35, roleInProject: 'Lead React Developer' },
  { id: 'alloc-02', employeeId: 'emp-08', projectId: 'proj-01', allocatedHours: 25, roleInProject: 'NestJS Architect' },
  { id: 'alloc-03', employeeId: 'emp-07', projectId: 'proj-01', allocatedHours: 30, roleInProject: 'Python API Developer' },
  
  // Over-allocation simulation: Jordan Finch (emp-06) is also allocated 15 hours on Apex SaaS proj-02
  // Total = 35 + 15 = 50 hours (exceeds 40 hours standard capacity standard limit) -> Overload alerts triggered
  { id: 'alloc-04', employeeId: 'emp-06', projectId: 'proj-02', allocatedHours: 15, roleInProject: 'Senior React Advisor' },
  { id: 'alloc-05', employeeId: 'emp-03', projectId: 'proj-01', allocatedHours: 20, roleInProject: 'Lead QA' },
  { id: 'alloc-06', employeeId: 'emp-11', projectId: 'proj-02', allocatedHours: 35, roleInProject: 'E2E Testing Head' }
];

export const INITIAL_TICKETS: Ticket[] = [
  {
    id: 'tkt-1001',
    title: 'URGENT: Production Ledger Timeout on API Endpoint /v2/transact',
    category: 'Bug',
    customerName: 'David Sterling',
    customerEmail: 'ops@zenithenterprise.com',
    createdAt: '2026-06-12T05:30:12Z',
    slaHours: 4,
    slaDeadline: '2026-06-12T09:30:12Z', // Threatening deadline remaining soon
    status: 'In Progress',
    assignedToId: 'emp-05',
    linkedProjectId: 'proj-01',
    isEscalated: false
  },
  {
    id: 'tkt-1002',
    title: 'Escalated SLA Breach: Apex Telemetry Webhook occasionally dropping headers',
    category: 'Issue',
    customerName: 'Rachel McAdams',
    customerEmail: 'rachel@apexlogistics.com',
    createdAt: '2026-06-11T12:00:00Z',
    slaHours: 12,
    slaDeadline: '2026-06-12T00:00:00Z', // Handled automatically. Already breached SLA
    status: 'Escalated',
    assignedToId: 'emp-05',
    linkedProjectId: 'proj-02',
    isEscalated: true,
    escalationReason: 'SLA timer elapsed without resolution. Priority raised to Emergency by Automations Engine.'
  },
  {
    id: 'tkt-1003',
    title: 'Request: License keys for 25 additional regional testing nodes',
    category: 'Request',
    customerName: 'Nate Harris',
    customerEmail: 'n.harris@horizontelecom.co.uk',
    createdAt: '2026-06-12T01:10:00Z',
    slaHours: 48,
    slaDeadline: '2026-06-14T01:10:00Z',
    status: 'Open',
    assignedToId: undefined,
    linkedProjectId: 'proj-03',
    isEscalated: false
  }
];

export const INITIAL_BUGS: Bug[] = [
  {
    id: 'bug-201',
    projectId: 'proj-01',
    taskId: 'task-05',
    title: 'Mutex deadlock in database pool when concurrent connection reaches 1500',
    severity: 'Critical',
    status: 'In Progress',
    reportedBy: 'Elena Rostova',
    createdAt: '2026-06-10T09:00:00Z',
    assignedToId: 'emp-07'
  },
  {
    id: 'bug-202',
    projectId: 'proj-01',
    title: 'UAT Sign-off Block: Currency precision rounded incorrectly on daily statements',
    severity: 'Major',
    status: 'Verified',
    reportedBy: 'David Sterling',
    createdAt: '2026-06-11T10:00:00Z',
    assignedToId: 'emp-08'
  },
  {
    id: 'bug-203',
    projectId: 'proj-02',
    title: 'Fleet Visualizer page map centers incorrectly on Firefox browser',
    severity: 'Minor',
    status: 'New',
    reportedBy: 'Sven Lindqvist',
    createdAt: '2026-06-12T02:00:00Z',
    assignedToId: undefined
  }
];

export const INITIAL_RELEASES: Release[] = [
  {
    id: 'rel-01',
    projectId: 'proj-01',
    version: 'v1.4.0',
    releaseDate: '2026-05-18',
    status: 'Deployed',
    clientApproverName: 'David Sterling',
    isClientSignOffObtained: true,
    githubCommitHash: '8cb3d7a8e7db9b8912e58a287a1',
    jenkinsBuildNumber: 'B-342',
    deploymentHistory: [
      { timestamp: '2026-05-15T10:00:00Z', action: 'Build Commenced', user: 'Elena Rostova', details: 'Triggered from Jenkins Webhook main branch push.' },
      { timestamp: '2026-05-15T10:12:00Z', action: 'QA Suite Executed', user: 'Sven Lindqvist', details: 'Passed 452 unit tests, 12 e2e workflows successfully.' },
      { timestamp: '2026-05-16T14:00:00Z', action: 'Client Sign-off Logging', user: 'David Sterling (Client)', details: 'Electronically approved Zenith staging environment.' },
      { timestamp: '2026-05-18T00:01:00Z', action: 'Production Deploy Success', user: 'Alex Mercer', details: 'Kubernetes pods cycled without packet drop.' }
    ]
  },
  {
    id: 'rel-02',
    projectId: 'proj-01',
    version: 'v1.5.0-rc1',
    releaseDate: '2026-06-20',
    status: 'QA Approved',
    clientApproverName: 'David Sterling',
    isClientSignOffObtained: false, // Core verification needed prior to deployment
    githubCommitHash: '1aef42bb390da8db38f902ac91',
    jenkinsBuildNumber: 'B-358',
    deploymentHistory: [
      { timestamp: '2026-06-08T09:00:00Z', action: 'Docker Image Build', user: 'Jordan Finch', details: 'Pushed image to Private Harbor Registry.' },
      { timestamp: '2026-06-10T15:30:00Z', action: 'QA Audited Pass', user: 'Elena Rostova', details: 'Completed stress and pentests. Blocked bugs fixed.' }
    ]
  }
];

export const INITIAL_CONTRACTS: Contract[] = [
  {
    id: 'con-301',
    clientId: 'cli-01',
    projectId: 'proj-01',
    title: 'Zenith Enterprise Integration & Support Contract',
    type: 'Service Agreement',
    value: 450000,
    status: 'Active',
    startDate: '2026-01-01',
    endDate: '2026-12-31'
  },
  {
    id: 'con-302',
    clientId: 'cli-02',
    projectId: 'proj-02',
    title: 'Enterprise Flow SaaS Cloud Licenses',
    type: 'SaaS Subscription',
    value: 60000, // SaaS annual licensing fees
    status: 'Active',
    startDate: '2026-03-01',
    endDate: '2027-02-28'
  },
  {
    id: 'con-303',
    clientId: 'cli-03',
    projectId: 'proj-03',
    title: 'Horizon Telecom Multi-Node Licensing Agreement',
    type: 'Custom Licenses',
    value: 120000,
    status: 'Draft',
    startDate: '2026-07-01',
    endDate: '2027-06-30'
  }
];

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: 'inv-401',
    clientId: 'cli-01',
    projectId: 'proj-01',
    invoiceNumber: 'INV-2026-089',
    amount: 150000,
    status: 'Paid',
    issueDate: '2026-02-01',
    dueDate: '2026-03-01'
  },
  {
    id: 'inv-402',
    clientId: 'cli-01',
    projectId: 'proj-01',
    invoiceNumber: 'INV-2026-258',
    amount: 150000,
    status: 'Sent',
    issueDate: '2026-06-01',
    dueDate: '2026-07-01'
  },
  {
    id: 'inv-403',
    clientId: 'cli-02',
    projectId: 'proj-02',
    invoiceNumber: 'INV-2026-192',
    amount: 20000,
    status: 'Paid',
    issueDate: '2026-03-10',
    dueDate: '2026-04-10'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-501',
    timestamp: '2026-06-12T03:00:20Z',
    userId: 'emp-04',
    userName: 'Sarah Jenkins',
    userRole: 'Sales Team',
    action: 'Lead Created',
    details: 'Drafted pipeline entry for Apex Logistics LLC. Triggered automated lookup for deduplication analysis.'
  },
  {
    id: 'log-502',
    timestamp: '2026-06-12T04:12:15Z',
    userId: 'emp-02',
    userName: 'Alex Mercer',
    userRole: 'Project Manager',
    action: 'Task Priority Overrode',
    details: 'Increased task-01 Priority to Critical due to Zenith core blockages.'
  },
  {
    id: 'log-503',
    timestamp: '2026-06-12T05:30:12Z',
    userId: 'system',
    userName: 'ERP Workflow Engine',
    userRole: 'Admin',
    action: 'Email Intake - Automated Ticket',
    details: 'Outlook parsed email regarding prod ledger timeout, mapped to ticket tkt-1001, assigned to support roster.'
  },
  {
    id: 'log-504',
    timestamp: '2026-06-12T05:45:00Z',
    userId: 'system',
    userName: 'ERP Workflow Engine',
    userRole: 'Admin',
    action: 'SLA Escalation Alert',
    details: 'Automatic check recognized overdue state for ticket tkt-1002. Dispatched warning and pushed status to Escalated.'
  }
];
