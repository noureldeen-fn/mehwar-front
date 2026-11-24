'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from '@/i18n/routing';
import { UNIVERSITIES, Organization } from '@/lib/data';
import { useCreateActivityMutation } from '@/lib/hooks/use-studio-queries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { VerifiedBadge } from '@/components/ui/verified-badge';
import { ArrowLeft, Building2, CheckCircle2, AlertCircle } from 'lucide-react';

export function CreateActivityClient() {
  const t = useTranslations('studioCreate');
  const locale = useLocale();
  const [createdOrg, setCreatedOrg] = React.useState<Organization | null>(null);

  const schema = React.useMemo(
    () =>
      z.object({
        name: z.string().min(3, t('errors.nameRequired')),
        nameAr: z.string().min(3, t('errors.nameRequired')),
        slug: z
          .string()
          .min(3, t('errors.slugInvalid'))
          .regex(/^[a-z0-9-]+$/, t('errors.slugInvalid')),
        universitySlug: z.string().min(1),
        category: z.string().min(1),
        description: z.string().min(10, t('errors.descRequired')),
        descriptionAr: z.string().min(10, t('errors.descRequired')),
      }),
    [t]
  );

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      universitySlug: UNIVERSITIES[0].slug,
      category: 'Technology',
    },
  });

  const createMutation = useCreateActivityMutation();

  const onSubmit = (data: FormValues) => {
    createMutation.mutate(data, {
      onSuccess: (org) => {
        setCreatedOrg(org);
      },
    });
  };

  if (createdOrg) {
    return (
      <div className="p-4 md:p-6 lg:p-8 max-w-2xl mx-auto">
        <div className="rounded-[12px] border border-line bg-surface p-8 shadow-token text-center space-y-5">
          <div className="size-12 rounded-full bg-[var(--success)]/15 text-[var(--success)] flex items-center justify-center mx-auto">
            <CheckCircle2 className="size-6 stroke-[1.5]" />
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-center gap-2">
              <h2 className="font-display text-xl font-bold text-ink">
                {locale === 'ar' ? createdOrg.nameAr : createdOrg.name}
              </h2>
              <VerifiedBadge size="sm" />
            </div>
            <p className="text-xs font-mono text-ink-soft">
              {createdOrg.accreditationId} &bull; /{createdOrg.slug}
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Button asChild variant="default">
              <Link href="/studio/ieee-cairo">{t('backToStudio')}</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between border-b border-line pb-4">
        <div>
          <h1 className="font-display text-xl md:text-2xl font-bold text-ink flex items-center gap-2">
            <Building2 className="size-5 stroke-[1.5] text-primary" />
            {t('title')}
          </h1>
          <p className="text-xs md:text-sm text-ink-soft mt-1">{t('subtitle')}</p>
        </div>
        <Button asChild variant="outline" size="sm" className="h-9 min-h-[36px]">
          <Link href="/studio/ieee-cairo">
            <ArrowLeft className="size-3.5 stroke-[1.5] me-1.5 rtl:rotate-180" />
            {t('backToStudio')}
          </Link>
        </Button>
      </div>

      {createMutation.isError && (
        <div
          role="alert"
          className="rounded-[10px] border border-[var(--danger)]/30 bg-[var(--danger)]/10 p-3.5 text-xs text-[var(--danger)] flex items-center gap-2"
        >
          <AlertCircle className="size-4 shrink-0 stroke-[1.5]" />
          <span>
            {createMutation.error instanceof Error
              ? createMutation.error.message
              : 'Failed to create activity'}
          </span>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-[12px] border border-line bg-surface p-6 shadow-token space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-ink">{t('fieldNameEn')}</label>
            <Input
              dir="auto"
              placeholder={t('fieldNameEnPlaceholder')}
              {...register('name')}
              aria-describedby={errors.name ? 'err-name' : undefined}
            />
            {errors.name && (
              <p id="err-name" className="text-[11px] text-[var(--danger)]">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-ink">{t('fieldNameAr')}</label>
            <Input
              dir="auto"
              placeholder={t('fieldNameArPlaceholder')}
              {...register('nameAr')}
              aria-describedby={errors.nameAr ? 'err-nameAr' : undefined}
            />
            {errors.nameAr && (
              <p id="err-nameAr" className="text-[11px] text-[var(--danger)]">
                {errors.nameAr.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-ink">{t('fieldSlug')}</label>
            <Input
              dir="ltr"
              className="font-mono text-xs"
              placeholder={t('fieldSlugPlaceholder')}
              {...register('slug')}
              aria-describedby={errors.slug ? 'err-slug' : undefined}
            />
            {errors.slug && (
              <p id="err-slug" className="text-[11px] text-[var(--danger)]">
                {errors.slug.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-ink">{t('fieldUniversity')}</label>
            <select
              {...register('universitySlug')}
              className="w-full h-11 px-3 rounded-[10px] border border-line bg-surface text-xs text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {UNIVERSITIES.map((uni) => (
                <option key={uni.slug} value={uni.slug}>
                  {locale === 'ar' ? uni.nameAr : uni.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-ink">{t('fieldCategory')}</label>
            <select
              {...register('category')}
              className="w-full h-11 px-3 rounded-[10px] border border-line bg-surface text-xs text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <option value="Engineering">Engineering</option>
              <option value="Technology">Technology</option>
              <option value="Entrepreneurship">Entrepreneurship</option>
              <option value="Community Service">Community Service</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-ink">{t('fieldDescEn')}</label>
          <textarea
            rows={2}
            dir="auto"
            {...register('description')}
            className="w-full rounded-[10px] border border-line bg-surface p-3 text-xs text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
          {errors.description && (
            <p className="text-[11px] text-[var(--danger)]">{errors.description.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-ink">{t('fieldDescAr')}</label>
          <textarea
            rows={2}
            dir="auto"
            {...register('descriptionAr')}
            className="w-full rounded-[10px] border border-line bg-surface p-3 text-xs text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
          {errors.descriptionAr && (
            <p className="text-[11px] text-[var(--danger)]">{errors.descriptionAr.message}</p>
          )}
        </div>

        <div className="pt-2 flex justify-end">
          <Button type="submit" disabled={createMutation.isPending}>
            {createMutation.isPending ? t('submitting') : t('submitButton')}
          </Button>
        </div>
      </form>
    </div>
  );
}
