import * as React from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { StudioDashboard } from '@/components/studio/studio-dashboard';

export default async function StudioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('studioPage');
  const tCommon = await getTranslations('common');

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
      committee: 'اللجنة البرمجية والذكاء الاصطناعي',
      joined: '2025-02-01',
      status: tCommon('active'),
    },
    {
      id: '202511893',
      name: 'يوسف أحمد الديب',
      role: t('roleLogisticsLead'),
      committee: 'الميدان والتجهيزات اللوجستية',
      joined: '2025-02-10',
      status: tCommon('active'),
    },
    {
      id: '202512044',
      name: 'مريم شريف الشاذلي',
      role: t('roleMember'),
      committee: 'الإعلام والتوثيق الرقمي',
      joined: '2025-03-01',
      status: tCommon('pending'),
    },
    {
      id: '202512190',
      name: 'عمر هشام البنا',
      role: t('roleMember'),
      committee: 'التنظيم واستقبال الوفود',
      joined: '2025-03-15',
      status: tCommon('active'),
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <StudioDashboard initialRoster={roster} />
    </div>
  );
}
