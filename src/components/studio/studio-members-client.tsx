'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Organization, StudioMember } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { EmptyState } from '@/components/ui/empty-state';
import {
  Search,
  Plus,
  Edit2,
  X,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface StudioMembersClientProps {
  activity: Organization;
  initialMembers: StudioMember[];
}

export function StudioMembersClient({
  activity,
  initialMembers,
}: StudioMembersClientProps) {
  const t = useTranslations('studioMembers');
  const locale = useLocale();

  const [members, setMembers] = React.useState<StudioMember[]>(initialMembers);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedTrack, setSelectedTrack] = React.useState('all');
  const [selectedRole, setSelectedRole] = React.useState('all');
  const [selectedStatus, setSelectedStatus] = React.useState('all');

  // Edit Role Modal State
  const [editingMember, setEditingMember] = React.useState<StudioMember | null>(null);
  const [editRole, setEditRole] = React.useState<StudioMember['role']>('Member');
  const [editTrack, setEditTrack] = React.useState('');

  // Extract distinct tracks
  const tracks = React.useMemo(() => {
    const set = new Set<string>();
    members.forEach((m) => set.add(m.track));
    return Array.from(set);
  }, [members]);

  // Filtered members list
  const filteredMembers = React.useMemo(() => {
    return members.filter((m) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName =
          m.name.toLowerCase().includes(q) || m.nameAr.includes(q);
        const matchesId = m.studentId.includes(q);
        const matchesTrack = m.track.toLowerCase().includes(q);
        if (!matchesName && !matchesId && !matchesTrack) return false;
      }

      if (selectedTrack !== 'all' && m.track !== selectedTrack) {
        return false;
      }

      if (selectedRole !== 'all' && m.role !== selectedRole) {
        return false;
      }

      if (selectedStatus !== 'all' && m.status !== selectedStatus) {
        return false;
      }

      return true;
    });
  }, [members, searchQuery, selectedTrack, selectedRole, selectedStatus]);

  const handleOpenEdit = (member: StudioMember) => {
    setEditingMember(member);
    setEditRole(member.role);
    setEditTrack(member.track);
  };

  const handleSaveRole = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember) return;

    setMembers((prev) =>
      prev.map((m) =>
        m.id === editingMember.id
          ? {
              ...m,
              role: editRole,
              roleAr:
                editRole === 'President'
                  ? 'رئيس النشاط'
                  : editRole === 'Vice-Chair'
                  ? 'نائب الرئيس'
                  : editRole === 'Treasurer'
                  ? 'أمين الصندوق'
                  : editRole === 'HR Director'
                  ? 'مسؤول الموارد البشرية'
                  : editRole === 'Track Head'
                  ? 'مسؤول مسار'
                  : 'عضو نشط',
              track: editTrack,
            }
          : m
      )
    );
    setEditingMember(null);
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
        <div>
          <h1 className="font-display text-xl md:text-2xl font-bold text-ink">
            {t('title')}
          </h1>
          <p className="text-xs md:text-sm text-ink-soft mt-0.5">
            {locale === 'ar' ? activity.nameAr : activity.name} &bull; {t('subtitle')}
          </p>
        </div>

        <Button variant="default" size="sm" className="h-9 min-h-[36px]">
          <Plus className="size-3.5 stroke-[1.5] me-1.5" />
          {t('addMember')}
        </Button>
      </div>

      {/* Linear Search & Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center gap-2.5">
        <div className="relative flex-1">
          <Search className="size-3.5 stroke-[1.5] absolute start-3 top-1/2 -translate-y-1/2 text-ink-soft pointer-events-none" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="h-9 ps-8 text-xs bg-surface border-line"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Track Filter */}
          <select
            value={selectedTrack}
            onChange={(e) => setSelectedTrack(e.target.value)}
            className="h-9 px-2.5 rounded-[8px] border border-line bg-surface text-xs text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <option value="all">{t('filterTrack')}</option>
            {tracks.map((tr) => (
              <option key={tr} value={tr}>
                {tr}
              </option>
            ))}
          </select>

          {/* Role Filter */}
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="h-9 px-2.5 rounded-[8px] border border-line bg-surface text-xs text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <option value="all">{t('filterRole')}</option>
            <option value="President">{t('rolePresident')}</option>
            <option value="Vice-Chair">{t('roleViceChair')}</option>
            <option value="Treasurer">{t('roleTreasurer')}</option>
            <option value="HR Director">{t('roleHrHead')}</option>
            <option value="Track Head">{t('roleTrackHead')}</option>
            <option value="Member">{t('roleMember')}</option>
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="h-9 px-2.5 rounded-[8px] border border-line bg-surface text-xs text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <option value="all">{t('filterStatus')}</option>
            <option value="active">{t('statusActive')}</option>
            <option value="suspended">{t('statusSuspended')}</option>
            <option value="alumni">{t('statusAlumni')}</option>
          </select>
        </div>
      </div>

      {/* Members Table (Linear Density) */}
      {filteredMembers.length === 0 ? (
        <EmptyState
          title={t('emptyMembers')}
          description="Adjust your search or filter settings to view members."
        />
      ) : (
        <div className="rounded-[10px] border border-line bg-surface shadow-token overflow-x-auto">
          <table className="w-full text-start text-xs border-collapse">
            <thead>
              <tr className="border-b border-line bg-ivory/50 text-ink-soft font-medium">
                <th className="py-2.5 px-4 text-start">{t('nameHeader')}</th>
                <th className="py-2.5 px-4 text-start">Student ID</th>
                <th className="py-2.5 px-4 text-start">{t('roleHeader')}</th>
                <th className="py-2.5 px-4 text-start">{t('trackHeader')}</th>
                <th className="py-2.5 px-4 text-start">{t('joinedHeader')}</th>
                <th className="py-2.5 px-4 text-start">{t('statusHeader')}</th>
                <th className="py-2.5 px-4 text-end">{t('actionsHeader')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredMembers.map((member) => (
                <tr
                  key={member.id}
                  className="hover:bg-ivory/40 transition-colors duration-100 group"
                >
                  <td className="py-3 px-4 font-semibold text-ink">
                    <div className="flex items-center gap-2">
                      <div className="size-7 rounded-full bg-ivory border border-line flex items-center justify-center font-display text-xs font-semibold text-primary shrink-0">
                        {member.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate">
                          {locale === 'ar' ? member.nameAr : member.name}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-ink-soft">
                    {member.studentId}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={cn(
                        'px-2 py-0.5 rounded-[6px] font-medium text-[11px] border',
                        member.role === 'President' || member.role === 'Vice-Chair'
                          ? 'border-primary/30 text-primary bg-primary/5'
                          : member.role === 'Treasurer'
                          ? 'border-brass text-brass bg-brass/10'
                          : 'border-line text-ink-soft bg-ivory'
                      )}
                    >
                      {locale === 'ar' ? member.roleAr : member.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-ink-soft">
                    {locale === 'ar' ? member.trackAr : member.track}
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-ink-soft">
                    {member.joined}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={cn(
                        'px-2 py-0.5 rounded-full text-[10px] font-medium border',
                        member.status === 'active'
                          ? 'border-[var(--success)]/30 text-[var(--success)] bg-[var(--success)]/10'
                          : 'border-line text-ink-soft bg-ivory'
                      )}
                    >
                      {member.status === 'active'
                        ? t('statusActive')
                        : t('statusSuspended')}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-end">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleOpenEdit(member)}
                      className="h-8 px-2 text-xs text-ink-soft hover:text-ink min-h-[36px]"
                    >
                      <Edit2 className="size-3.5 stroke-[1.5] me-1" />
                      {t('changeRole')}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Role / Track Assignment Modal */}
      {editingMember && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-role-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40"
        >
          <div className="w-full max-w-md rounded-[16px] border border-line bg-surface p-6 shadow-token space-y-4 relative">
            <div className="flex items-center justify-between pb-2 border-b border-line">
              <h3 id="edit-role-title" className="font-display font-semibold text-ink text-base">
                {t('changeRole')}: {locale === 'ar' ? editingMember.nameAr : editingMember.name}
              </h3>
              <button
                type="button"
                onClick={() => setEditingMember(null)}
                className="size-8 rounded-[8px] text-ink-soft hover:text-ink hover:bg-ivory flex items-center justify-center cursor-pointer"
                aria-label="Close"
              >
                <X className="size-4 stroke-[1.5]" />
              </button>
            </div>

            <form onSubmit={handleSaveRole} className="space-y-4 pt-1">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-ink">
                  {t('roleHeader')}
                </label>
                <select
                  value={editRole}
                  onChange={(e) => setEditRole(e.target.value as StudioMember['role'])}
                  className="w-full h-10 px-3 rounded-[8px] border border-line bg-surface text-xs text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <option value="President">{t('rolePresident')}</option>
                  <option value="Vice-Chair">{t('roleViceChair')}</option>
                  <option value="Treasurer">{t('roleTreasurer')}</option>
                  <option value="HR Director">{t('roleHrHead')}</option>
                  <option value="Track Head">{t('roleTrackHead')}</option>
                  <option value="Member">{t('roleMember')}</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-ink">
                  {t('trackHeader')}
                </label>
                <select
                  value={editTrack}
                  onChange={(e) => setEditTrack(e.target.value)}
                  className="w-full h-10 px-3 rounded-[8px] border border-line bg-surface text-xs text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {tracks.map((tr) => (
                    <option key={tr} value={tr}>
                      {tr}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-line">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditingMember(null)}
                  className="min-h-[40px] text-xs"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="default"
                  className="min-h-[40px] text-xs"
                >
                  <Check className="size-3.5 stroke-[1.5] me-1.5" />
                  {t('saveChanges')}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
