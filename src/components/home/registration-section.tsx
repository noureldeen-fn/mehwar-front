'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  activityRegistrationSchema,
  type ActivityRegistrationInput,
} from '@/lib/forms/schemas';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Send } from 'lucide-react';

export function RegistrationSection() {
  const t = useTranslations('registrationDemo');
  const tCommon = useTranslations('common');
  const [submittedData, setSubmittedData] = React.useState<ActivityRegistrationInput | null>(null);

  const form = useForm<ActivityRegistrationInput>({
    resolver: zodResolver(activityRegistrationSchema),
    defaultValues: {
      fullName: '',
      email: '',
      university: '',
      studentId: '',
      club: 'IEEE Cairo University',
    },
  });

  const onSubmit = (values: ActivityRegistrationInput) => {
    setSubmittedData(values);
  };

  return (
    <section id="register" className="space-y-6 pt-10">
      <div className="rounded-[12px] border border-line bg-surface p-6 sm:p-8 shadow-token max-w-3xl mx-auto">
        <div className="space-y-2 text-start border-b border-line pb-6">
          <Badge variant="outline" className="text-xs">
            {tCommon('register')}
          </Badge>
          <h2 className="font-display text-2xl font-semibold text-ink">
            {t('title')}
          </h2>
          <p className="text-sm text-ink-soft">
            {t('subtitle')}
          </p>
        </div>

        {submittedData ? (
          <div className="mt-6 rounded-[10px] border border-[var(--success)] bg-[var(--success)]/5 p-6 text-start space-y-3">
            <div className="flex items-center gap-2 text-[var(--success)]">
              <CheckCircle2 className="size-5 stroke-[1.5]" />
              <h3 className="font-display font-semibold text-base">
                {t('successHeading')}
              </h3>
            </div>
            <p className="text-sm text-ink-soft leading-relaxed">
              {t('successMessage')}
            </p>
            <div className="pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSubmittedData(null);
                  form.reset();
                }}
                className="text-xs"
              >
                {tCommon('reset')}
              </Button>
            </div>
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 pt-6 text-start">
              {/* Full Name */}
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('fieldFullName')}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t('fieldFullNamePlaceholder')}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Grid 2 Cols: Email & University */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('fieldEmail')}</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          dir="ltr"
                          placeholder={t('fieldEmailPlaceholder')}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="university"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('fieldUniversity')}</FormLabel>
                      <FormControl>
                        <Input
                          placeholder={t('fieldUniversityPlaceholder')}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Grid 2 Cols: Student ID & Target Club */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="studentId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('fieldStudentId')}</FormLabel>
                      <FormControl>
                        <Input
                          dir="ltr"
                          placeholder={t('fieldStudentIdPlaceholder')}
                          className="tabular-nums font-mono"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="club"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('fieldClub')}</FormLabel>
                      <FormControl>
                        <Input
                          placeholder={t('fieldClubPlaceholder')}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="pt-2 flex items-center justify-end">
                <Button
                  type="submit"
                  disabled={form.formState.isSubmitting}
                  className="ps-6 pe-6 h-10"
                >
                  <Send className="size-4 stroke-[1.5]" />
                  <span>
                    {form.formState.isSubmitting
                      ? t('submitting')
                      : t('submitButton')}
                  </span>
                </Button>
              </div>
            </form>
          </Form>
        )}
      </div>
    </section>
  );
}
