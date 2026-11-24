/**
 * Masar Studio & Admin Async Service Layer
 *
 * Wraps mock data in async service functions with simulated network latency
 * and an in-memory store. Switching to live .NET endpoints only requires
 * replacing these function bodies with `apiClient` calls.
 */

import {
  ORGANIZATIONS,
  UNIVERSITIES,
  STUDIO_MEMBERS,
  STUDIO_SESSIONS,
  STUDIO_TASKS,
  STUDIO_POCKETS,
  STUDIO_LEDGER,
  STUDIO_EXPENSES,
  STUDIO_APPLICANTS,
  ADMIN_VERIFICATION_QUEUE,
  MAP_PLACEMENTS,
  Organization,
  StudioMember,
  StudioSession,
  StudioTask,
  StudioPocket,
  StudioLedgerEntry,
  StudioExpenseRequest,
  StudioApplicant,
  AdminVerificationItem,
  BuildingPlacement,
} from '@/lib/data';
import { addMoney, subtractMoney } from '@/lib/money';

export interface StudioInvite {
  id: string;
  email: string;
  role: StudioMember['role'];
  track: string;
  invitedBy: string;
  sentAt: string;
  status: 'pending' | 'accepted' | 'revoked';
}

export interface EventRegistrant {
  id: string;
  name: string;
  university: string;
  ticketId: string;
  seat: string;
  status: 'confirmed' | 'attended';
  checkInTime?: string;
}

export interface AdminFeatureFlags {
  liveScanner: boolean;
  aiMatching: boolean;
  directTransfers: boolean;
}

export interface WalletData {
  pockets: StudioPocket[];
  ledger: StudioLedgerEntry[];
  expenses: StudioExpenseRequest[];
  isPeriodOpen: boolean;
}

export interface CreateActivityInput {
  name: string;
  nameAr: string;
  slug: string;
  universitySlug: string;
  category: string;
  description: string;
  descriptionAr: string;
}

export interface CreateInviteInput {
  email: string;
  role: StudioMember['role'];
  track: string;
}

export interface CreateSessionInput {
  topic: string;
  track: string;
  date: string;
  time: string;
  venue: string;
  expectedAttendees: number;
}

export interface CreateTaskInput {
  title: string;
  track: string;
  assigneeName: string;
  priority: 'high' | 'medium' | 'low';
  dueDate: string;
}

const delay = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));

// In-memory session stores seeded from static data
let activitiesStore: Organization[] = [...ORGANIZATIONS];
let membersStore: StudioMember[] = [...STUDIO_MEMBERS];
let invitesStore: StudioInvite[] = [
  {
    id: 'inv-1',
    email: 'hana.elmasry@eng.cu.edu.eg',
    role: 'Track Head',
    track: 'Web & Systems Track',
    invitedBy: 'Karim Khaled Abdelrahman',
    sentAt: '2026-11-20',
    status: 'pending',
  },
  {
    id: 'inv-2',
    email: 'mostafa.adel@eng.cu.edu.eg',
    role: 'Member',
    track: 'Logistics & Venue Operations',
    invitedBy: 'Karim Khaled Abdelrahman',
    sentAt: '2026-11-22',
    status: 'pending',
  },
];
let sessionsStore: StudioSession[] = [...STUDIO_SESSIONS];
const sessionRosterStore: Record<string, Record<string, 'present' | 'late' | 'absent'>> = {
  'ses-1': {
    'mem-1': 'present',
    'mem-2': 'present',
    'mem-3': 'present',
    'mem-4': 'late',
    'mem-5': 'present',
    'mem-6': 'absent',
  },
  'ses-2': {
    'mem-1': 'present',
    'mem-2': 'present',
    'mem-3': 'late',
    'mem-4': 'present',
    'mem-5': 'present',
    'mem-6': 'absent',
  },
};
let tasksStore: StudioTask[] = [...STUDIO_TASKS];
let applicantsStore: StudioApplicant[] = [...STUDIO_APPLICANTS];
let pocketsStore: StudioPocket[] = [...STUDIO_POCKETS];
let ledgerStore: StudioLedgerEntry[] = [...STUDIO_LEDGER];
let expensesStore: StudioExpenseRequest[] = [...STUDIO_EXPENSES];
let isPeriodOpenStore = true;
let registrantsStore: EventRegistrant[] = [
  {
    id: 'reg-1',
    name: 'Nour El-Din Mahmoud',
    university: 'Cairo University',
    ticketId: 'MSR-TKT-0941',
    seat: 'Zone A - Seat 12',
    status: 'confirmed',
  },
  {
    id: 'reg-2',
    name: 'Seif El-Din Osman',
    university: 'Ain Shams University',
    ticketId: 'MSR-TKT-1182',
    seat: 'Zone B - Seat 04',
    status: 'confirmed',
  },
  {
    id: 'reg-3',
    name: 'Laila Mostafa Radwan',
    university: 'AUC',
    ticketId: 'MSR-TKT-0419',
    seat: 'Zone A - Seat 22',
    status: 'attended',
    checkInTime: '10:14 AM',
  },
  {
    id: 'reg-4',
    name: 'Ahmed Hesham Galal',
    university: 'Cairo University',
    ticketId: 'MSR-TKT-2004',
    seat: 'Zone C - Seat 08',
    status: 'confirmed',
  },
];
let verificationQueueStore: AdminVerificationItem[] = [...ADMIN_VERIFICATION_QUEUE];
let placementsStore: BuildingPlacement[] = [...MAP_PLACEMENTS];
let adminFlagsStore: AdminFeatureFlags = {
  liveScanner: true,
  aiMatching: true,
  directTransfers: false,
};

// --- Activities (MEH-40) ---
export async function fetchActivities(): Promise<Organization[]> {
  await delay();
  return [...activitiesStore];
}

export async function createActivity(input: CreateActivityInput): Promise<Organization> {
  await delay(250);
  const normalizedSlug = input.slug.toLowerCase().replace(/[^a-z0-9-]/g, '-');
  if (activitiesStore.some((a) => a.slug === normalizedSlug)) {
    throw new Error('Activity slug already exists');
  }
  const uni = UNIVERSITIES.find((u) => u.slug === input.universitySlug) ?? UNIVERSITIES[0];
  const created: Organization = {
    slug: normalizedSlug,
    name: input.name,
    nameAr: input.nameAr,
    university: uni.name,
    universityAr: uni.nameAr,
    universitySlug: uni.slug,
    category: input.category,
    categoryAr: input.category,
    founded: new Date().getFullYear(),
    members: 1,
    eventsCount: 0,
    accreditationId: `MSR-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
    description: input.description,
    descriptionAr: input.descriptionAr,
    recruitmentOpen: true,
    leadership: [],
    initiatives: [],
    tracks: [
      {
        id: 'trk-core',
        name: 'Executive Board',
        nameAr: 'الهيئة العليا',
        description: 'Core governance and operations team.',
        descriptionAr: 'فريق الحوكمة والعمليات الأساسي.',
        lead: 'Activity President',
        leadAr: 'رئيس النشاط',
      },
    ],
    openRoles: [],
  };
  activitiesStore = [created, ...activitiesStore];
  return created;
}

// --- Members & Invites (MEH-41) ---
export async function fetchStudioMembers(activitySlug: string): Promise<StudioMember[]> {
  await delay();
  if (!activitySlug) return [];
  return [...membersStore];
}

export async function updateStudioMemberRole(
  _activitySlug: string,
  memberId: string,
  role: StudioMember['role'],
  track: string
): Promise<StudioMember> {
  await delay(150);
  const roleArMap: Record<StudioMember['role'], string> = {
    President: 'رئيس النشاط',
    'Vice-Chair': 'نائب الرئيس',
    Treasurer: 'أمين الصندوق',
    'HR Director': 'مسؤول الموارد البشرية',
    'Track Head': 'مسؤول مسار',
    Member: 'عضو نشط',
  };
  let updated: StudioMember | undefined;
  membersStore = membersStore.map((m) => {
    if (m.id === memberId) {
      updated = { ...m, role, roleAr: roleArMap[role], track };
      return updated;
    }
    return m;
  });
  if (!updated) throw new Error('Member not found');
  return updated;
}

export async function fetchStudioInvites(activitySlug: string): Promise<StudioInvite[]> {
  await delay();
  if (!activitySlug) return [];
  return [...invitesStore];
}

export async function createStudioInvite(
  _activitySlug: string,
  input: CreateInviteInput
): Promise<StudioInvite> {
  await delay(180);
  const newInvite: StudioInvite = {
    id: `inv-${Date.now()}`,
    email: input.email.trim().toLowerCase(),
    role: input.role,
    track: input.track,
    invitedBy: 'Karim Khaled Abdelrahman',
    sentAt: new Date().toISOString().slice(0, 10),
    status: 'pending',
  };
  invitesStore = [newInvite, ...invitesStore];
  return newInvite;
}

export async function revokeStudioInvite(
  _activitySlug: string,
  inviteId: string
): Promise<void> {
  await delay(120);
  invitesStore = invitesStore.map((inv) =>
    inv.id === inviteId ? { ...inv, status: 'revoked' } : inv
  );
}

// --- Sessions & QR Attendance (MEH-42) ---
export async function fetchStudioSessions(activitySlug: string): Promise<StudioSession[]> {
  await delay();
  if (!activitySlug) return [];
  return [...sessionsStore];
}

export async function createStudioSession(
  _activitySlug: string,
  input: CreateSessionInput
): Promise<StudioSession> {
  await delay(180);
  const newSes: StudioSession = {
    id: `ses-${Date.now()}`,
    topic: input.topic,
    topicAr: input.topic,
    track: input.track,
    trackAr: input.track,
    date: input.date,
    time: input.time,
    venue: input.venue,
    expectedAttendees: input.expectedAttendees,
    presentCount: 0,
    lateCount: 0,
    absentCount: 0,
    status: 'scheduled',
    qrPayload: `https://masar.edu/attend/ses-${Date.now()}`,
  };
  sessionsStore = [newSes, ...sessionsStore];
  sessionRosterStore[newSes.id] = {};
  return newSes;
}

export async function fetchSessionRoster(
  _activitySlug: string,
  sessionId: string
): Promise<Record<string, 'present' | 'late' | 'absent'>> {
  await delay(80);
  return { ...(sessionRosterStore[sessionId] ?? {}) };
}

export async function updateSessionAttendance(
  _activitySlug: string,
  sessionId: string,
  memberId: string,
  status: 'present' | 'late' | 'absent'
): Promise<Record<string, 'present' | 'late' | 'absent'>> {
  await delay(80);
  const current = sessionRosterStore[sessionId] ?? {};
  const next = { ...current, [memberId]: status };
  sessionRosterStore[sessionId] = next;
  return next;
}

export async function scanSessionAttendanceCode(
  _activitySlug: string,
  sessionId: string,
  rawCode: string
): Promise<{ member: StudioMember; status: 'present' | 'already' }> {
  await delay(150);
  const normalized = rawCode.trim().toLowerCase();
  // Match by studentId, member id, or MASAR:mem-id payload
  const member = membersStore.find(
    (m) =>
      m.studentId.toLowerCase() === normalized ||
      m.id.toLowerCase() === normalized ||
      normalized.includes(m.studentId.toLowerCase()) ||
      normalized.includes(m.id.toLowerCase())
  );
  if (!member) {
    throw new Error('UNRECOGNIZED_ATTENDEE_CODE');
  }
  const current = sessionRosterStore[sessionId] ?? {};
  if (current[member.id] === 'present') {
    return { member, status: 'already' };
  }
  sessionRosterStore[sessionId] = { ...current, [member.id]: 'present' };
  return { member, status: 'present' };
}

// --- Tasks ---
export async function fetchStudioTasks(activitySlug: string): Promise<StudioTask[]> {
  await delay();
  if (!activitySlug) return [];
  return [...tasksStore];
}

export async function createStudioTask(
  _activitySlug: string,
  input: CreateTaskInput
): Promise<StudioTask> {
  await delay(150);
  const newTask: StudioTask = {
    id: `task-${Date.now()}`,
    title: input.title,
    titleAr: input.title,
    track: input.track,
    trackAr: input.track,
    status: 'backlog',
    priority: input.priority,
    assigneeName: input.assigneeName,
    dueDate: input.dueDate,
    isOverdue: false,
  };
  tasksStore = [newTask, ...tasksStore];
  return newTask;
}

export async function updateStudioTaskStatus(
  _activitySlug: string,
  taskId: string,
  status: StudioTask['status']
): Promise<StudioTask> {
  await delay(100);
  let updated: StudioTask | undefined;
  tasksStore = tasksStore.map((tk) => {
    if (tk.id === taskId) {
      updated = { ...tk, status };
      return updated;
    }
    return tk;
  });
  if (!updated) throw new Error('Task not found');
  return updated;
}

// --- Events & Ticket Check-in ---
export async function fetchEventRegistrants(
  activitySlug: string,
  eventId: string
): Promise<EventRegistrant[]> {
  await delay();
  if (!activitySlug || !eventId) return [];
  return [...registrantsStore];
}

export async function checkInEventTicket(
  _activitySlug: string,
  _eventId: string,
  ticketId: string
): Promise<{ status: 'success' | 'already' | 'invalid'; attendee?: EventRegistrant }> {
  await delay(140);
  const normalized = ticketId.trim().toUpperCase();
  const found = registrantsStore.find((r) => r.ticketId.toUpperCase() === normalized);
  if (!found) {
    return { status: 'invalid' };
  }
  if (found.status === 'attended') {
    return { status: 'already', attendee: found };
  }
  const updated: EventRegistrant = {
    ...found,
    status: 'attended',
    checkInTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
  registrantsStore = registrantsStore.map((r) => (r.id === found.id ? updated : r));
  return { status: 'success', attendee: updated };
}

// --- Recruitment ---
export async function fetchStudioApplicants(activitySlug: string): Promise<StudioApplicant[]> {
  await delay();
  if (!activitySlug) return [];
  return [...applicantsStore];
}

export async function updateApplicantStage(
  _activitySlug: string,
  applicantId: string,
  stage: StudioApplicant['stage']
): Promise<StudioApplicant> {
  await delay(120);
  let updated: StudioApplicant | undefined;
  applicantsStore = applicantsStore.map((a) => {
    if (a.id === applicantId) {
      updated = { ...a, stage };
      return updated;
    }
    return a;
  });
  if (!updated) throw new Error('Applicant not found');
  return updated;
}

// --- Wallet & Double-Entry Ledger ---
export async function fetchWalletData(activitySlug: string): Promise<WalletData> {
  await delay();
  if (!activitySlug) {
    return { pockets: [], ledger: [], expenses: [], isPeriodOpen: true };
  }
  return {
    pockets: [...pocketsStore],
    ledger: [...ledgerStore],
    expenses: [...expensesStore],
    isPeriodOpen: isPeriodOpenStore,
  };
}

export async function recordWalletIncome(
  _activitySlug: string,
  input: { pocketId: string; amountMinor: number; description: string }
): Promise<WalletData> {
  await delay(160);
  if (!isPeriodOpenStore) throw new Error('Accounting period is closed');
  const txId = `TX-${(ledgerStore.length + 1).toString().padStart(4, '0')}`;
  const grpId = `GRP-${Date.now().toString().slice(-4)}`;
  const newEntry: StudioLedgerEntry = {
    id: txId,
    groupId: grpId,
    timestamp: `${new Date().toISOString().slice(0, 16).replace('T', ' ')} (Africa/Cairo)`,
    pocketId: input.pocketId,
    entryType: 'credit',
    amountMinor: input.amountMinor,
    description: input.description || 'Recorded Sponsor / InstaPay Income',
    descriptionAr: input.description || 'إيداع إيراد / رعاية مالية',
    status: 'posted',
  };
  ledgerStore = [newEntry, ...ledgerStore];
  pocketsStore = pocketsStore.map((p) =>
    p.id === input.pocketId
      ? {
          ...p,
          receivedMinor: addMoney(p.receivedMinor, input.amountMinor),
        }
      : p
  );
  return fetchWalletData(_activitySlug);
}

export async function transferWalletPocket(
  _activitySlug: string,
  input: { sourceId: string; destId: string; amountMinor: number }
): Promise<WalletData> {
  await delay(160);
  if (!isPeriodOpenStore) throw new Error('Accounting period is closed');
  const grpId = `TRF-${Date.now().toString().slice(-4)}`;
  const ts = `${new Date().toISOString().slice(0, 16).replace('T', ' ')} (Africa/Cairo)`;
  const debitEntry: StudioLedgerEntry = {
    id: `TX-${(ledgerStore.length + 1).toString().padStart(4, '0')}`,
    groupId: grpId,
    timestamp: ts,
    pocketId: input.sourceId,
    entryType: 'debit',
    amountMinor: input.amountMinor,
    description: `Transfer to ${input.destId}`,
    descriptionAr: `تحويل مالي إلى جيب ${input.destId}`,
    status: 'posted',
  };
  const creditEntry: StudioLedgerEntry = {
    id: `TX-${(ledgerStore.length + 2).toString().padStart(4, '0')}`,
    groupId: grpId,
    timestamp: ts,
    pocketId: input.destId,
    entryType: 'credit',
    amountMinor: input.amountMinor,
    description: `Transfer from ${input.sourceId}`,
    descriptionAr: `تحويل مالي وارد من جيب ${input.sourceId}`,
    status: 'posted',
  };
  ledgerStore = [creditEntry, debitEntry, ...ledgerStore];
  pocketsStore = pocketsStore.map((p) => {
    if (p.id === input.sourceId) {
      return {
        ...p,
        spentMinor: addMoney(p.spentMinor, input.amountMinor),
      };
    }
    if (p.id === input.destId) {
      return {
        ...p,
        receivedMinor: addMoney(p.receivedMinor, input.amountMinor),
      };
    }
    return p;
  });
  return fetchWalletData(_activitySlug);
}

export async function submitWalletExpense(
  _activitySlug: string,
  input: { title: string; pocketId: string; category: string; amountMinor: number }
): Promise<WalletData> {
  await delay(160);
  if (!isPeriodOpenStore) throw new Error('Accounting period is closed');
  const newReq: StudioExpenseRequest = {
    id: `exp-${Date.now()}`,
    title: input.title,
    titleAr: input.title,
    amountMinor: input.amountMinor,
    requesterId: 'mem-1',
    requesterName: 'Karim Khaled Abdelrahman',
    pocketId: input.pocketId,
    category: input.category,
    currentStep: 'submitted',
    requiresDualApproval: input.amountMinor > 500000,
    trackHeadApproved: false,
    treasurerApproved: false,
  };
  expensesStore = [newReq, ...expensesStore];
  pocketsStore = pocketsStore.map((p) =>
    p.id === input.pocketId
      ? {
          ...p,
          committedMinor: addMoney(p.committedMinor, input.amountMinor),
        }
      : p
  );
  return fetchWalletData(_activitySlug);
}

export async function approveWalletExpense(
  _activitySlug: string,
  expenseId: string
): Promise<WalletData> {
  await delay(140);
  if (!isPeriodOpenStore) throw new Error('Accounting period is closed');
  const target = expensesStore.find((e) => e.id === expenseId);
  if (!target) throw new Error('Expense not found');

  expensesStore = expensesStore.map((e) => {
    if (e.id !== expenseId) return e;
    if (e.currentStep === 'submitted') {
      return { ...e, currentStep: 'track_head', trackHeadApproved: true };
    }
    if (e.currentStep === 'track_head') {
      return { ...e, currentStep: 'treasurer', treasurerApproved: true };
    }
    if (e.currentStep === 'treasurer') {
      return { ...e, currentStep: 'paid' };
    }
    return e;
  });

  if (target.currentStep === 'treasurer') {
    pocketsStore = pocketsStore.map((p) =>
      p.id === target.pocketId
        ? {
            ...p,
            committedMinor: subtractMoney(p.committedMinor, target.amountMinor),
            spentMinor: addMoney(p.spentMinor, target.amountMinor),
          }
        : p
    );
    const txId = `TX-${(ledgerStore.length + 1).toString().padStart(4, '0')}`;
    ledgerStore = [
      {
        id: txId,
        groupId: `EXP-${target.id.slice(-4)}`,
        timestamp: `${new Date().toISOString().slice(0, 16).replace('T', ' ')} (Africa/Cairo)`,
        pocketId: target.pocketId,
        entryType: 'debit',
        amountMinor: target.amountMinor,
        description: `Payout: ${target.title}`,
        descriptionAr: `صرف مالي: ${target.titleAr}`,
        status: 'posted',
      },
      ...ledgerStore,
    ];
  }
  return fetchWalletData(_activitySlug);
}

export async function reverseWalletLedgerEntry(
  _activitySlug: string,
  entryId: string
): Promise<WalletData> {
  await delay(150);
  if (!isPeriodOpenStore) throw new Error('Accounting period is closed');
  const entry = ledgerStore.find((e) => e.id === entryId);
  if (!entry || entry.status === 'reversed') throw new Error('Cannot reverse entry');

  const reversalEntry: StudioLedgerEntry = {
    id: `REV-${(ledgerStore.length + 1).toString().padStart(4, '0')}`,
    groupId: entry.groupId,
    timestamp: `${new Date().toISOString().slice(0, 16).replace('T', ' ')} (Africa/Cairo)`,
    pocketId: entry.pocketId,
    entryType: entry.entryType === 'debit' ? 'credit' : 'debit',
    amountMinor: entry.amountMinor,
    description: `Reversal of ${entry.id}: ${entry.description}`,
    descriptionAr: `قيد عكسي لتسوية ${entry.id}: ${entry.descriptionAr}`,
    status: 'posted',
    reversalOfId: entry.id,
  };
  ledgerStore = [
    reversalEntry,
    ...ledgerStore.map((l) => (l.id === entry.id ? { ...l, status: 'reversed' as const } : l)),
  ];
  return fetchWalletData(_activitySlug);
}

export async function toggleWalletPeriod(
  _activitySlug: string,
  isOpen: boolean
): Promise<WalletData> {
  await delay(120);
  isPeriodOpenStore = isOpen;
  return fetchWalletData(_activitySlug);
}

// --- Admin ---
export async function fetchAdminData(): Promise<{
  queue: AdminVerificationItem[];
  placements: BuildingPlacement[];
  flags: AdminFeatureFlags;
}> {
  await delay();
  return {
    queue: [...verificationQueueStore],
    placements: [...placementsStore],
    flags: { ...adminFlagsStore },
  };
}

export async function updateAdminVerification(
  id: string,
  status: 'approved' | 'rejected'
): Promise<AdminVerificationItem[]> {
  await delay(150);
  verificationQueueStore = verificationQueueStore.map((item) =>
    item.id === id ? { ...item, status } : item
  );
  return [...verificationQueueStore];
}

export async function updateAdminFeatureFlags(
  flags: AdminFeatureFlags
): Promise<AdminFeatureFlags> {
  await delay(100);
  adminFlagsStore = { ...flags };
  return { ...adminFlagsStore };
}

export async function saveAdminMapPlacement(
  placement: BuildingPlacement
): Promise<BuildingPlacement[]> {
  await delay(140);
  placementsStore = placementsStore.map((p) => (p.id === placement.id ? placement : p));
  return [...placementsStore];
}
