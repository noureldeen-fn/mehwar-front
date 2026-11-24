'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Organization, StudioTask } from '@/lib/data';
import {
  useStudioTasksQuery,
  useCreateTaskMutation,
  useUpdateTaskStatusMutation,
} from '@/lib/hooks/use-studio-queries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Kanban,
  List,
  Plus,
  Clock,
  X,
  Check,
  Filter,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface StudioTasksClientProps {
  activity: Organization;
  initialTasks: StudioTask[];
}

export function StudioTasksClient({
  activity,
  initialTasks,
}: StudioTasksClientProps) {
  const t = useTranslations('studioTasks');
  const locale = useLocale();

  const { data: tasks = initialTasks } = useStudioTasksQuery(
    activity.slug,
    initialTasks
  );
  const createTaskMutation = useCreateTaskMutation(activity.slug);
  const updateTaskStatusMutation = useUpdateTaskStatusMutation(activity.slug);

  const [viewMode, setViewMode] = React.useState<'board' | 'list'>('board');
  const [filterTrack, setFilterTrack] = React.useState('all');
  const [showAddModal, setShowAddModal] = React.useState(false);

  // New task form state
  const [newTitle, setNewTitle] = React.useState('');
  const [newTrack, setNewTrack] = React.useState(activity.tracks[0]?.name || 'Web Track');
  const [newAssignee, setNewAssignee] = React.useState('Nour El-Din Mahmoud');
  const [newPriority, setNewPriority] = React.useState<'high' | 'medium' | 'low'>('medium');
  const [newDueDate, setNewDueDate] = React.useState('2026-11-20');

  // Extract distinct tracks
  const tracks = React.useMemo(() => {
    const set = new Set<string>();
    tasks.forEach((t) => set.add(t.track));
    return Array.from(set);
  }, [tasks]);

  const filteredTasks = React.useMemo(() => {
    if (filterTrack === 'all') return tasks;
    return tasks.filter((t) => t.track === filterTrack);
  }, [tasks, filterTrack]);

  const columns: Array<{ id: StudioTask['status']; label: string }> = [
    { id: 'backlog', label: t('columnBacklog') },
    { id: 'in_progress', label: t('columnInProgress') },
    { id: 'review', label: t('columnReview') },
    { id: 'done', label: t('columnDone') },
  ];

  const handleMoveTaskStatus = (taskId: string, newStatus: StudioTask['status']) => {
    updateTaskStatusMutation.mutate({ taskId, status: newStatus });
  };

  const handleAddTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    createTaskMutation.mutate(
      {
        title: newTitle,
        track: newTrack,
        assigneeName: newAssignee,
        priority: newPriority,
        dueDate: newDueDate,
      },
      {
        onSuccess: () => {
          setShowAddModal(false);
          setNewTitle('');
        },
      }
    );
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

        <div className="flex items-center gap-2">
          {/* Board / List Toggle */}
          <div className="inline-flex rounded-[8px] border border-line bg-surface p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setViewMode('board')}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] font-medium transition-colors cursor-pointer',
                viewMode === 'board'
                  ? 'bg-ivory text-ink font-semibold shadow-sm'
                  : 'text-ink-soft hover:text-ink'
              )}
            >
              <Kanban className="size-3.5 stroke-[1.5]" />
              <span>{t('boardView')}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] font-medium transition-colors cursor-pointer',
                viewMode === 'list'
                  ? 'bg-ivory text-ink font-semibold shadow-sm'
                  : 'text-ink-soft hover:text-ink'
              )}
            >
              <List className="size-3.5 stroke-[1.5]" />
              <span>{t('listView')}</span>
            </button>
          </div>

          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={() => setShowAddModal(true)}
            className="h-9 min-h-[36px]"
          >
            <Plus className="size-3.5 stroke-[1.5] me-1.5" />
            {t('addTask')}
          </Button>
        </div>
      </div>

      {/* Track Filter Bar */}
      <div className="flex items-center gap-2">
        <Filter className="size-3.5 stroke-[1.5] text-ink-soft" />
        <select
          value={filterTrack}
          onChange={(e) => setFilterTrack(e.target.value)}
          className="h-8 px-2.5 rounded-[8px] border border-line bg-surface text-xs text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <option value="all">{t('filterTrack')}</option>
          {tracks.map((tr) => (
            <option key={tr} value={tr}>
              {tr}
            </option>
          ))}
        </select>
      </div>

      {/* VIEW 1: KANBAN BOARD */}
      {viewMode === 'board' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
          {columns.map((col) => {
            const colTasks = filteredTasks.filter((t) => t.status === col.id);
            return (
              <div
                key={col.id}
                className="rounded-[12px] border border-line bg-surface p-3.5 shadow-token space-y-3 min-h-[420px] flex flex-col"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-2 border-b border-line">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-ink text-xs uppercase tracking-wider">
                      {col.label}
                    </span>
                    <span className="size-5 rounded-full bg-ivory border border-line text-[11px] font-mono tabular-nums text-ink flex items-center justify-center font-bold">
                      {colTasks.length}
                    </span>
                  </div>
                </div>

                {/* Column Tasks */}
                <div className="space-y-2.5 flex-1">
                  {colTasks.length === 0 ? (
                    <div className="text-xs text-ink-soft py-8 text-center">
                      {t('emptyColumn')}
                    </div>
                  ) : (
                    colTasks.map((task) => (
                      <div
                        key={task.id}
                        className={cn(
                          'p-3.5 rounded-[10px] border bg-surface transition-all shadow-sm space-y-2 group hover:border-ink-soft/40',
                          task.isOverdue
                            ? 'border-danger/40 bg-danger/5'
                            : 'border-line'
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border border-line bg-ivory text-ink-soft">
                            {locale === 'ar' ? task.trackAr : task.track}
                          </span>
                          <span
                            className={cn(
                              'text-[10px] font-medium px-1.5 py-0.5 rounded',
                              task.priority === 'high'
                                ? 'bg-danger/10 text-danger border border-danger/20'
                                : task.priority === 'medium'
                                ? 'bg-brass/10 text-brass border border-brass/20'
                                : 'bg-ivory text-ink-soft'
                            )}
                          >
                            {task.priority === 'high'
                              ? t('priorityHigh')
                              : task.priority === 'medium'
                              ? t('priorityMedium')
                              : t('priorityLow')}
                          </span>
                        </div>

                        <div className="font-medium text-ink text-xs leading-snug">
                          {locale === 'ar' ? task.titleAr : task.title}
                        </div>

                        <div className="pt-1 flex items-center justify-between text-[11px] text-ink-soft border-t border-line/60">
                          <div className="flex items-center gap-1.5">
                            <div className="size-5 rounded-full bg-ivory border border-line flex items-center justify-center font-display text-[10px] font-semibold text-primary">
                              {task.assigneeName.charAt(0)}
                            </div>
                            <span className="truncate max-w-[100px]">{task.assigneeName}</span>
                          </div>

                          <span
                            className={cn(
                              'font-mono tabular-nums flex items-center gap-1',
                              task.isOverdue ? 'text-danger font-semibold' : 'text-ink-soft'
                            )}
                          >
                            <Clock className="size-3 stroke-[1.5]" />
                            {task.dueDate}
                          </span>
                        </div>

                        {/* Quick Kanban Move Controls */}
                        <div className="pt-1.5 flex items-center justify-between text-[10px] text-ink-soft">
                          <span>Move:</span>
                          <div className="flex items-center gap-1">
                            {col.id !== 'backlog' && (
                              <button
                                type="button"
                                onClick={() => handleMoveTaskStatus(task.id, 'backlog')}
                                className="px-1.5 py-0.5 rounded bg-ivory hover:text-ink cursor-pointer"
                              >
                                Backlog
                              </button>
                            )}
                            {col.id !== 'in_progress' && (
                              <button
                                type="button"
                                onClick={() => handleMoveTaskStatus(task.id, 'in_progress')}
                                className="px-1.5 py-0.5 rounded bg-ivory hover:text-ink cursor-pointer"
                              >
                                Prog
                              </button>
                            )}
                            {col.id !== 'done' && (
                              <button
                                type="button"
                                onClick={() => handleMoveTaskStatus(task.id, 'done')}
                                className="px-1.5 py-0.5 rounded bg-[var(--success)]/10 text-[var(--success)] hover:underline cursor-pointer"
                              >
                                Done
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* VIEW 2: DENSE LIST VIEW */
        <div className="rounded-[10px] border border-line bg-surface shadow-token overflow-x-auto">
          <table className="w-full text-start text-xs border-collapse">
            <thead>
              <tr className="border-b border-line bg-ivory/50 text-ink-soft font-medium">
                <th className="py-2.5 px-4 text-start">{t('taskTitle')}</th>
                <th className="py-2.5 px-4 text-start">{t('track')}</th>
                <th className="py-2.5 px-4 text-start">{t('assignee')}</th>
                <th className="py-2.5 px-4 text-start">{t('priority')}</th>
                <th className="py-2.5 px-4 text-start">{t('dueDate')}</th>
                <th className="py-2.5 px-4 text-start">Status</th>
                <th className="py-2.5 px-4 text-end">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredTasks.map((task) => (
                <tr key={task.id} className="hover:bg-ivory/40 transition-colors">
                  <td className="py-3 px-4 font-semibold text-ink">
                    {locale === 'ar' ? task.titleAr : task.title}
                  </td>
                  <td className="py-3 px-4 text-ink-soft">
                    {locale === 'ar' ? task.trackAr : task.track}
                  </td>
                  <td className="py-3 px-4 text-ink">
                    {task.assigneeName}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={cn(
                        'px-2 py-0.5 rounded text-[11px] font-medium border',
                        task.priority === 'high'
                          ? 'border-danger/30 text-danger bg-danger/10'
                          : task.priority === 'medium'
                          ? 'border-brass/30 text-brass bg-brass/10'
                          : 'border-line text-ink-soft bg-ivory'
                      )}
                    >
                      {task.priority === 'high'
                        ? t('priorityHigh')
                        : task.priority === 'medium'
                        ? t('priorityMedium')
                        : t('priorityLow')}
                    </span>
                  </td>
                  <td
                    className={cn(
                      'py-3 px-4 font-mono tabular-nums',
                      task.isOverdue ? 'text-danger font-semibold' : 'text-ink-soft'
                    )}
                  >
                    {task.dueDate}
                  </td>
                  <td className="py-3 px-4">
                    <span className="capitalize font-mono text-[11px] text-ink-soft">
                      {task.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-end">
                    <select
                      value={task.status}
                      onChange={(e) =>
                        handleMoveTaskStatus(task.id, e.target.value as StudioTask['status'])
                      }
                      className="h-8 px-2 rounded-[6px] border border-line bg-surface text-xs text-ink"
                    >
                      <option value="backlog">Backlog</option>
                      <option value="in_progress">In Progress</option>
                      <option value="review">In Review</option>
                      <option value="done">Done</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ADD TASK MODAL */}
      {showAddModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40"
        >
          <div className="w-full max-w-md rounded-[16px] border border-line bg-surface p-6 shadow-token space-y-4 relative">
            <div className="flex items-center justify-between pb-2 border-b border-line">
              <h3 className="font-display font-semibold text-ink text-base">
                {t('addTask')}
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="size-8 rounded-[8px] text-ink-soft hover:text-ink hover:bg-ivory flex items-center justify-center cursor-pointer"
                aria-label="Close"
              >
                <X className="size-4 stroke-[1.5]" />
              </button>
            </div>

            <form onSubmit={handleAddTaskSubmit} className="space-y-4 pt-1">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">{t('taskTitle')}</label>
                <Input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Implement Ticket QR Scanner Audio Cues"
                  className="h-10 text-xs bg-surface border-line"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">{t('track')}</label>
                <select
                  value={newTrack}
                  onChange={(e) => setNewTrack(e.target.value)}
                  className="w-full h-10 px-3 rounded-[8px] border border-line bg-surface text-xs text-ink"
                >
                  {activity.tracks.map((tr) => (
                    <option key={tr.id} value={tr.name}>
                      {tr.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-ink">{t('assignee')}</label>
                  <Input
                    value={newAssignee}
                    onChange={(e) => setNewAssignee(e.target.value)}
                    className="h-10 text-xs bg-surface border-line"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-ink">{t('priority')}</label>
                  <select
                    value={newPriority}
                    onChange={(e) =>
                      setNewPriority(e.target.value as 'high' | 'medium' | 'low')
                    }
                    className="w-full h-10 px-3 rounded-[8px] border border-line bg-surface text-xs text-ink"
                  >
                    <option value="high">{t('priorityHigh')}</option>
                    <option value="medium">{t('priorityMedium')}</option>
                    <option value="low">{t('priorityLow')}</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">{t('dueDate')}</label>
                <Input
                  type="date"
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                  className="h-10 text-xs bg-surface border-line font-mono"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-line">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowAddModal(false)}
                  className="min-h-[40px] text-xs"
                >
                  Cancel
                </Button>
                <Button type="submit" variant="default" className="min-h-[40px] text-xs">
                  <Check className="size-3.5 stroke-[1.5] me-1.5" />
                  {t('saveTask')}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
