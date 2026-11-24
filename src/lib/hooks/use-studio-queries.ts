'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  fetchActivities,
  createActivity,
  fetchStudioMembers,
  updateStudioMemberRole,
  fetchStudioInvites,
  createStudioInvite,
  revokeStudioInvite,
  fetchStudioSessions,
  createStudioSession,
  fetchSessionRoster,
  updateSessionAttendance,
  scanSessionAttendanceCode,
  fetchStudioTasks,
  createStudioTask,
  updateStudioTaskStatus,
  fetchEventRegistrants,
  checkInEventTicket,
  fetchStudioApplicants,
  updateApplicantStage,
  fetchWalletData,
  recordWalletIncome,
  transferWalletPocket,
  submitWalletExpense,
  approveWalletExpense,
  reverseWalletLedgerEntry,
  toggleWalletPeriod,
  fetchAdminData,
  updateAdminVerification,
  updateAdminFeatureFlags,
  saveAdminMapPlacement,
  CreateActivityInput,
  CreateInviteInput,
  CreateSessionInput,
  CreateTaskInput,
  AdminFeatureFlags,
} from '@/lib/services/studio-service';
import {
  Organization,
  StudioMember,
  StudioSession,
  StudioTask,
  StudioApplicant,
  BuildingPlacement,
} from '@/lib/data';

export const studioQueryKeys = {
  activities: ['activities'] as const,
  members: (slug: string) => ['studio', slug, 'members'] as const,
  invites: (slug: string) => ['studio', slug, 'invites'] as const,
  sessions: (slug: string) => ['studio', slug, 'sessions'] as const,
  sessionRoster: (slug: string, sessionId: string) =>
    ['studio', slug, 'sessions', sessionId, 'roster'] as const,
  tasks: (slug: string) => ['studio', slug, 'tasks'] as const,
  eventRegistrants: (slug: string, eventId: string) =>
    ['studio', slug, 'events', eventId, 'registrants'] as const,
  applicants: (slug: string) => ['studio', slug, 'applicants'] as const,
  wallet: (slug: string) => ['studio', slug, 'wallet'] as const,
  admin: ['admin', 'portal'] as const,
};

// --- Activities (MEH-40) ---
export function useActivitiesQuery(initialData?: Organization[]) {
  return useQuery({
    queryKey: studioQueryKeys.activities,
    queryFn: fetchActivities,
    initialData,
  });
}

export function useCreateActivityMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateActivityInput) => createActivity(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studioQueryKeys.activities });
    },
  });
}

// --- Members & Invites (MEH-41) ---
export function useStudioMembersQuery(activitySlug: string, initialData?: StudioMember[]) {
  return useQuery({
    queryKey: studioQueryKeys.members(activitySlug),
    queryFn: () => fetchStudioMembers(activitySlug),
    initialData,
  });
}

export function useUpdateMemberRoleMutation(activitySlug: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (vars: { memberId: string; role: StudioMember['role']; track: string }) =>
      updateStudioMemberRole(activitySlug, vars.memberId, vars.role, vars.track),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studioQueryKeys.members(activitySlug) });
    },
  });
}

export function useStudioInvitesQuery(activitySlug: string) {
  return useQuery({
    queryKey: studioQueryKeys.invites(activitySlug),
    queryFn: () => fetchStudioInvites(activitySlug),
  });
}

export function useCreateInviteMutation(activitySlug: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateInviteInput) => createStudioInvite(activitySlug, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studioQueryKeys.invites(activitySlug) });
    },
  });
}

export function useRevokeInviteMutation(activitySlug: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (inviteId: string) => revokeStudioInvite(activitySlug, inviteId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studioQueryKeys.invites(activitySlug) });
    },
  });
}

// --- Sessions & QR Attendance (MEH-42) ---
export function useStudioSessionsQuery(activitySlug: string, initialData?: StudioSession[]) {
  return useQuery({
    queryKey: studioQueryKeys.sessions(activitySlug),
    queryFn: () => fetchStudioSessions(activitySlug),
    initialData,
  });
}

export function useCreateSessionMutation(activitySlug: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateSessionInput) => createStudioSession(activitySlug, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studioQueryKeys.sessions(activitySlug) });
    },
  });
}

export function useSessionRosterQuery(activitySlug: string, sessionId: string) {
  return useQuery({
    queryKey: studioQueryKeys.sessionRoster(activitySlug, sessionId),
    queryFn: () => fetchSessionRoster(activitySlug, sessionId),
    enabled: Boolean(sessionId),
  });
}

export function useMarkSessionAttendanceMutation(activitySlug: string, sessionId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (vars: { memberId: string; status: 'present' | 'late' | 'absent' }) =>
      updateSessionAttendance(activitySlug, sessionId, vars.memberId, vars.status),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: studioQueryKeys.sessionRoster(activitySlug, sessionId),
      });
    },
  });
}

export function useScanSessionAttendanceMutation(activitySlug: string, sessionId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (rawCode: string) =>
      scanSessionAttendanceCode(activitySlug, sessionId, rawCode),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: studioQueryKeys.sessionRoster(activitySlug, sessionId),
      });
    },
  });
}

// --- Tasks ---
export function useStudioTasksQuery(activitySlug: string, initialData?: StudioTask[]) {
  return useQuery({
    queryKey: studioQueryKeys.tasks(activitySlug),
    queryFn: () => fetchStudioTasks(activitySlug),
    initialData,
  });
}

export function useCreateTaskMutation(activitySlug: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateTaskInput) => createStudioTask(activitySlug, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studioQueryKeys.tasks(activitySlug) });
    },
  });
}

export function useUpdateTaskStatusMutation(activitySlug: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (vars: { taskId: string; status: StudioTask['status'] }) =>
      updateStudioTaskStatus(activitySlug, vars.taskId, vars.status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studioQueryKeys.tasks(activitySlug) });
    },
  });
}

// --- Events & Ticket Check-in ---
export function useEventRegistrantsQuery(activitySlug: string, eventId: string) {
  return useQuery({
    queryKey: studioQueryKeys.eventRegistrants(activitySlug, eventId),
    queryFn: () => fetchEventRegistrants(activitySlug, eventId),
    enabled: Boolean(eventId),
  });
}

export function useCheckInTicketMutation(activitySlug: string, eventId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (ticketId: string) => checkInEventTicket(activitySlug, eventId, ticketId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: studioQueryKeys.eventRegistrants(activitySlug, eventId),
      });
    },
  });
}

// --- Recruitment ---
export function useStudioApplicantsQuery(
  activitySlug: string,
  initialData?: StudioApplicant[]
) {
  return useQuery({
    queryKey: studioQueryKeys.applicants(activitySlug),
    queryFn: () => fetchStudioApplicants(activitySlug),
    initialData,
  });
}

export function useUpdateApplicantStageMutation(activitySlug: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (vars: { applicantId: string; stage: StudioApplicant['stage'] }) =>
      updateApplicantStage(activitySlug, vars.applicantId, vars.stage),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studioQueryKeys.applicants(activitySlug) });
    },
  });
}

// --- Wallet ---
export function useWalletQuery(activitySlug: string) {
  return useQuery({
    queryKey: studioQueryKeys.wallet(activitySlug),
    queryFn: () => fetchWalletData(activitySlug),
  });
}

export function useRecordIncomeMutation(activitySlug: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: { pocketId: string; amountMinor: number; description: string }) =>
      recordWalletIncome(activitySlug, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studioQueryKeys.wallet(activitySlug) });
    },
  });
}

export function useTransferPocketMutation(activitySlug: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: { sourceId: string; destId: string; amountMinor: number }) =>
      transferWalletPocket(activitySlug, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studioQueryKeys.wallet(activitySlug) });
    },
  });
}

export function useSubmitExpenseMutation(activitySlug: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: {
      title: string;
      pocketId: string;
      category: string;
      amountMinor: number;
    }) => submitWalletExpense(activitySlug, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studioQueryKeys.wallet(activitySlug) });
    },
  });
}

export function useApproveExpenseMutation(activitySlug: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (expenseId: string) => approveWalletExpense(activitySlug, expenseId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studioQueryKeys.wallet(activitySlug) });
    },
  });
}

export function useReverseLedgerMutation(activitySlug: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (entryId: string) => reverseWalletLedgerEntry(activitySlug, entryId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studioQueryKeys.wallet(activitySlug) });
    },
  });
}

export function useTogglePeriodMutation(activitySlug: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (isOpen: boolean) => toggleWalletPeriod(activitySlug, isOpen),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studioQueryKeys.wallet(activitySlug) });
    },
  });
}

// --- Admin ---
export function useAdminPortalQuery() {
  return useQuery({
    queryKey: studioQueryKeys.admin,
    queryFn: fetchAdminData,
  });
}

export function useAdminVerificationMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (vars: { id: string; status: 'approved' | 'rejected' }) =>
      updateAdminVerification(vars.id, vars.status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studioQueryKeys.admin });
    },
  });
}

export function useAdminFlagsMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (flags: AdminFeatureFlags) => updateAdminFeatureFlags(flags),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studioQueryKeys.admin });
    },
  });
}

export function useAdminPlacementMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (placement: BuildingPlacement) => saveAdminMapPlacement(placement),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: studioQueryKeys.admin });
    },
  });
}
