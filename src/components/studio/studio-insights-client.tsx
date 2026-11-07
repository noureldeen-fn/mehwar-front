'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  LabelList,
  CartesianGrid,
} from 'recharts';
import { Organization, StudioMember } from '@/lib/data';
import { useTheme } from '@/providers/theme-provider';
import {
  BarChart3,
  TrendingUp,
  Clock,
  CheckSquare,
  Users,
  Wallet,
  ShieldCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Strict Ordered Chart Palette (MUST use ONLY this exact order)
const CHART_PALETTE = [
  '#0F6E66', // 1. Nile
  '#C23B22', // 2. Vermilion
  '#B8893A', // 3. Brass
  '#2459A8', // 4. Blue
  '#7A4FA0', // 5. Violet
  '#4A5263', // 6. Slate
] as const;

interface StudioInsightsClientProps {
  activity: Organization;
  members: StudioMember[];
}

export function StudioInsightsClient({
  activity,
  members,
}: StudioInsightsClientProps) {
  const t = useTranslations('studioInsights');
  const locale = useLocale();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  const [activeTab, setActiveTab] = React.useState<'overview' | 'tracks' | 'members'>('overview');

  // Standardized 7 Core Telemetry Metrics with exact definitions
  const metrics = [
    {
      key: 'attendance_rate',
      label: t('metricAttendance'),
      value: '92.4%',
      formula: t('formulaAttendance'),
      color: CHART_PALETTE[0],
      icon: Clock,
    },
    {
      key: 'task_on_time_rate',
      label: t('metricTaskOnTime'),
      value: '88.0%',
      formula: t('formulaTaskOnTime'),
      color: CHART_PALETTE[1],
      icon: CheckSquare,
    },
    {
      key: 'session_delivery_rate',
      label: t('metricSessionDelivery'),
      value: '100.0%',
      formula: t('formulaSessionDelivery'),
      color: CHART_PALETTE[2],
      icon: TrendingUp,
    },
    {
      key: 'active_member_rate',
      label: t('metricActiveMembers'),
      value: '94.2%',
      formula: t('formulaActiveMembers'),
      color: CHART_PALETTE[3],
      icon: Users,
    },
    {
      key: 'member_retention',
      label: t('metricMemberRetention'),
      value: '98.5%',
      formula: t('formulaMemberRetention'),
      color: CHART_PALETTE[4],
      icon: ShieldCheck,
    },
    {
      key: 'budget_utilization',
      label: t('metricBudgetUtilization'),
      value: '58.2%',
      formula: t('formulaBudgetUtilization'),
      color: CHART_PALETTE[5],
      icon: Wallet,
    },
    {
      key: 'performance_index',
      label: t('metricPerformanceIndex'),
      value: '91.8',
      formula: t('formulaPerformanceIndex'),
      color: CHART_PALETTE[0],
      icon: BarChart3,
    },
  ];

  // Weekly Telemetry Trend (Direct Data Labels required)
  const weeklyData = [
    { week: 'W1', attendance: 88, tasks: 82, delivery: 100 },
    { week: 'W2', attendance: 91, tasks: 85, delivery: 100 },
    { week: 'W3', attendance: 89, tasks: 86, delivery: 95 },
    { week: 'W4', attendance: 93, tasks: 88, delivery: 100 },
    { week: 'W5', attendance: 92, tasks: 90, delivery: 100 },
    { week: 'W6', attendance: 94, tasks: 88, delivery: 100 },
  ];

  // Track Comparison Data
  const trackComparisonData = [
    { name: 'Web & Systems', attendance: 94, tasks: 92, members: 45 },
    { name: 'Logistics', attendance: 88, tasks: 85, members: 32 },
    { name: 'Finance', attendance: 91, tasks: 89, members: 12 },
    { name: 'PR & Media', attendance: 86, tasks: 80, members: 28 },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="size-5 text-primary stroke-[1.5]" />
            <h1 className="font-display text-xl md:text-2xl font-bold text-ink">
              {t('title')}
            </h1>
          </div>
          <p className="text-xs md:text-sm text-ink-soft mt-0.5">
            {locale === 'ar' ? activity.nameAr : activity.name} &bull; {t('subtitle')}
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="inline-flex rounded-[8px] border border-line bg-surface p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={cn(
              'px-3 py-1.5 rounded-[6px] font-medium transition-colors cursor-pointer',
              activeTab === 'overview'
                ? 'bg-ivory text-ink font-semibold shadow-sm'
                : 'text-ink-soft hover:text-ink'
            )}
          >
            {t('overviewTab')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('tracks')}
            className={cn(
              'px-3 py-1.5 rounded-[6px] font-medium transition-colors cursor-pointer',
              activeTab === 'tracks'
                ? 'bg-ivory text-ink font-semibold shadow-sm'
                : 'text-ink-soft hover:text-ink'
            )}
          >
            {t('tracksTab')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('members')}
            className={cn(
              'px-3 py-1.5 rounded-[6px] font-medium transition-colors cursor-pointer',
              activeTab === 'members'
                ? 'bg-ivory text-ink font-semibold shadow-sm'
                : 'text-ink-soft hover:text-ink'
            )}
          >
            {t('membersTab')}
          </button>
        </div>
      </div>

      {/* TAB 1: STANDARDIZED TELEMETRY (7 METRICS & WEEKLY TREND) */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* 7 Core Telemetry Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {metrics.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.key}
                  className="rounded-[10px] border border-line bg-surface p-4 shadow-token space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs text-ink-soft">
                    <span className="truncate">{m.label}</span>
                    <Icon className="size-3.5 stroke-[1.5] shrink-0" style={{ color: m.color }} />
                  </div>
                  <div className="text-2xl font-bold font-mono text-ink tabular-nums">
                    {m.value}
                  </div>
                  <div className="text-[10px] text-ink-soft truncate font-mono" title={m.formula}>
                    {m.formula}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Weekly Velocity Trend Line Chart */}
          <div className="rounded-[12px] border border-line bg-surface p-5 shadow-token space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-line">
              <div>
                <h3 className="font-semibold text-ink text-sm md:text-base">
                  {t('weeklyTelemetryTrend')}
                </h3>
                <p className="text-[11px] text-ink-soft">
                  Direct data labels on series, zero Reliance on color alone
                </p>
              </div>
            </div>

            <div className="h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid stroke={isDark ? '#262F40' : '#E3DDD1'} strokeDasharray="3 3" />
                  <XAxis dataKey="week" stroke={isDark ? '#AEB4C0' : '#4A5263'} fontSize={12} />
                  <YAxis domain={[70, 105]} stroke={isDark ? '#AEB4C0' : '#4A5263'} fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? '#161D2A' : '#FFFDF9',
                      borderColor: isDark ? '#262F40' : '#E3DDD1',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  {/* Series 1: Attendance with Direct Data Labels in Nile #0F6E66 */}
                  <Line
                    type="monotone"
                    dataKey="attendance"
                    stroke={CHART_PALETTE[0]}
                    strokeWidth={2}
                    dot={{ fill: CHART_PALETTE[0], r: 4 }}
                  >
                    <LabelList dataKey="attendance" position="top" fill={CHART_PALETTE[0]} fontSize={11} />
                  </Line>
                  {/* Series 2: Tasks with Direct Data Labels in Vermilion #C23B22 */}
                  <Line
                    type="monotone"
                    dataKey="tasks"
                    stroke={CHART_PALETTE[1]}
                    strokeWidth={2}
                    dot={{ fill: CHART_PALETTE[1], r: 4 }}
                  >
                    <LabelList dataKey="tasks" position="bottom" fill={CHART_PALETTE[1]} fontSize={11} />
                  </Line>
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TRACK COMPARISON */}
      {activeTab === 'tracks' && (
        <div className="space-y-6">
          <div className="rounded-[12px] border border-line bg-surface p-5 shadow-token space-y-4">
            <h3 className="font-semibold text-ink text-sm md:text-base">
              Track Performance Telemetry
            </h3>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trackComparisonData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid stroke={isDark ? '#262F40' : '#E3DDD1'} strokeDasharray="3 3" />
                  <XAxis dataKey="name" stroke={isDark ? '#AEB4C0' : '#4A5263'} fontSize={12} />
                  <YAxis domain={[0, 105]} stroke={isDark ? '#AEB4C0' : '#4A5263'} fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? '#161D2A' : '#FFFDF9',
                      borderColor: isDark ? '#262F40' : '#E3DDD1',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="attendance" fill={CHART_PALETTE[0]} radius={[4, 4, 0, 0]}>
                    <LabelList dataKey="attendance" position="top" fill={CHART_PALETTE[0]} fontSize={11} />
                  </Bar>
                  <Bar dataKey="tasks" fill={CHART_PALETTE[2]} radius={[4, 4, 0, 0]}>
                    <LabelList dataKey="tasks" position="top" fill={CHART_PALETTE[2]} fontSize={11} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-[10px] border border-line bg-surface shadow-token overflow-x-auto">
            <table className="w-full text-start text-xs border-collapse">
              <thead>
                <tr className="border-b border-line bg-ivory/50 text-ink-soft font-medium">
                  <th className="py-2.5 px-4 text-start">{t('trackHeader')}</th>
                  <th className="py-2.5 px-4 text-start">{t('membersHeader')}</th>
                  <th className="py-2.5 px-4 text-start">{t('attendanceHeader')}</th>
                  <th className="py-2.5 px-4 text-start">{t('taskHeader')}</th>
                  <th className="py-2.5 px-4 text-end">On-Time Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {trackComparisonData.map((tr) => (
                  <tr key={tr.name} className="hover:bg-ivory/30 transition-colors">
                    <td className="py-3 px-4 font-semibold text-ink">{tr.name}</td>
                    <td className="py-3 px-4 font-mono tabular-nums text-ink-soft">{tr.members}</td>
                    <td className="py-3 px-4 font-mono tabular-nums font-semibold text-[var(--nile)]">{tr.attendance}%</td>
                    <td className="py-3 px-4 font-mono tabular-nums font-semibold text-brass">{tr.tasks}%</td>
                    <td className="py-3 px-4 text-end font-mono tabular-nums font-bold text-ink">
                      {((tr.attendance + tr.tasks) / 2).toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: MEMBER PERFORMANCE DRILL-DOWN */}
      {/* Strict Rule: Any member with no recorded activity MUST display "No data", never 0% */}
      {activeTab === 'members' && (
        <div className="space-y-4">
          <div className="rounded-[10px] border border-line bg-surface shadow-token overflow-x-auto">
            <table className="w-full text-start text-xs border-collapse">
              <thead>
                <tr className="border-b border-line bg-ivory/50 text-ink-soft font-medium">
                  <th className="py-2.5 px-4 text-start">Member Name</th>
                  <th className="py-2.5 px-4 text-start">Student ID</th>
                  <th className="py-2.5 px-4 text-start">Track</th>
                  <th className="py-2.5 px-4 text-start">{t('attendanceHeader')}</th>
                  <th className="py-2.5 px-4 text-start">Tasks Done</th>
                  <th className="py-2.5 px-4 text-end">{t('indexHeader')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {members.map((mem) => {
                  const hasActivity = mem.attendanceRate !== null && mem.attendanceRate !== undefined;
                  return (
                    <tr key={mem.id} className="hover:bg-ivory/30 transition-colors">
                      <td className="py-3 px-4 font-semibold text-ink">
                        {locale === 'ar' ? mem.nameAr : mem.name}
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-ink-soft">
                        {mem.studentId}
                      </td>
                      <td className="py-3 px-4 text-ink-soft">
                        {locale === 'ar' ? mem.trackAr : mem.track}
                      </td>
                      <td className="py-3 px-4">
                        {hasActivity ? (
                          <span className="font-mono tabular-nums font-semibold text-ink">
                            {((mem.attendanceRate ?? 0) * 100).toFixed(1)}%
                          </span>
                        ) : (
                          <span className="text-ink-soft/70 italic">{t('noData')}</span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        {hasActivity ? (
                          <span className="font-mono tabular-nums font-semibold text-ink">
                            {mem.tasksCompleted}
                          </span>
                        ) : (
                          <span className="text-ink-soft/70 italic">{t('noData')}</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-end">
                        {hasActivity ? (
                          <span className="font-mono tabular-nums font-bold text-primary">
                            {((mem.performanceIndex ?? 0) * 100).toFixed(1)}
                          </span>
                        ) : (
                          <span className="text-ink-soft/70 italic">{t('noData')}</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
