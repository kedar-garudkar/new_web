export type UserRole =
  | 'Admin'
  | 'Sales Team'
  | 'Marketing Team'
  | 'Project Manager'
  | 'Developer'
  | 'QA Engineer'
  | 'Support Team'
  | 'Finance Team'
  | 'HR Team'
  | 'Management';

export type NavItem =
  | 'executive'
  | 'crm'
  | 'delivery'
  | 'resources'
  | 'support'
  | 'qa-releases'
  | 'finance'
  | 'hr';

export type Department =
  | 'Sales & Marketing'
  | 'Project Delivery'
  | 'QA & Testing'
  | 'Support'
  | 'Finance & Accounts'
  | 'HR'
  | 'Management';

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: Department;
  skills: string[];
  capacityHours: number; // e.g., 40
  avatar: string;
  performanceScore: number; // 1 to 5
  joinedDate: string;
  activeProjectsCount: number;
}

export interface Client {
  id: string;
  name: string;
  industry: string;
  contactPerson: string;
  email: string;
  phone: string;
  accountManagerId: string;
}

export type LeadPipelineStage =
  | 'Lead'
  | 'Qualification'
  | 'Meeting/Demo'
  | 'Requirement Gathering'
  | 'Proposal'
  | 'Negotiation'
  | 'Approval'
  | 'Contract'
  | 'Order';

export interface Lead {
  id: string;
  clientId?: string;
  companyName: string;
  contactName: string;
  email: string;
  stage: LeadPipelineStage;
  estimatedValue: number;
  confidence: number; // 0 to 100 percentage
  salesRepId: string;
  createdAt: string;
  lastActivityDate: string;
  numActivities: number;
  duplicateChecked: boolean;
  notes: string;
}

export type ProjectStatus = 'Planning' | 'Active' | 'On Hold' | 'Completed';

export interface Epic {
  id: string;
  title: string;
  description: string;
  status: 'Not Started' | 'In Progress' | 'Completed';
}

export interface Project {
  id: string;
  name: string;
  clientId: string;
  status: ProjectStatus;
  startDate: string;
  endDate: string;
  budget: number;
  costEstimate: number;
  riskRating: 'Low' | 'Medium' | 'High';
  riskPredictionReason?: string;
  description: string;
  epics: Epic[];
}

export type SprintStatus = 'Future' | 'Active' | 'Completed';

export interface Sprint {
  id: string;
  projectId: string;
  name: string;
  status: SprintStatus;
  startDate: string;
  endDate: string;
  targetPoints: number;
  completedPoints: number;
  daysRemaining: number;
}

export type TaskStatus = 'Backlog' | 'Todo' | 'In Progress' | 'QA' | 'Done';
export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Critical';
export type TaskType = 'Feature' | 'Bug' | 'Chore';

export interface Task {
  id: string;
  projectId: string;
  sprintId?: string;
  epicId?: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  type: TaskType;
  storyPoints: number;
  assigneeId?: string;
  dependencies: string[]; // List of Task IDs
  cycleTimeDays?: number; // Calculated once Done
}

export interface ResourceAllocation {
  id: string;
  employeeId: string;
  projectId: string;
  allocatedHours: number; // Hours per week allocated
  roleInProject: string;
}

export type TicketCategory = 'Bug' | 'Issue' | 'Request';
export type TicketStatus = 'Open' | 'In Progress' | 'Resolved' | 'Escalated';

export interface Ticket {
  id: string;
  title: string;
  category: TicketCategory;
  customerName: string;
  customerEmail: string;
  createdAt: string;
  slaHours: number;
  slaDeadline: string; // ISO DateTime
  status: TicketStatus;
  assignedToId?: string;
  linkedProjectId?: string;
  linkedReleaseId?: string;
  isEscalated: boolean;
  escalationReason?: string;
}

export type BugSeverity = 'Minor' | 'Major' | 'Critical';
export type BugStatus = 'New' | 'Verified' | 'In Progress' | 'Retesting' | 'Closed';

export interface Bug {
  id: string;
  projectId: string;
  taskId?: string;
  title: string;
  severity: BugSeverity;
  status: BugStatus;
  reportedBy: string;
  createdAt: string;
  resolvedAt?: string;
  assignedToId?: string;
}

export type ReleaseStatus = 'Draft' | 'QA Approved' | 'Client UAT Sign-off' | 'Deployed';

export interface ReleaseLog {
  timestamp: string;
  action: string;
  user: string;
  details: string;
}

export interface Release {
  id: string;
  projectId: string;
  version: string;
  releaseDate: string;
  status: ReleaseStatus;
  clientApproverName: string;
  isClientSignOffObtained: boolean;
  deploymentHistory: ReleaseLog[];
  githubCommitHash?: string;
  jenkinsBuildNumber?: string;
}

export interface Contract {
  id: string;
  clientId: string;
  projectId?: string;
  title: string;
  type: 'SaaS Subscription' | 'Service Agreement' | 'Custom Licenses';
  value: number;
  status: 'Draft' | 'Active' | 'Expired';
  startDate: string;
  endDate: string;
}

export interface Invoice {
  id: string;
  clientId: string;
  projectId?: string;
  invoiceNumber: string;
  amount: number;
  status: 'Draft' | 'Sent' | 'Paid' | 'Overdue';
  issueDate: string;
  dueDate: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: string;
  details: string;
}
