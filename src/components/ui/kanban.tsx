'use client';

import * as React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  User,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

export type TaskPriority = 'high' | 'medium' | 'low';

export interface KanbanTask {
  id: string;
  title: string;
  description?: string;
  columnId: string;
  priority: TaskPriority;
  assignee?: string;
  dueDate?: string;
  tags?: string[];
}

export interface KanbanColumn {
  id: string;
  title: string;
}

export interface KanbanBoardProps {
  columns: KanbanColumn[];
  tasks: KanbanTask[];
  onTaskMove?: (taskId: string, targetColumnId: string) => void;
  className?: string;
}

/**
 * Kanban Board Component
 * 
 * Strict enterprise rules:
 * 1. Supports both HTML5 drag-and-drop AND keyboard/button status-switching (WCAG 2.2 AA).
 * 2. Visual demarcation using 1px solid var(--line) and var(--surface) cards.
 * 3. Directional movement arrows flip automatically in RTL.
 */
export function KanbanBoard({
  columns,
  tasks,
  onTaskMove,
  className,
}: KanbanBoardProps) {
  const t = useTranslations('ui.kanban');

  const [draggedTaskId, setDraggedTaskId] = React.useState<string | null>(null);

  const getPriorityBadge = (priority: TaskPriority) => {
    switch (priority) {
      case 'high':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[var(--danger)]/10 text-[var(--danger)] border border-[var(--danger)]/20">
            {t('priorityHigh')}
          </span>
        );
      case 'medium':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[var(--warning)]/10 text-[var(--warning)] border border-[var(--warning)]/20">
            {t('priorityMedium')}
          </span>
        );
      case 'low':
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-ivory text-ink-soft border border-line">
            {t('priorityLow')}
          </span>
        );
    }
  };

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.setData('text/plain', taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain') || draggedTaskId;
    if (taskId && onTaskMove) {
      onTaskMove(taskId, targetColumnId);
    }
    setDraggedTaskId(null);
  };

  return (
    <div
      className={cn(
        'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto pb-4',
        className
      )}
    >
      {columns.map((col, colIdx) => {
        const columnTasks = tasks.filter((t) => t.columnId === col.id);
        const prevCol = colIdx > 0 ? columns[colIdx - 1] : null;
        const nextCol = colIdx < columns.length - 1 ? columns[colIdx + 1] : null;

        return (
          <div
            key={col.id}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, col.id)}
            className="flex flex-col rounded-[12px] border border-line bg-ivory/50 p-3 min-h-[400px] shadow-token"
          >
            {/* Column Header */}
            <div className="flex items-center justify-between pb-3 border-b border-line mb-3">
              <span className="font-semibold text-sm text-ink">{col.title}</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-surface text-ink-soft border border-line tabular-nums">
                {columnTasks.length}
              </span>
            </div>

            {/* Task Cards List */}
            <div className="flex-1 space-y-3 overflow-y-auto">
              {columnTasks.length === 0 ? (
                <div className="flex items-center justify-center h-32 rounded-[10px] border border-dashed border-line/80 text-xs text-ink-soft/70">
                  {t('noTasks')}
                </div>
              ) : (
                columnTasks.map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    className={cn(
                      'group relative rounded-[10px] border border-line bg-surface p-3.5 shadow-token cursor-grab active:cursor-grabbing hover:border-ink-soft/30 transition-all select-none',
                      draggedTaskId === task.id && 'opacity-40 border-dashed border-primary'
                    )}
                  >
                    {/* Header: Priority & Quick Move */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      {getPriorityBadge(task.priority)}

                      <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                        {/* Accessible Move to Prev Column */}
                        {prevCol && (
                          <button
                            type="button"
                            onClick={() => onTaskMove?.(task.id, prevCol.id)}
                            aria-label={`${t('movePrev')}: ${prevCol.title}`}
                            title={`${t('movePrev')}: ${prevCol.title}`}
                            className="size-7 flex items-center justify-center rounded-[6px] text-ink-soft hover:bg-ivory hover:text-ink cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                          >
                            <ArrowLeft className="size-3.5 rtl:rotate-180" strokeWidth={1.5} />
                          </button>
                        )}

                        {/* Accessible Move to Next Column */}
                        {nextCol && (
                          <button
                            type="button"
                            onClick={() => onTaskMove?.(task.id, nextCol.id)}
                            aria-label={`${t('moveNext')}: ${nextCol.title}`}
                            title={`${t('moveNext')}: ${nextCol.title}`}
                            className="size-7 flex items-center justify-center rounded-[6px] text-ink-soft hover:bg-ivory hover:text-ink cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                          >
                            <ArrowRight className="size-3.5 rtl:rotate-180" strokeWidth={1.5} />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Task Title */}
                    <h4 className="font-semibold text-sm text-ink mb-1">{task.title}</h4>

                    {/* Task Description */}
                    {task.description && (
                      <p className="text-xs text-ink-soft line-clamp-2 mb-3">
                        {task.description}
                      </p>
                    )}

                    {/* Task Tags */}
                    {task.tags && task.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {task.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] px-1.5 py-0.5 rounded bg-ivory text-ink-soft border border-line"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Footer: Assignee & Due Date */}
                    <div className="flex items-center justify-between pt-2 border-t border-line/60 text-xs text-ink-soft">
                      {task.assignee ? (
                        <div className="flex items-center gap-1.5 truncate max-w-[120px]">
                          <User className="size-3.5 shrink-0" strokeWidth={1.5} />
                          <span className="truncate">{task.assignee}</span>
                        </div>
                      ) : (
                        <span />
                      )}

                      {task.dueDate && (
                        <div className="flex items-center gap-1 shrink-0 tabular-nums text-[11px]">
                          <Calendar className="size-3 shrink-0" strokeWidth={1.5} />
                          <span>{task.dueDate}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
