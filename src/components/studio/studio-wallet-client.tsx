'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import {
  Organization,
  StudioPocket,
  StudioLedgerEntry,
  StudioExpenseRequest,
} from '@/lib/data';
import { formatEGP, parseEGPToPiastres } from '@/lib/money';
import {
  useWalletQuery,
  useRecordIncomeMutation,
  useTransferPocketMutation,
  useSubmitExpenseMutation,
  useApproveExpenseMutation,
  useReverseLedgerMutation,
  useTogglePeriodMutation,
} from '@/lib/hooks/use-studio-queries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Wallet,
  Lock,
  Unlock,
  ArrowRightLeft,
  Plus,
  RotateCcw,
  X,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface StudioWalletClientProps {
  activity: Organization;
  initialPockets: StudioPocket[];
  initialLedger: StudioLedgerEntry[];
  initialExpenses: StudioExpenseRequest[];
}

export function StudioWalletClient({
  activity,
  initialPockets,
  initialLedger,
  initialExpenses,
}: StudioWalletClientProps) {
  const t = useTranslations('studioWallet');
  const locale = useLocale();

  // Accounting Period & Financial Data State via TanStack Query
  const { data: walletData } = useWalletQuery(activity.slug);
  const recordIncomeMutation = useRecordIncomeMutation(activity.slug);
  const transferPocketMutation = useTransferPocketMutation(activity.slug);
  const submitExpenseMutation = useSubmitExpenseMutation(activity.slug);
  const approveExpenseMutation = useApproveExpenseMutation(activity.slug);
  const reverseLedgerMutation = useReverseLedgerMutation(activity.slug);
  const togglePeriodMutation = useTogglePeriodMutation(activity.slug);

  const isPeriodOpen = walletData?.isPeriodOpen ?? true;
  const setIsPeriodOpen = (open: boolean) => togglePeriodMutation.mutate(open);
  const [reopenModalOpen, setReopenModalOpen] = React.useState(false);
  const [auditReason, setAuditReason] = React.useState('');

  const pockets = walletData?.pockets ?? initialPockets;
  const ledger = walletData?.ledger ?? initialLedger;
  const expenses = walletData?.expenses ?? initialExpenses;

  // Modals State
  const [incomeModalOpen, setIncomeModalOpen] = React.useState(false);
  const [transferModalOpen, setTransferModalOpen] = React.useState(false);
  const [expenseModalOpen, setExpenseModalOpen] = React.useState(false);

  // Income Form
  const [incomeAmountEgp, setIncomeAmountEgp] = React.useState('15000');
  const [incomePocketId, setIncomePocketId] = React.useState('pocket-gen');
  const [incomeDesc, setIncomeDesc] = React.useState('');

  // Transfer Form
  const [transferSource, setTransferSource] = React.useState('pocket-gen');
  const [transferDest, setTransferDest] = React.useState('pocket-event');
  const [transferAmountEgp, setTransferAmountEgp] = React.useState('5000');

  // Expense Form
  const [expenseTitle, setExpenseTitle] = React.useState('');
  const [expenseAmountEgp, setExpenseAmountEgp] = React.useState('4200');
  const [expensePocketId, setExpensePocketId] = React.useState('pocket-event');
  const [expenseCategory, setExpenseCategory] = React.useState('Operations');

  // Current User in Studio (Mocked as President 'mem-1' or Track Head 'mem-2')
  const currentUserId = 'mem-1'; // President

  // Reversal Action
  const handleReverseEntry = (entry: StudioLedgerEntry) => {
    if (!isPeriodOpen || entry.status === 'reversed') return;
    reverseLedgerMutation.mutate(entry.id);
  };

  // Record Income Handler
  const handleRecordIncome = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPeriodOpen) return;

    const amountMinor = parseEGPToPiastres(incomeAmountEgp);
    if (amountMinor <= 0) return;

    recordIncomeMutation.mutate(
      { pocketId: incomePocketId, amountMinor, description: incomeDesc },
      {
        onSuccess: () => {
          setIncomeModalOpen(false);
          setIncomeDesc('');
        },
      }
    );
  };

  // Balanced Transfer Handler
  const handleBalancedTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPeriodOpen || transferSource === transferDest) return;

    const amountMinor = parseEGPToPiastres(transferAmountEgp);
    if (amountMinor <= 0) return;

    transferPocketMutation.mutate(
      { sourceId: transferSource, destId: transferDest, amountMinor },
      {
        onSuccess: () => {
          setTransferModalOpen(false);
        },
      }
    );
  };

  // Expense Workflow Steps & Approval
  const handleAdvanceExpenseStep = (
    expenseId: string,
    action: 'approve' | 'reject' | 'payout'
  ) => {
    if (!isPeriodOpen || !action) return;
    const exp = expenses.find((item) => item.id === expenseId);
    if (exp && exp.requesterId === currentUserId) {
      alert(t('ruleSelfApproval'));
      return;
    }
    approveExpenseMutation.mutate(expenseId);
  };

  const handleExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPeriodOpen) return;

    const amountMinor = parseEGPToPiastres(expenseAmountEgp);
    if (amountMinor <= 0) return;

    submitExpenseMutation.mutate(
      {
        title: expenseTitle,
        pocketId: expensePocketId,
        category: expenseCategory,
        amountMinor,
      },
      {
        onSuccess: () => {
          setExpenseModalOpen(false);
          setExpenseTitle('');
        },
      }
    );
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-8 max-w-[1400px] mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
        <div>
          <h1 className="font-display text-xl md:text-2xl font-bold text-ink">
            {t('title')}
          </h1>
          <p className="text-xs md:text-sm text-ink-soft mt-0.5">
            {locale === 'ar' ? activity.nameAr : activity.name} &bull; {t('subtitle')}
          </p>
        </div>

        {/* Financial Action Buttons (with Idempotency-Key support) */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!isPeriodOpen}
            onClick={() => setIncomeModalOpen(true)}
            className="h-9 min-h-[36px]"
          >
            <Plus className="size-3.5 stroke-[1.5] me-1.5" />
            {t('recordIncome')}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!isPeriodOpen}
            onClick={() => setTransferModalOpen(true)}
            className="h-9 min-h-[36px]"
          >
            <ArrowRightLeft className="size-3.5 stroke-[1.5] me-1.5" />
            {t('balancedTransfer')}
          </Button>

          <Button
            type="button"
            variant="default"
            size="sm"
            disabled={!isPeriodOpen}
            onClick={() => setExpenseModalOpen(true)}
            className="h-9 min-h-[36px]"
          >
            <Wallet className="size-3.5 stroke-[1.5] me-1.5" />
            {t('expenseWorkflow')}
          </Button>
        </div>
      </div>

      {/* 1. PERIOD CLOSE BANNER & CONTROL */}
      <div
        className={cn(
          'p-4 rounded-[12px] border flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm',
          isPeriodOpen
            ? 'border-[var(--nile)]/30 bg-[var(--nile)]/5'
            : 'border-danger/30 bg-danger/5'
        )}
      >
        <div className="flex items-center gap-3">
          {isPeriodOpen ? (
            <Unlock className="size-5 text-[var(--nile)] stroke-[1.5] shrink-0" />
          ) : (
            <Lock className="size-5 text-danger stroke-[1.5] shrink-0" />
          )}
          <div>
            <div className="text-xs font-semibold text-ink flex items-center gap-2">
              <span>{t('periodCloseBanner')}:</span>
              <span
                className={cn(
                  'px-2 py-0.5 rounded-full text-[10px] font-bold uppercase',
                  isPeriodOpen
                    ? 'bg-[var(--nile)]/10 text-[var(--nile)]'
                    : 'bg-danger/10 text-danger'
                )}
              >
                {isPeriodOpen ? t('periodOpen') : t('periodClosed')}
              </span>
            </div>
            <p className="text-[11px] text-ink-soft mt-0.5">
              {isPeriodOpen
                ? 'Current Term 2025-2026 ledger is active. Authorized officers may post entries.'
                : t('periodClosedDesc')}
            </p>
          </div>
        </div>

        <div className="shrink-0">
          {isPeriodOpen ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsPeriodOpen(false)}
              className="text-xs h-8 text-danger border-danger/30 hover:bg-danger/10"
            >
              <Lock className="size-3.5 stroke-[1.5] me-1.5" />
              {t('closePeriod')}
            </Button>
          ) : (
            <Button
              type="button"
              variant="default"
              size="sm"
              onClick={() => setReopenModalOpen(true)}
              className="text-xs h-8"
            >
              <Unlock className="size-3.5 stroke-[1.5] me-1.5" />
              {t('reopenPeriod')}
            </Button>
          )}
        </div>
      </div>

      {/* 2. POCKETS SUMMARY HEADER (EXACT INTEGER PIATRES FORMULAS) */}
      <section aria-labelledby="pockets-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 id="pockets-heading" className="font-display font-semibold text-ink text-lg">
              {t('pocketsSummary')}
            </h2>
            <div className="text-[11px] text-ink-soft flex flex-wrap gap-x-4 gap-y-1 font-mono pt-0.5">
              <span>{t('formulaApproved')}</span>
              <span>&bull;</span>
              <span>{t('formulaPaid')}</span>
              <span>&bull;</span>
              <span>{t('formulaAvailable')}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pockets.map((pocket) => {
            // Strict integer arithmetic: Available = Received - Spent - Committed
            const availableMinor =
              pocket.receivedMinor - pocket.spentMinor - pocket.committedMinor;

            return (
              <div
                key={pocket.id}
                className="rounded-[12px] border border-line bg-surface p-5 shadow-token space-y-4"
              >
                <div className="flex items-center justify-between pb-2 border-b border-line">
                  <div className="font-semibold text-ink text-sm">
                    {locale === 'ar' ? pocket.nameAr : pocket.name}
                  </div>
                  <span className="font-mono text-[10px] text-ink-soft uppercase">
                    {pocket.id}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] text-ink-soft font-medium">
                    {t('available')}
                  </div>
                  <div className="text-2xl font-bold font-mono text-primary tabular-nums">
                    {formatEGP(availableMinor, locale)}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-line text-[11px] font-mono tabular-nums">
                  <div>
                    <span className="text-ink-soft block text-[10px]">Received</span>
                    <span className="font-semibold text-ink">
                      {formatEGP(pocket.receivedMinor, locale, { showCurrency: false })}
                    </span>
                  </div>
                  <div>
                    <span className="text-ink-soft block text-[10px]">{t('committed')}</span>
                    <span className="font-semibold text-brass">
                      {formatEGP(pocket.committedMinor, locale, { showCurrency: false })}
                    </span>
                  </div>
                  <div>
                    <span className="text-ink-soft block text-[10px]">{t('spent')}</span>
                    <span className="font-semibold text-danger">
                      {formatEGP(pocket.spentMinor, locale, { showCurrency: false })}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. EXPENSE REQUEST WORKFLOW & MULTI-STEP APPROVAL STEPPER */}
      <section aria-labelledby="expenses-heading" className="space-y-4">
        <div>
          <h2 id="expenses-heading" className="font-display font-semibold text-ink text-lg">
            {t('expenseWorkflowTitle')}
          </h2>
          <div className="text-[11px] text-ink-soft flex flex-wrap gap-x-4 gap-y-1 pt-0.5">
            <span>&bull; {t('ruleSelfApproval')}</span>
            <span>&bull; {t('ruleAmountChange')}</span>
            <span>&bull; {t('ruleDualApproval')}</span>
          </div>
        </div>

        <div className="space-y-3">
          {expenses.map((exp) => (
            <div
              key={exp.id}
              className="rounded-[12px] border border-line bg-surface p-5 shadow-token space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-primary">
                      {exp.id}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-ivory text-ink border border-line">
                      {exp.category}
                    </span>
                    {exp.requiresDualApproval && (
                      <span className="text-[10px] font-medium text-danger px-2 py-0.5 rounded-full bg-danger/10 border border-danger/20">
                        Dual Signoff Required (&gt; 5,000 EGP)
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-ink text-base">
                    {locale === 'ar' ? exp.titleAr : exp.title}
                  </h3>
                  <div className="text-xs text-ink-soft">
                    Requester: <strong>{exp.requesterName}</strong> &bull; Pocket: {exp.pocketId}
                  </div>
                </div>

                <div className="text-end">
                  <div className="font-mono font-bold text-xl text-ink tabular-nums">
                    {formatEGP(exp.amountMinor, locale)}
                  </div>
                </div>
              </div>

              {/* 5-Step Approval Stepper */}
              <div className="grid grid-cols-5 gap-2 pt-2 border-t border-line text-center text-xs">
                <div
                  className={cn(
                    'p-2 rounded-[6px] border text-[11px] font-semibold',
                    exp.currentStep === 'draft'
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-line bg-ivory text-ink'
                  )}
                >
                  1. {t('stepDraft')}
                </div>
                <div
                  className={cn(
                    'p-2 rounded-[6px] border text-[11px] font-semibold',
                    exp.currentStep === 'submitted'
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-line bg-ivory text-ink'
                  )}
                >
                  2. {t('stepSubmitted')}
                </div>
                <div
                  className={cn(
                    'p-2 rounded-[6px] border text-[11px] font-semibold',
                    exp.currentStep === 'track_head'
                      ? 'border-primary bg-primary/10 text-primary animate-pulse'
                      : exp.trackHeadApproved
                      ? 'border-[var(--success)] bg-[var(--success)]/10 text-[var(--success)]'
                      : 'border-line bg-ivory text-ink-soft'
                  )}
                >
                  3. {t('stepTrackHead')}
                </div>
                <div
                  className={cn(
                    'p-2 rounded-[6px] border text-[11px] font-semibold',
                    exp.currentStep === 'treasurer'
                      ? 'border-primary bg-primary/10 text-primary animate-pulse'
                      : exp.treasurerApproved
                      ? 'border-[var(--success)] bg-[var(--success)]/10 text-[var(--success)]'
                      : 'border-line bg-ivory text-ink-soft'
                  )}
                >
                  4. {t('stepTreasurer')}
                </div>
                <div
                  className={cn(
                    'p-2 rounded-[6px] border text-[11px] font-semibold',
                    exp.currentStep === 'paid'
                      ? 'border-[var(--success)] bg-[var(--success)]/10 text-[var(--success)]'
                      : 'border-line bg-ivory text-ink-soft'
                  )}
                >
                  5. {t('stepPaid')}
                </div>
              </div>

              {/* Step Action Buttons */}
              {exp.currentStep !== 'paid' && isPeriodOpen && (
                <div className="pt-2 flex items-center justify-end gap-2 border-t border-line">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleAdvanceExpenseStep(exp.id, 'reject')}
                    className="h-8 text-xs text-danger min-h-[32px]"
                  >
                    {t('rejectBtn')}
                  </Button>
                  <Button
                    type="button"
                    variant="default"
                    size="sm"
                    onClick={() => handleAdvanceExpenseStep(exp.id, 'approve')}
                    className="h-8 text-xs min-h-[32px]"
                  >
                    <Check className="size-3.5 stroke-[1.5] me-1" />
                    {exp.currentStep === 'treasurer' ? t('payoutBtn') : t('approveBtn')}
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 4. IMMUTABLE DOUBLE-ENTRY LEDGER TABLE */}
      <section aria-labelledby="ledger-heading" className="space-y-4">
        <div>
          <h2 id="ledger-heading" className="font-display font-semibold text-ink text-lg">
            {t('ledgerTitle')}
          </h2>
          <p className="text-xs text-ink-soft mt-0.5">
            {t('ledgerNotice')}
          </p>
        </div>

        <div className="rounded-[10px] border border-line bg-surface shadow-token overflow-x-auto">
          <table className="w-full text-start text-xs border-collapse">
            <thead>
              <tr className="border-b border-line bg-ivory/50 text-ink-soft font-medium">
                <th className="py-2.5 px-4 text-start">{t('colTimestamp')}</th>
                <th className="py-2.5 px-4 text-start">{t('colGroupId')}</th>
                <th className="py-2.5 px-4 text-start">{t('colPocket')}</th>
                <th className="py-2.5 px-4 text-start">{t('colDescription')}</th>
                <th className="py-2.5 px-4 text-end">{t('colDebit')}</th>
                <th className="py-2.5 px-4 text-end">{t('colCredit')}</th>
                <th className="py-2.5 px-4 text-start">{t('colStatus')}</th>
                <th className="py-2.5 px-4 text-end">{t('colActions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {ledger.map((entry) => (
                <tr
                  key={entry.id}
                  className={cn(
                    'hover:bg-ivory/30 transition-colors',
                    entry.status === 'reversed' && 'opacity-60 bg-ivory/20'
                  )}
                >
                  <td className="py-3 px-4 font-mono tabular-nums text-ink-soft">
                    {entry.timestamp}
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums font-semibold text-ink">
                    {entry.groupId}
                  </td>
                  <td className="py-3 px-4 text-ink-soft font-mono">
                    {entry.pocketId}
                  </td>
                  <td className="py-3 px-4 text-ink">
                    <div>{locale === 'ar' ? entry.descriptionAr : entry.description}</div>
                    {entry.reversalOfId && (
                      <span className="text-[10px] text-primary font-mono block">
                        Balanced Reversal of {entry.reversalOfId}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-end font-mono tabular-nums font-bold text-danger">
                    {entry.entryType === 'debit'
                      ? formatEGP(entry.amountMinor, locale)
                      : '—'}
                  </td>
                  <td className="py-3 px-4 text-end font-mono tabular-nums font-bold text-[var(--success)]">
                    {entry.entryType === 'credit'
                      ? formatEGP(entry.amountMinor, locale)
                      : '—'}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={cn(
                        'px-2 py-0.5 rounded-full text-[10px] font-semibold border',
                        entry.status === 'posted'
                          ? 'border-[var(--success)]/30 text-[var(--success)] bg-[var(--success)]/10'
                          : 'border-brass/30 text-brass bg-brass/10'
                      )}
                    >
                      {entry.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-end">
                    {entry.status === 'posted' && !entry.reversalOfId && isPeriodOpen ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleReverseEntry(entry)}
                        className="h-7 text-xs text-ink-soft hover:text-danger min-h-[32px]"
                      >
                        <RotateCcw className="size-3 stroke-[1.5] me-1" />
                        {t('reverseAction')}
                      </Button>
                    ) : (
                      <span className="text-[11px] text-ink-soft">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* RECORD INCOME MODAL */}
      {incomeModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40"
        >
          <div className="w-full max-w-md rounded-[16px] border border-line bg-surface p-6 shadow-token space-y-4 relative">
            <div className="flex items-center justify-between pb-2 border-b border-line">
              <h3 className="font-display font-semibold text-ink text-base">
                {t('recordIncome')}
              </h3>
              <button
                type="button"
                onClick={() => setIncomeModalOpen(false)}
                className="size-8 rounded-[8px] text-ink-soft hover:text-ink hover:bg-ivory flex items-center justify-center cursor-pointer"
                aria-label="Close"
              >
                <X className="size-4 stroke-[1.5]" />
              </button>
            </div>

            <form onSubmit={handleRecordIncome} className="space-y-4 pt-1">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">{t('amountLabel')}</label>
                <Input
                  type="number"
                  value={incomeAmountEgp}
                  onChange={(e) => setIncomeAmountEgp(e.target.value)}
                  className="h-10 text-xs bg-surface border-line font-mono tabular-nums"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">Target Pocket</label>
                <select
                  value={incomePocketId}
                  onChange={(e) => setIncomePocketId(e.target.value)}
                  className="w-full h-10 px-3 rounded-[8px] border border-line bg-surface text-xs text-ink"
                >
                  {pockets.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">Deposit Description</label>
                <Input
                  value={incomeDesc}
                  onChange={(e) => setIncomeDesc(e.target.value)}
                  placeholder="e.g. InstaPay transfer reference #99410"
                  className="h-10 text-xs bg-surface border-line"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-line">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIncomeModalOpen(false)}
                  className="min-h-[40px] text-xs"
                >
                  Cancel
                </Button>
                <Button type="submit" variant="default" className="min-h-[40px] text-xs">
                  <Check className="size-3.5 stroke-[1.5] me-1.5" />
                  Post Income
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* BALANCED POCKET TRANSFER MODAL */}
      {transferModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40"
        >
          <div className="w-full max-w-md rounded-[16px] border border-line bg-surface p-6 shadow-token space-y-4 relative">
            <div className="flex items-center justify-between pb-2 border-b border-line">
              <h3 className="font-display font-semibold text-ink text-base">
                {t('balancedTransfer')}
              </h3>
              <button
                type="button"
                onClick={() => setTransferModalOpen(false)}
                className="size-8 rounded-[8px] text-ink-soft hover:text-ink hover:bg-ivory flex items-center justify-center cursor-pointer"
                aria-label="Close"
              >
                <X className="size-4 stroke-[1.5]" />
              </button>
            </div>

            <form onSubmit={handleBalancedTransfer} className="space-y-4 pt-1">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">Source Pocket (Debit)</label>
                <select
                  value={transferSource}
                  onChange={(e) => setTransferSource(e.target.value)}
                  className="w-full h-10 px-3 rounded-[8px] border border-line bg-surface text-xs text-ink"
                >
                  {pockets.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">Destination Pocket (Credit)</label>
                <select
                  value={transferDest}
                  onChange={(e) => setTransferDest(e.target.value)}
                  className="w-full h-10 px-3 rounded-[8px] border border-line bg-surface text-xs text-ink"
                >
                  {pockets.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">{t('amountLabel')}</label>
                <Input
                  type="number"
                  value={transferAmountEgp}
                  onChange={(e) => setTransferAmountEgp(e.target.value)}
                  className="h-10 text-xs bg-surface border-line font-mono tabular-nums"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-line">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setTransferModalOpen(false)}
                  className="min-h-[40px] text-xs"
                >
                  Cancel
                </Button>
                <Button type="submit" variant="default" className="min-h-[40px] text-xs">
                  <ArrowRightLeft className="size-3.5 stroke-[1.5] me-1.5" />
                  Execute Balanced Transfer
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SUBMIT EXPENSE REQUEST MODAL */}
      {expenseModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40"
        >
          <div className="w-full max-w-md rounded-[16px] border border-line bg-surface p-6 shadow-token space-y-4 relative">
            <div className="flex items-center justify-between pb-2 border-b border-line">
              <h3 className="font-display font-semibold text-ink text-base">
                {t('expenseWorkflow')}
              </h3>
              <button
                type="button"
                onClick={() => setExpenseModalOpen(false)}
                className="size-8 rounded-[8px] text-ink-soft hover:text-ink hover:bg-ivory flex items-center justify-center cursor-pointer"
                aria-label="Close"
              >
                <X className="size-4 stroke-[1.5]" />
              </button>
            </div>

            <form onSubmit={handleExpenseSubmit} className="space-y-4 pt-1">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">Expense Title / Item</label>
                <Input
                  value={expenseTitle}
                  onChange={(e) => setExpenseTitle(e.target.value)}
                  placeholder="e.g. Hall Stage Backdrop Banner"
                  className="h-10 text-xs bg-surface border-line"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">{t('amountLabel')}</label>
                <Input
                  type="number"
                  value={expenseAmountEgp}
                  onChange={(e) => setExpenseAmountEgp(e.target.value)}
                  className="h-10 text-xs bg-surface border-line font-mono tabular-nums"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">Target Budget Pocket</label>
                <select
                  value={expensePocketId}
                  onChange={(e) => setExpensePocketId(e.target.value)}
                  className="w-full h-10 px-3 rounded-[8px] border border-line bg-surface text-xs text-ink"
                >
                  {pockets.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">{t('categoryLabel')}</label>
                <Input
                  value={expenseCategory}
                  onChange={(e) => setExpenseCategory(e.target.value)}
                  className="h-10 text-xs bg-surface border-line"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-line">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setExpenseModalOpen(false)}
                  className="min-h-[40px] text-xs"
                >
                  Cancel
                </Button>
                <Button type="submit" variant="default" className="min-h-[40px] text-xs">
                  <Check className="size-3.5 stroke-[1.5] me-1.5" />
                  {t('submitRequest')}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* REOPEN PERIOD MODAL (AUDIT JUSTIFICATION REQUIRED) */}
      {reopenModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40"
        >
          <div className="w-full max-w-md rounded-[16px] border border-line bg-surface p-6 shadow-token space-y-4 relative">
            <div className="flex items-center justify-between pb-2 border-b border-line">
              <h3 className="font-display font-semibold text-ink text-base">
                {t('reopenPeriod')}
              </h3>
              <button
                type="button"
                onClick={() => setReopenModalOpen(false)}
                className="size-8 rounded-[8px] text-ink-soft hover:text-ink hover:bg-ivory flex items-center justify-center cursor-pointer"
                aria-label="Close"
              >
                <X className="size-4 stroke-[1.5]" />
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-ink-soft">
                {t('auditReasonPrompt')}. This action is permanently logged to the University Youth Care audit ledger.
              </p>

              <textarea
                rows={3}
                value={auditReason}
                onChange={(e) => setAuditReason(e.target.value)}
                placeholder="Formal audit reason for period reopening..."
                className="w-full p-2.5 rounded-[8px] border border-line bg-surface text-xs text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                required
              />

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-line">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setReopenModalOpen(false)}
                  className="min-h-[40px] text-xs"
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="default"
                  onClick={() => {
                    if (!auditReason.trim()) return;
                    setIsPeriodOpen(true);
                    setReopenModalOpen(false);
                    setAuditReason('');
                  }}
                  className="min-h-[40px] text-xs"
                >
                  Confirm Reopen
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
