import * as React from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from '@/components/ui/table';
import { TrendingUp, CheckCircle2, Clock, MapPin, Users, Calendar, ArrowUpRight } from 'lucide-react';

export default async function StudioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('studioPage');
  const tCommon = await getTranslations('common');

  const metrics = [
    {
      label: t('metricAttendance'),
      value: '88.4%',
      trend: '+4.2%',
      icon: TrendingUp,
    },
    {
      label: t('metricApprovedEvents'),
      value: '14',
      trend: '+2',
      icon: Calendar,
    },
    {
      label: t('metricActiveVolunteers'),
      value: '120',
      trend: '+18',
      icon: Users,
    },
    {
      label: t('metricCompliance'),
      value: '99.2%',
      trend: '+0.5%',
      icon: CheckCircle2,
    },
  ];

  const pipeline = [
    {
      id: 'req-1',
      title: 'هاكاثون البرمجيات والأنظمة المدمجة',
      venue: 'قاعة الاحتفالات الكبرى - مبنى هندسة',
      date: '2026-11-25',
      stage: t('stageReview'),
      badgeVariant: 'warning' as const,
    },
    {
      id: 'req-2',
      title: 'ورشة عمل تصميم وتصنيع السيارات الكهربائية',
      venue: 'معمل الديناميكا والميكانيكا المتقدمة',
      date: '2026-12-02',
      stage: t('stagePendingVenue'),
      badgeVariant: 'nile' as const,
    },
    {
      id: 'req-3',
      title: 'قمة ريادة الأعمال والتمكين المجتمعي',
      venue: 'المدرج المركزي - الحرم الرئيسي',
      date: '2026-12-15',
      stage: t('stageApproved'),
      badgeVariant: 'success' as const,
    },
  ];

  const roster = [
    {
      id: '202410881',
      name: 'كريم خالد عبد الرحمن',
      role: t('rolePresident'),
      committee: 'الهيئة التنفيذية العليا',
      joined: '2024-09-15',
      status: tCommon('active'),
    },
    {
      id: '202410942',
      name: 'نور الدين مصطفى سليم',
      role: t('roleVicePresident'),
      committee: 'إدارة العمليات والعلاقات',
      joined: '2024-09-15',
      status: tCommon('active'),
    },
    {
      id: '202511420',
      name: 'سلمى طارق المهدي',
      role: t('roleTechnicalLead'),
      committee: 'اللجنة الهندسية والبرمجية',
      joined: '2025-02-10',
      status: tCommon('active'),
    },
    {
      id: '202512390',
      name: 'عمر يوسف عبد الله',
      role: t('roleLogisticsLead'),
      committee: 'اللجنة الميدانية والتنظيم',
      joined: '2025-02-10',
      status: tCommon('active'),
    },
    {
      id: '202513411',
      name: 'مريم شريف الجندي',
      role: t('roleMember'),
      committee: 'لجنة الإعلام والتوثيق',
      joined: '2025-09-20',
      status: tCommon('active'),
    },
  ];

  return (
    <div className="space-y-8 w-full">
      {/* Studio Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-start">
        <div className="space-y-1">
          <h1 className="font-display text-2xl md:text-3xl font-semibold text-ink">
            {t('title')}
          </h1>
          <p className="text-xs md:text-sm text-ink-soft max-w-2xl">
            {t('subtitle')}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="default" size="sm" className="h-9 text-xs">
            <span>{tCommon('submit')}</span>
            <ArrowUpRight className="size-3.5 stroke-[1.5]" />
          </Button>
        </div>
      </div>

      {/* KPI Performance Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {metrics.map((metric, idx) => {
          const Icon = metric.icon;
          return (
            <div
              key={idx}
              className="rounded-[12px] border border-line bg-surface p-4 shadow-token text-start space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-ink-soft">
                  {metric.label}
                </span>
                <Icon className="size-4 stroke-[1.5] text-ink-soft" />
              </div>
              <div className="flex items-baseline justify-between pt-1">
                <span className="font-display text-2xl sm:text-3xl font-semibold text-ink tabular-nums">
                  {metric.value}
                </span>
                <Badge variant="nile" className="text-[10px] py-0 px-1.5 tabular-nums">
                  {metric.trend}
                </Badge>
              </div>
            </div>
          );
        })}
      </div>

      {/* Administrative Approval Pipeline */}
      <div className="space-y-3 text-start">
        <h2 className="font-display text-lg font-semibold text-ink">
          {t('pipelineHeading')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pipeline.map((item) => (
            <div
              key={item.id}
              className="rounded-[12px] border border-line bg-surface p-4 shadow-token space-y-3 text-start flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-sm text-ink leading-tight">
                    {item.title}
                  </h3>
                  <Badge variant={item.badgeVariant} className="text-[10px] shrink-0">
                    {item.stage}
                  </Badge>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-ink-soft">
                  <MapPin className="size-3.5 stroke-[1.5] shrink-0" />
                  <span className="truncate">{item.venue}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-line/60 flex items-center justify-between text-xs text-ink-soft tabular-nums">
                <div className="flex items-center gap-1">
                  <Clock className="size-3.5 stroke-[1.5]" />
                  <span>{item.date}</span>
                </div>
                <Button variant="ghost" size="sm" className="h-7 text-xs ps-2 pe-2">
                  {tCommon('details')}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-width Member Roster Table (Linear / Stripe Caliber) */}
      <div className="space-y-3 text-start w-full">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-ink">
            {t('rosterHeading')}
          </h2>
          <Button variant="outline" size="sm" className="h-8 text-xs">
            {tCommon('viewAll')}
          </Button>
        </div>

        <Table className="w-full">
          <TableHeader>
            <TableRow>
              <TableHead>الرقم الأكاديمي</TableHead>
              <TableHead>اسم الكادر الطلابي</TableHead>
              <TableHead>المسؤولية التنظيمية</TableHead>
              <TableHead>اللجنة / الفرقة</TableHead>
              <TableHead>تاريخ الانضمام</TableHead>
              <TableHead>الحالة</TableHead>
              <TableHead className="text-end">{tCommon('actions')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {roster.map((member) => (
              <TableRow key={member.id}>
                <TableCell className="font-mono text-xs tabular-nums text-ink">
                  {member.id}
                </TableCell>
                <TableCell className="font-medium text-ink">
                  {member.name}
                </TableCell>
                <TableCell>
                  <span className="inline-block px-2 py-0.5 rounded-[6px] border border-line bg-ivory text-xs text-ink font-medium">
                    {member.role}
                  </span>
                </TableCell>
                <TableCell className="text-xs text-ink-soft">
                  {member.committee}
                </TableCell>
                <TableCell className="font-mono text-xs tabular-nums text-ink-soft">
                  {member.joined}
                </TableCell>
                <TableCell>
                  <Badge variant="success" className="text-[11px]">
                    {member.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-end">
                  <Button variant="outline" size="sm" className="h-7 text-xs ps-2.5 pe-2.5">
                    {tCommon('details')}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
