'use client';

import * as React from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { StatTile } from '@/components/ui/stat-tile';
import { DataTable, ColumnDef } from '@/components/ui/data-table';
import { KanbanBoard, KanbanColumn, KanbanTask } from '@/components/ui/kanban';
import { ApprovalStepper, ApprovalStep } from '@/components/ui/approval-stepper';
import { QrTicketCard } from '@/components/ui/qr-ticket';
import { DatePicker } from '@/components/ui/date-picker';
import { FileDropzone } from '@/components/ui/file-dropzone';
import { VerifiedBadge } from '@/components/ui/verified-badge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  formatEGP,
  allocateLargestRemainder,
  addMoney,
  MinorUnits,
} from '@/lib/money';
import {
  ClipboardList,
  FileUp,
  LayoutDashboard,
  QrCode,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface RosterMember extends Record<string, unknown> {
  id: string;
  name: string;
  role: string;
  committee: string;
  joined: string;
  status: string;
}

interface StudioDashboardProps {
  initialRoster: RosterMember[];
}

const COMMITTEE_RATIOS = [3, 2, 2]; // Tech : Logistics : Media

export function StudioDashboard({ initialRoster }: StudioDashboardProps) {
  const locale = useLocale() as 'ar' | 'en';
  const t = useTranslations('studioPage');
  const tCommon = useTranslations('common');

  const [activeTab, setActiveTab] = React.useState<
    'overview' | 'tasks' | 'governance' | 'passes' | 'finances' | 'documents'
  >('overview');

  // Kanban Tasks State
  const [tasks, setTasks] = React.useState<KanbanTask[]>([
    {
      id: 'task-1',
      title: t('taskDesign'),
      description: 'إعداد الشاشات واللوحات الإرشادية لقاعات المؤتمر',
      columnId: 'col-todo',
      priority: 'high',
      assignee: 'سارة إبراهيم',
      dueDate: '2026-11-18',
      tags: ['الهوية', 'التصميم'],
    },
    {
      id: 'task-2',
      title: t('taskSponsor'),
      description: 'حصر المزايا المقدمة لشركاء التوظيف ورعاة الجوائز',
      columnId: 'col-inprogress',
      priority: 'medium',
      assignee: 'أحمد النجار',
      dueDate: '2026-11-20',
      tags: ['الرعاية', 'الشراكات'],
    },
    {
      id: 'task-3',
      title: t('taskPermits'),
      description: 'تقديم طلب الحجز المركزي والتنسيق مع أمن الحرم الجامعي',
      columnId: 'col-review',
      priority: 'high',
      assignee: 'كريم خالد',
      dueDate: '2026-11-22',
      tags: ['التصاريح', 'اللوجستيات'],
    },
    {
      id: 'task-4',
      title: t('taskVolunteers'),
      description: 'تنظيم ورشة محاكاة البروتوكول وإدارة الحشود',
      columnId: 'col-done',
      priority: 'low',
      assignee: 'نور الدين سليم',
      dueDate: '2026-11-15',
      tags: ['التدريب', 'الميدان'],
    },
  ]);

  const kanbanColumns: KanbanColumn[] = [
    { id: 'col-todo', title: tCommon('pending') },
    { id: 'col-inprogress', title: t('stageReview') },
    { id: 'col-review', title: t('stagePendingVenue') },
    { id: 'col-done', title: t('stageApproved') },
  ];

  const handleTaskMove = (taskId: string, targetColId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, columnId: targetColId } : task
      )
    );
  };

  // Approval Stepper State
  const [approvalSteps, setApprovalSteps] = React.useState<ApprovalStep[]>([
    {
      id: 'step-1',
      title: t('stageReview'),
      roleName: t('auditRequester'),
      actorName: 'سيف الدين عثمان',
      timestamp: '2026-11-01 10:15',
      status: 'completed',
      notes: 'تم إرفاق جدول أعمال الفعالية وتكلفة التجهيزات',
    },
    {
      id: 'step-2',
      title: t('rolePresident'),
      roleName: t('auditLeader'),
      actorName: 'كريم خالد عبد الرحمن',
      timestamp: '2026-11-02 14:30',
      status: 'completed',
      notes: 'تمت المراجعة والمطابقة مع خطة النشاط المعتمدة',
    },
    {
      id: 'step-3',
      title: 'الاعتماد الأكاديمي',
      roleName: t('auditAdvisor'),
      actorName: 'د. طارق الحفناوي',
      timestamp: '2026-11-04 09:00',
      status: 'completed',
      notes: 'تمت الموافقة من المشرف الأكاديمي للجمعية العلمية',
    },
    {
      id: 'step-4',
      title: 'رعاية الشباب المركزية',
      roleName: t('auditYouthCare'),
      actorName: 'أ. محمود رضوان',
      timestamp: '2026-11-07 11:20',
      status: 'current',
      notes: 'قيد تدقيق خطة السلامة وتأمين القاعة',
    },
    {
      id: 'step-5',
      title: 'الصرف المالي والدعم',
      roleName: 'إدارة الحسابات الجامعية',
      status: 'upcoming',
    },
  ]);

  // Demo user for self-approval demonstration
  const [currentUserRole, setCurrentUserRole] = React.useState<
    'student' | 'youthCare'
  >('student');

  // Interactive Money State
  const [budgetTotalMinor, setBudgetTotalMinor] = React.useState<MinorUnits>(1000000); // 10,000.00 EGP in piastres
  const allocations = React.useMemo(() => {
    return allocateLargestRemainder(budgetTotalMinor, COMMITTEE_RATIOS);
  }, [budgetTotalMinor]);

  const allocatedSum = React.useMemo(() => {
    return addMoney(...allocations);
  }, [allocations]);

  // Date picker state
  const [selectedEventDate, setSelectedEventDate] = React.useState<Date | null>(
    new Date('2026-11-20')
  );

  // Data Table Column Definitions
  const rosterColumns: ColumnDef<RosterMember>[] = [
    {
      id: 'id',
      header: 'رقم القيد',
      accessorKey: 'id',
      sortable: true,
      numeric: true,
    },
    {
      id: 'name',
      header: 'اسم العضو',
      accessorKey: 'name',
      sortable: true,
    },
    {
      id: 'role',
      header: 'الصفة التنظيمية',
      accessorKey: 'role',
      sortable: true,
    },
    {
      id: 'committee',
      header: 'اللجنة المعنية',
      accessorKey: 'committee',
      sortable: true,
    },
    {
      id: 'joined',
      header: 'تاريخ الانضمام',
      accessorKey: 'joined',
      sortable: true,
      numeric: true,
    },
    {
      id: 'status',
      header: tCommon('status'),
      accessorKey: 'status',
      cell: (row) => (
        <Badge variant={row.status === tCommon('active') ? 'success' : 'outline'}>
          {String(row.status)}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Banner & Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-line">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <VerifiedBadge size="sm" />
            <span className="text-xs text-ink-soft">
              {t('sampleClub')} &middot; جامعة القاهرة
            </span>
          </div>
          <h1 className="font-display text-2xl lg:text-3xl font-semibold text-ink">
            {t('title')}
          </h1>
          <p className="text-sm text-ink-soft mt-1 max-w-2xl">
            {t('subtitle')}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="default"
            onClick={() => setActiveTab('documents')}
            className="gap-2"
          >
            <FileUp className="size-4" strokeWidth={1.5} />
            <span>{t('tabUploads')}</span>
          </Button>

          <Button
            variant="default"
            size="default"
            onClick={() => setActiveTab('passes')}
            className="gap-2"
          >
            <QrCode className="size-4" strokeWidth={1.5} />
            <span>{t('tabTicketPreview')}</span>
          </Button>
        </div>
      </div>

      {/* Enterprise Stat Tiles with Nile Sparklines & Calculation Formulas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatTile
          title={t('metricAttendance')}
          value="88.4%"
          changePercent={4.2}
          changePeriodLabel={locale === 'ar' ? 'مقارنة بالفصل السابق' : 'vs last term'}
          sparklineData={[65, 72, 70, 78, 82, 85, 88.4]}
          formula="Count(ConfirmedAttendees) / Count(RegisteredStudents) * 100"
        />

        <StatTile
          title={t('metricApprovedEvents')}
          value={14}
          changePercent={16.6}
          changePeriodLabel={locale === 'ar' ? 'مقارنة بالعام الماضي' : 'vs last year'}
          sparklineData={[4, 6, 8, 9, 11, 12, 14]}
          formula="Sum(Events WHERE Status == 'OfficiallyApproved')"
        />

        <StatTile
          title={t('metricActiveVolunteers')}
          value={120}
          changePercent={18.0}
          changePeriodLabel={locale === 'ar' ? 'كوادر معتمدة' : 'verified staff'}
          sparklineData={[80, 85, 92, 100, 108, 115, 120]}
          formula="Count(RosterMembers WHERE ParticipationHours >= 30)"
        />

        <StatTile
          title={t('metricCompliance')}
          value="99.2%"
          changePercent={0.5}
          changePeriodLabel={locale === 'ar' ? 'حوكمة رعاية الشباب' : 'youth care audit'}
          sparklineData={[95, 96.5, 97, 98, 98.8, 99.0, 99.2]}
          formula="100 - (Count(BylawViolations) / Count(TotalActivities) * 100)"
        />
      </div>

      {/* Navigation Tabs Bar */}
      <div className="flex border-b border-line overflow-x-auto gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          className={cn(
            'flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap cursor-pointer',
            activeTab === 'overview'
              ? 'border-primary text-primary font-semibold'
              : 'border-transparent text-ink-soft hover:text-ink'
          )}
        >
          <LayoutDashboard className="size-4" strokeWidth={1.5} />
          <span>{t('tabOverview')}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('tasks')}
          className={cn(
            'flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap cursor-pointer',
            activeTab === 'tasks'
              ? 'border-primary text-primary font-semibold'
              : 'border-transparent text-ink-soft hover:text-ink'
          )}
        >
          <ClipboardList className="size-4" strokeWidth={1.5} />
          <span>{t('tabTasks')}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('governance')}
          className={cn(
            'flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap cursor-pointer',
            activeTab === 'governance'
              ? 'border-primary text-primary font-semibold'
              : 'border-transparent text-ink-soft hover:text-ink'
          )}
        >
          <ShieldCheck className="size-4" strokeWidth={1.5} />
          <span>{t('tabGovernance')}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('passes')}
          className={cn(
            'flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap cursor-pointer',
            activeTab === 'passes'
              ? 'border-primary text-primary font-semibold'
              : 'border-transparent text-ink-soft hover:text-ink'
          )}
        >
          <QrCode className="size-4" strokeWidth={1.5} />
          <span>{t('tabTicketPreview')}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('finances')}
          className={cn(
            'flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap cursor-pointer',
            activeTab === 'finances'
              ? 'border-primary text-primary font-semibold'
              : 'border-transparent text-ink-soft hover:text-ink'
          )}
        >
          <Wallet className="size-4" strokeWidth={1.5} />
          <span>{t('tabFinances')}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('documents')}
          className={cn(
            'flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap cursor-pointer',
            activeTab === 'documents'
              ? 'border-primary text-primary font-semibold'
              : 'border-transparent text-ink-soft hover:text-ink'
          )}
        >
          <FileUp className="size-4" strokeWidth={1.5} />
          <span>{t('tabUploads')}</span>
        </button>
      </div>

      {/* Tab 1: Overview & Responsive Data Table */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-ink">
                {t('rosterHeading')}
              </h3>
              <p className="text-xs text-ink-soft mt-0.5">
                سجل الكوادر المعتمدة مع خاصية التصدير المحمي بـ UTF-8 BOM للأجهزة
              </p>
            </div>
          </div>

          <DataTable<RosterMember>
            columns={rosterColumns}
            data={initialRoster}
            searchKey="name"
            searchPlaceholder="بحث باسم العضو أو اللجنة..."
            totalRecords={initialRoster.length}
            pageSize={10}
            filenamePrefix="mehwar-roster"
          />
        </div>
      )}

      {/* Tab 2: Accessible Kanban Board */}
      {activeTab === 'tasks' && (
        <div className="space-y-6">
          <div>
            <h3 className="font-display text-lg font-semibold text-ink">
              {t('tabTasks')}
            </h3>
            <p className="text-xs text-ink-soft mt-0.5">
              إدارة المهام الميدانية مع إمكانية السحب والإفلات أو النقل باستخدام لوحة المفاتيح
            </p>
          </div>

          <KanbanBoard
            columns={kanbanColumns}
            tasks={tasks}
            onTaskMove={handleTaskMove}
          />
        </div>
      )}

      {/* Tab 3: Governance Audit Stepper & Self-Approval Prevention */}
      {activeTab === 'governance' && (
        <div className="space-y-6 max-w-3xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-[12px] bg-ivory border border-line">
            <div>
              <span className="text-xs font-semibold text-ink-soft block">
                محاكاة المستخدم النشط لفحص منع الاعتماد الذاتي
              </span>
              <span className="text-xs text-ink font-medium">
                {currentUserRole === 'student'
                  ? 'مقدم الطلب (سيف الدين عثمان) - سيتم حظر زر الاعتماد'
                  : 'مدير رعاية الشباب (أ. محمود رضوان) - مصرح بالاعتماد'}
              </span>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setCurrentUserRole((prev) =>
                  prev === 'student' ? 'youthCare' : 'student'
                )
              }
            >
              تبديل دور المستخدم
            </Button>
          </div>

          <ApprovalStepper
            steps={approvalSteps}
            requesterId="student-user-1"
            currentUserId={
              currentUserRole === 'student' ? 'student-user-1' : 'official-user-2'
            }
            onApprove={() => {
              setApprovalSteps((prev) =>
                prev.map((step) =>
                  step.id === 'step-4'
                    ? { ...step, status: 'completed', timestamp: '2026-11-07 14:00' }
                    : step
                )
              );
            }}
            onReject={() => {
              setApprovalSteps((prev) =>
                prev.map((step) =>
                  step.id === 'step-4'
                    ? { ...step, status: 'rejected', timestamp: '2026-11-07 14:00' }
                    : step
                )
              );
            }}
          />
        </div>
      )}

      {/* Tab 4: QR Ticket Card & .ics Download */}
      {activeTab === 'passes' && (
        <div className="space-y-6">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="font-display text-lg font-semibold text-ink">
              {t('tabTicketPreview')}
            </h3>
            <p className="text-xs text-ink-soft mt-1">
              تصريح دخول رقمي بمعيار Luma مزود برمز استجابة سريع ودعم تقويم iCalendar
            </p>
          </div>

          <QrTicketCard
            eventTitle={t('sampleEvent')}
            hostOrg={t('sampleClub')}
            venue={t('sampleVenue')}
            dateTimeDisplay="الجمعة 20 نوفمبر 2026 &middot; 10:00 ص"
            startDateIso="2026-11-20T08:00:00Z"
            endDateIso="2026-11-20T18:00:00Z"
            attendeeName={t('sampleAttendee')}
            ticketId="MHW-2026-88412"
            seatNumber="GA-104"
            tier="delegate"
          />
        </div>
      )}

      {/* Tab 5: Integer Minor Units & Largest Remainder Apportionment */}
      {activeTab === 'finances' && (
        <div className="space-y-6 max-w-4xl">
          <div className="p-6 rounded-[14px] border border-line bg-surface shadow-token space-y-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-ink">
                {t('financialOverview')}
              </h3>
              <p className="text-xs text-ink-soft mt-1 leading-relaxed">
                {t('largestRemainderExplanation')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-[10px] bg-ivory border border-line">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-ink-soft">
                    {t('allocatedTotal')}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setBudgetTotalMinor((prev) => Math.max(100000, prev - 100000))}
                      className="size-5 rounded border border-line bg-surface text-ink text-xs flex items-center justify-center hover:bg-ivory"
                      title="-1,000 EGP"
                    >
                      -
                    </button>
                    <button
                      type="button"
                      onClick={() => setBudgetTotalMinor((prev) => prev + 100000)}
                      className="size-5 rounded border border-line bg-surface text-ink text-xs flex items-center justify-center hover:bg-ivory"
                      title="+1,000 EGP"
                    >
                      +
                    </button>
                  </div>
                </div>
                <span className="font-display text-xl font-semibold text-ink tabular-nums">
                  {formatEGP(budgetTotalMinor, locale)}
                </span>
                <span className="text-[11px] text-ink-soft block mt-1 font-mono">
                  {budgetTotalMinor.toLocaleString('en-US')} قرشًا
                </span>
              </div>

              <div className="p-4 rounded-[10px] bg-ivory border border-line">
                <span className="text-xs text-ink-soft block mb-1">
                  نسب التوزيع (لجان: 3 : 2 : 2)
                </span>
                <span className="font-display text-xl font-semibold text-primary tabular-nums">
                  3 : 2 : 2
                </span>
                <span className="text-[11px] text-ink-soft block mt-1">
                  إجمالي الحصص: 7 أجزاء متساوية
                </span>
              </div>

              <div className="p-4 rounded-[10px] bg-ivory border border-line">
                <span className="text-xs text-ink-soft block mb-1">
                  مجموع الأجزاء الموزعة
                </span>
                <span className="font-display text-xl font-semibold text-[var(--success)] tabular-nums">
                  {formatEGP(allocatedSum, locale)}
                </span>
                <span className="text-[11px] text-[var(--success)] block mt-1 font-medium">
                  مطابقة تامة 100% دون فقدان قروش
                </span>
              </div>
            </div>

            {/* Allocated Breakdown */}
            <div className="pt-4 border-t border-line space-y-3">
              <h4 className="font-semibold text-sm text-ink">
                توزيع الميزانية الفعلي على اللجان التنفيذية
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-[10px] border border-line bg-surface">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium text-xs text-ink">{t('committeeTech')}</span>
                    <span className="text-xs font-semibold text-primary">حصة 3/7</span>
                  </div>
                  <div className="font-display text-lg font-semibold text-ink tabular-nums">
                    {formatEGP(allocations[0] || 0, locale)}
                  </div>
                  <div className="text-[11px] text-ink-soft font-mono">
                    {(allocations[0] || 0).toLocaleString('en-US')} قرشًا
                  </div>
                </div>

                <div className="p-3.5 rounded-[10px] border border-line bg-surface">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium text-xs text-ink">{t('committeeLogistics')}</span>
                    <span className="text-xs font-semibold text-primary">حصة 2/7</span>
                  </div>
                  <div className="font-display text-lg font-semibold text-ink tabular-nums">
                    {formatEGP(allocations[1] || 0, locale)}
                  </div>
                  <div className="text-[11px] text-ink-soft font-mono">
                    {(allocations[1] || 0).toLocaleString('en-US')} قرشًا
                  </div>
                </div>

                <div className="p-3.5 rounded-[10px] border border-line bg-surface">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium text-xs text-ink">{t('committeeMedia')}</span>
                    <span className="text-xs font-semibold text-primary">حصة 2/7</span>
                  </div>
                  <div className="font-display text-lg font-semibold text-ink tabular-nums">
                    {formatEGP(allocations[2] || 0, locale)}
                  </div>
                  <div className="text-[11px] text-ink-soft font-mono">
                    {(allocations[2] || 0).toLocaleString('en-US')} قرشًا
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 6: File Dropzone & Bilingual Date Picker */}
      {activeTab === 'documents' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {/* File Dropzone */}
          <div className="p-6 rounded-[14px] border border-line bg-surface shadow-token space-y-4">
            <div>
              <h3 className="font-display text-base font-semibold text-ink">
                {t('tabUploads')}
              </h3>
              <p className="text-xs text-ink-soft mt-0.5">
                فحص حجم الملفات (5 ميجابايت للصور و10 ميجابايت لمستندات PDF) لرفعها إلى سحابة التخزين الآمنة
              </p>
            </div>

            <FileDropzone />
          </div>

          {/* Bilingual Gregorian Date Picker */}
          <div className="p-6 rounded-[14px] border border-line bg-surface shadow-token space-y-4">
            <div>
              <h3 className="font-display text-base font-semibold text-ink">
                جدولة الفعاليات (التقويم الميلادي)
              </h3>
              <p className="text-xs text-ink-soft mt-0.5">
                استعراض أسماء الشهور الميلادية باللغة العربية مع أرقام غربية (0-9)
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-ink-soft block">
                تاريخ انعقاد الفعالية المحدد
              </label>
              <DatePicker
                value={selectedEventDate}
                onChange={setSelectedEventDate}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
