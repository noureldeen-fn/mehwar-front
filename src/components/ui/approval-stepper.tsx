'use client';

import * as React from 'react';
import { Check, Clock, ShieldAlert, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from './button';
import { cn } from '@/lib/utils';

export type StepStatus = 'completed' | 'current' | 'upcoming' | 'rejected';

export interface ApprovalStep {
  id: string;
  title: string;
  roleName: string;
  actorName?: string;
  timestamp?: string;
  status: StepStatus;
  notes?: string;
}

export interface ApprovalStepperProps {
  steps: ApprovalStep[];
  requesterId?: string;
  currentUserId?: string;
  canApprove?: boolean;
  isSubmitting?: boolean;
  onApprove?: () => void;
  onReject?: () => void;
  className?: string;
}

/**
 * Approval Stepper Component
 * 
 * Strict enterprise rules:
 * 1. Visual audit chain showing who approved, role, and exact timestamp.
 * 2. Strict governance guardrail: Self-approval is prohibited!
 *    If currentUserId === requesterId, approval actions are blocked with a clear warning.
 * 3. Logical connectors between steps with RTL support.
 */
export function ApprovalStepper({
  steps,
  requesterId,
  currentUserId,
  canApprove = true,
  isSubmitting = false,
  onApprove,
  onReject,
  className,
}: ApprovalStepperProps) {
  const t = useTranslations('ui.approvalStepper');

  const isSelfApproval = Boolean(
    requesterId && currentUserId && requesterId === currentUserId
  );

  const isApprovalBlocked = isSelfApproval || !canApprove || isSubmitting;

  return (
    <div
      className={cn(
        'rounded-[14px] border border-line bg-surface p-6 shadow-token text-ink space-y-6',
        className
      )}
    >
      {/* Title */}
      <div className="flex items-center justify-between pb-4 border-b border-line">
        <h3 className="font-display text-base font-semibold text-ink">
          {t('auditTrailTitle')}
        </h3>
      </div>

      {/* Steps List */}
      <div className="relative space-y-6">
        {steps.map((step, idx) => {
          const isLast = idx === steps.length - 1;

          return (
            <div key={step.id} className="relative flex items-start gap-4">
              {/* Vertical connecting line between step indicators */}
              {!isLast && (
                <div
                  className={cn(
                    'absolute start-4 top-8 -bottom-6 w-0.5 -translate-x-1/2 rtl:translate-x-1/2 transition-colors',
                    step.status === 'completed'
                      ? 'bg-[var(--success)]'
                      : step.status === 'rejected'
                      ? 'bg-[var(--danger)]'
                      : 'bg-line'
                  )}
                />
              )}

              {/* Step Status Node Indicator */}
              <div
                className={cn(
                  'relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold shadow-token transition-all',
                  step.status === 'completed' &&
                    'bg-[var(--success)] text-primary-fg border border-transparent',
                  step.status === 'rejected' &&
                    'bg-[var(--danger)] text-primary-fg border border-transparent',
                  step.status === 'current' &&
                    'bg-primary text-primary-fg border-2 border-surface ring-2 ring-primary',
                  step.status === 'upcoming' &&
                    'bg-ivory text-ink-soft border border-line'
                )}
              >
                {step.status === 'completed' && (
                  <Check className="size-4" strokeWidth={2} />
                )}
                {step.status === 'rejected' && (
                  <X className="size-4" strokeWidth={2} />
                )}
                {step.status === 'current' && (
                  <Clock className="size-4 animate-pulse" strokeWidth={2} />
                )}
                {step.status === 'upcoming' && (
                  <span className="tabular-nums">{idx + 1}</span>
                )}
              </div>

              {/* Step Content */}
              <div className="flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-ink">{step.title}</span>
                    <span className="text-xs font-medium text-ink-soft px-2 py-0.5 rounded bg-ivory border border-line">
                      {step.roleName}
                    </span>
                  </div>

                  {step.timestamp && (
                    <span className="text-xs text-ink-soft tabular-nums">
                      {step.timestamp}
                    </span>
                  )}
                </div>

                {step.actorName && (
                  <div className="text-xs text-ink-soft">
                    <span>{t('approver')}: </span>
                    <span className="font-medium text-ink">{step.actorName}</span>
                  </div>
                )}

                {step.notes && (
                  <div className="mt-1.5 p-2 rounded-[6px] bg-ivory text-xs text-ink-soft border border-line">
                    <span className="font-medium text-ink block mb-0.5">{t('notes')}:</span>
                    <span>{step.notes}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Governance & Self-Approval Prevention Warning */}
      {isSelfApproval && (
        <div className="flex items-center gap-3 p-3.5 rounded-[10px] bg-[var(--danger)]/10 border border-[var(--danger)]/30 text-xs text-[var(--danger)]">
          <ShieldAlert className="size-5 shrink-0" strokeWidth={1.5} />
          <span className="font-medium leading-relaxed">
            {t('selfApprovalBlocked')}
          </span>
        </div>
      )}

      {/* Action Controls for Current Step */}
      {(onApprove || onReject) && (
        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-line">
          {onReject && (
            <Button
              type="button"
              variant="outline"
              size="default"
              disabled={isSubmitting}
              onClick={onReject}
              className="text-[var(--danger)] hover:bg-[var(--danger)]/10 border-line"
            >
              <X className="size-4" strokeWidth={1.5} />
              <span>{t('rejectAction')}</span>
            </Button>
          )}

          {onApprove && (
            <Button
              type="button"
              variant="default"
              size="default"
              disabled={isApprovalBlocked}
              onClick={onApprove}
            >
              <Check className="size-4" strokeWidth={1.5} />
              <span>{t('approveAction')}</span>
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
