'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import QRCode from 'qrcode';
import { Organization, StudioSession, StudioMember } from '@/lib/data';
import {
  useStudioSessionsQuery,
  useCreateSessionMutation,
  useSessionRosterQuery,
  useMarkSessionAttendanceMutation,
  useScanSessionAttendanceMutation,
} from '@/lib/hooks/use-studio-queries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  QrCode,
  Plus,
  X,
  Check,
  Maximize2,
  Camera,
  CameraOff,
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface StudioSessionsClientProps {
  activity: Organization;
  initialSessions: StudioSession[];
  members: StudioMember[];
}

export function StudioSessionsClient({
  activity,
  initialSessions,
  members,
}: StudioSessionsClientProps) {
  const t = useTranslations('studioSessions');
  const locale = useLocale();

  const { data: sessions = initialSessions } = useStudioSessionsQuery(
    activity.slug,
    initialSessions
  );
  const [selectedSessionId, setSelectedSessionId] = React.useState<string>(
    initialSessions[0]?.id || ''
  );
  const activeSession =
    sessions.find((s) => s.id === selectedSessionId) || sessions[0];

  const createSessionMutation = useCreateSessionMutation(activity.slug);
  const { data: rosterStatus = {} } = useSessionRosterQuery(
    activity.slug,
    activeSession?.id || ''
  );
  const markAttendanceMutation = useMarkSessionAttendanceMutation(
    activity.slug,
    activeSession?.id || ''
  );
  const scanAttendanceMutation = useScanSessionAttendanceMutation(
    activity.slug,
    activeSession?.id || ''
  );

  const [projectorOpen, setProjectorOpen] = React.useState(false);
  const [projectorQrUri, setProjectorQrUri] = React.useState<string>('');
  const [showScheduleModal, setShowScheduleModal] = React.useState(false);

  // QR Scanner Modal State (MEH-42)
  const [scannerOpen, setScannerOpen] = React.useState(false);
  const [cameraState, setCameraState] = React.useState<'idle' | 'active' | 'denied'>('idle');
  const [manualCode, setManualCode] = React.useState('');
  const [scanFeedback, setScanFeedback] = React.useState<{
    type: 'success' | 'already' | 'invalid';
    memberName?: string;
  } | null>(null);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const streamRef = React.useRef<MediaStream | null>(null);

  // Dynamic Session Form
  const [newTopic, setNewTopic] = React.useState('');
  const [newTrack, setNewTrack] = React.useState(activity.tracks[0]?.name || 'Web Track');
  const [newDate, setNewDate] = React.useState('2026-11-18');
  const [newTime, setNewTime] = React.useState('14:00 - 16:30');
  const [newVenue, setNewVenue] = React.useState('Room 204, Campus Building');
  const [newExpected, setNewExpected] = React.useState(35);

  const stopCamera = React.useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraState('idle');
  }, []);

  React.useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((tr) => tr.stop());
        streamRef.current = null;
      }
    };
  }, []);

  const handleCloseScanner = () => {
    stopCamera();
    setScanFeedback(null);
    setManualCode('');
    setScannerOpen(false);
  };

  const handleEnableCamera = async () => {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setCameraState('denied');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraState('active');
    } catch {
      setCameraState('denied');
    }
  };

  const handleManualScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCode.trim()) return;
    scanAttendanceMutation.mutate(manualCode.trim(), {
      onSuccess: (res) => {
        const name = locale === 'ar' ? res.member.nameAr : res.member.name;
        setScanFeedback({
          type: res.status === 'present' ? 'success' : 'already',
          memberName: name,
        });
        setManualCode('');
      },
      onError: () => {
        setScanFeedback({ type: 'invalid' });
      },
    });
  };

  // Calculate live computed attendance rate
  const counts = React.useMemo(() => {
    let present = 0;
    let late = 0;
    let absent = 0;
    Object.values(rosterStatus).forEach((st) => {
      if (st === 'present') present++;
      else if (st === 'late') late++;
      else if (st === 'absent') absent++;
    });
    const expected = members.length;
    const computedRate = expected > 0 ? ((present + 0.5 * late) / expected) * 100 : 0;
    return { present, late, absent, expected, computedRate };
  }, [rosterStatus, members]);

  // Generate QR code for projection
  React.useEffect(() => {
    if (activeSession) {
      QRCode.toDataURL(activeSession.qrPayload, {
        margin: 1,
        width: 300,
        color: {
          dark: '#121826',
          light: '#FFFDF9',
        },
      })
        .then((uri) => setProjectorQrUri(uri))
        .catch((err) => console.error('Failed to generate projector QR:', err));
    }
  }, [activeSession]);

  const handleSetStatus = (memberId: string, status: 'present' | 'late' | 'absent') => {
    markAttendanceMutation.mutate({ memberId, status });
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopic) return;

    createSessionMutation.mutate(
      {
        topic: newTopic,
        track: newTrack,
        date: newDate,
        time: newTime,
        venue: newVenue,
        expectedAttendees: Number(newExpected) || 30,
      },
      {
        onSuccess: (created) => {
          setSelectedSessionId(created.id);
          setShowScheduleModal(false);
          setNewTopic('');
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

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setScannerOpen(true)}
            className="h-9 min-h-[36px]"
          >
            <QrCode className="size-3.5 stroke-[1.5] me-1.5" />
            {t('openScanner')}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setProjectorOpen(true)}
            className="h-9 min-h-[36px]"
          >
            <Maximize2 className="size-3.5 stroke-[1.5] me-1.5" />
            {t('projectorMode')}
          </Button>
          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={() => setShowScheduleModal(true)}
            className="h-9 min-h-[36px]"
          >
            <Plus className="size-3.5 stroke-[1.5] me-1.5" />
            {t('scheduleSession')}
          </Button>
        </div>
      </div>

      {/* Main Sessions Layout: Active Session Selector & Attendance Roster */}
      {!activeSession ? (
        <div className="rounded-[12px] border border-line bg-surface p-8 text-center text-xs text-ink-soft">
          {locale === 'ar'
            ? 'لا توجد جلسات مجدولة حالياً. اضغط على «جدولة جلسة جديدة» للبدء.'
            : 'No scheduled sessions yet. Click "Schedule New Session" to begin.'}
        </div>
      ) : (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Sessions List */}
        <div className="space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
            Scheduled Sessions
          </div>

          <div className="space-y-2.5">
            {sessions.map((ses) => (
              <button
                key={ses.id}
                type="button"
                onClick={() => setSelectedSessionId(ses.id)}
                className={cn(
                  'w-full text-start p-4 rounded-[10px] border transition-colors shadow-token cursor-pointer space-y-2',
                  activeSession.id === ses.id
                    ? 'border-primary bg-surface ring-1 ring-primary'
                    : 'border-line bg-surface hover:bg-ivory/60'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-ivory text-ink border border-line">
                    {locale === 'ar' ? ses.trackAr : ses.track}
                  </span>
                  <span className="text-[11px] font-mono tabular-nums text-ink-soft">
                    {ses.date}
                  </span>
                </div>

                <div className="font-semibold text-ink text-sm">
                  {locale === 'ar' ? ses.topicAr : ses.topic}
                </div>

                <div className="text-xs text-ink-soft flex items-center justify-between">
                  <span>{ses.venue}</span>
                  <span className="font-mono tabular-nums">{ses.time}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Columns: Active Session Attendance Roster */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-[12px] border border-line bg-surface p-5 shadow-token space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-line">
              <div>
                <h2 className="font-semibold text-ink text-base">
                  {locale === 'ar' ? activeSession.topicAr : activeSession.topic}
                </h2>
                <div className="text-xs text-ink-soft flex flex-wrap gap-x-3 gap-y-1 font-mono tabular-nums mt-0.5">
                  <span>{activeSession.date}</span>
                  <span>&bull;</span>
                  <span>{activeSession.time}</span>
                  <span>&bull;</span>
                  <span>{activeSession.venue}</span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setProjectorOpen(true)}
                className="h-8 text-xs shrink-0 min-h-[36px]"
              >
                <QrCode className="size-3.5 stroke-[1.5] me-1" />
                {t('projectorTitle')}
              </Button>
            </div>

            {/* Live Computed Attendance Rate Banner */}
            <div className="p-3.5 rounded-[10px] border border-line bg-ivory/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs text-ink-soft font-medium">
                  {t('rateLabel')}
                </div>
                <div className="text-2xl font-bold font-mono text-primary tabular-nums mt-0.5">
                  {counts.computedRate.toFixed(1)}%
                </div>
                <div className="text-[11px] text-ink-soft">
                  {t('rateFormula')}
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
                <span className="text-[var(--success)] font-semibold">
                  {counts.present} Present
                </span>
                <span>&bull;</span>
                <span className="text-brass font-semibold">
                  {counts.late} Late
                </span>
                <span>&bull;</span>
                <span className="text-danger font-semibold">
                  {counts.absent} Absent
                </span>
              </div>
            </div>

            {/* Attendance Table */}
            <div className="border border-line rounded-[8px] overflow-hidden">
              <table className="w-full text-start text-xs">
                <thead>
                  <tr className="border-b border-line bg-ivory/40 text-ink-soft font-medium">
                    <th className="py-2.5 px-4 text-start">Member Name</th>
                    <th className="py-2.5 px-4 text-start">Track</th>
                    <th className="py-2.5 px-4 text-end">Attendance Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {members.map((mem) => {
                    const currentStatus = rosterStatus[mem.id] || 'absent';
                    return (
                      <tr key={mem.id} className="hover:bg-ivory/30 transition-colors">
                        <td className="py-2.5 px-4 font-medium text-ink">
                          {locale === 'ar' ? mem.nameAr : mem.name}
                        </td>
                        <td className="py-2.5 px-4 text-ink-soft">
                          {locale === 'ar' ? mem.trackAr : mem.track}
                        </td>
                        <td className="py-2.5 px-4 text-end">
                          <div className="inline-flex rounded-[6px] border border-line bg-ivory p-0.5 text-xs">
                            <button
                              type="button"
                              onClick={() => handleSetStatus(mem.id, 'present')}
                              className={cn(
                                'px-2 py-0.5 rounded-[4px] transition-colors',
                                currentStatus === 'present'
                                  ? 'bg-[var(--success)] text-surface font-semibold'
                                  : 'text-ink-soft hover:text-ink'
                              )}
                            >
                              {t('present')}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSetStatus(mem.id, 'late')}
                              className={cn(
                                'px-2 py-0.5 rounded-[4px] transition-colors',
                                currentStatus === 'late'
                                  ? 'bg-brass text-surface font-semibold'
                                  : 'text-ink-soft hover:text-ink'
                              )}
                            >
                              {t('late')}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSetStatus(mem.id, 'absent')}
                              className={cn(
                                'px-2 py-0.5 rounded-[4px] transition-colors',
                                currentStatus === 'absent'
                                  ? 'bg-danger text-surface font-semibold'
                                  : 'text-ink-soft hover:text-ink'
                              )}
                            >
                              {t('absent')}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* FULL-SCREEN PROJECTION MODE MODAL */}
      {projectorOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-ink/90"
        >
          <div className="w-full max-w-lg rounded-[20px] border border-line bg-surface p-8 shadow-token text-center space-y-6 relative">
            <button
              type="button"
              onClick={() => setProjectorOpen(false)}
              className="absolute top-4 end-4 size-8 rounded-[8px] text-ink-soft hover:text-ink hover:bg-ivory flex items-center justify-center cursor-pointer"
              aria-label="Close projector"
            >
              <X className="size-4 stroke-[1.5]" />
            </button>

            <div className="space-y-1">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                Live Attendance Scanner
              </span>
              <h3 className="font-display text-2xl font-bold text-ink pt-2">
                {locale === 'ar' ? activeSession.topicAr : activeSession.topic}
              </h3>
              <p className="text-xs text-ink-soft">
                {activeSession.venue} &bull; {activeSession.date}
              </p>
            </div>

            {/* High-Contrast Scannable QR Projection */}
            {projectorQrUri && (
              <div className="flex flex-col items-center justify-center p-4 rounded-[16px] border-2 border-line bg-surface">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={projectorQrUri}
                  alt="Session Attendance QR"
                  className="size-64 rounded-[8px] p-2 bg-surface"
                />
              </div>
            )}

            <div className="text-xs text-ink-soft leading-relaxed max-w-sm mx-auto">
              {t('projectorInstructions')}
            </div>

            <div className="pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setProjectorOpen(false)}
                className="w-full min-h-[44px]"
              >
                {t('closeProjector')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* SCHEDULE SESSION MODAL */}
      {showScheduleModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40"
        >
          <div className="w-full max-w-md rounded-[16px] border border-line bg-surface p-6 shadow-token space-y-4 relative">
            <div className="flex items-center justify-between pb-2 border-b border-line">
              <h3 className="font-display font-semibold text-ink text-base">
                {t('scheduleSession')}
              </h3>
              <button
                type="button"
                onClick={() => setShowScheduleModal(false)}
                className="size-8 rounded-[8px] text-ink-soft hover:text-ink hover:bg-ivory flex items-center justify-center cursor-pointer"
                aria-label="Close"
              >
                <X className="size-4 stroke-[1.5]" />
              </button>
            </div>

            <form onSubmit={handleScheduleSubmit} className="space-y-4 pt-1">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">{t('sessionTopic')}</label>
                <Input
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  placeholder="e.g. Distributed Database Patterns"
                  className="h-10 text-xs bg-surface border-line"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">{t('trackLabel')}</label>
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
                  <label className="text-xs font-semibold text-ink">{t('dateLabel')}</label>
                  <Input
                    type="date"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="h-10 text-xs bg-surface border-line font-mono"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-ink">{t('timeLabel')}</label>
                  <Input
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    placeholder="14:00 - 16:30"
                    className="h-10 text-xs bg-surface border-line font-mono"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">{t('venueLabel')}</label>
                <Input
                  value={newVenue}
                  onChange={(e) => setNewVenue(e.target.value)}
                  placeholder="e.g. Hall 301, Engineering Campus"
                  className="h-10 text-xs bg-surface border-line"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">{t('expectedAttendees')}</label>
                <Input
                  type="number"
                  value={newExpected}
                  onChange={(e) => setNewExpected(Number(e.target.value))}
                  className="h-10 text-xs bg-surface border-line font-mono tabular-nums"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-line">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowScheduleModal(false)}
                  className="min-h-[40px] text-xs"
                >
                  Cancel
                </Button>
                <Button type="submit" variant="default" className="min-h-[40px] text-xs">
                  <Check className="size-3.5 stroke-[1.5] me-1.5" />
                  {t('saveSession')}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QR Attendance Scanner Modal (MEH-42) */}
      {scannerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4">
          <div className="w-full max-w-md rounded-[12px] border border-line bg-surface p-6 shadow-token space-y-4">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div>
                <h3 className="font-display text-base font-bold text-ink">
                  {t('scannerTitle')}
                </h3>
                <p className="text-[11px] text-ink-soft mt-0.5">{t('scannerSubtitle')}</p>
              </div>
              <button
                type="button"
                onClick={handleCloseScanner}
                className="size-8 rounded-[6px] text-ink-soft hover:text-ink hover:bg-ivory flex items-center justify-center shrink-0"
                aria-label="Close"
              >
                <X className="size-4 stroke-[1.5]" />
              </button>
            </div>

            {/* Camera Viewfinder / Permission State */}
            <div className="rounded-[10px] border border-line bg-ivory/60 p-4 text-center space-y-3">
              {cameraState === 'active' ? (
                <div className="space-y-2.5">
                  <div className="relative rounded-[8px] overflow-hidden border border-line bg-ink aspect-video flex items-center justify-center">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--success)] font-medium">{t('cameraActive')}</span>
                    <Button type="button" variant="outline" size="sm" onClick={stopCamera}>
                      <CameraOff className="size-3.5 stroke-[1.5] me-1.5" />
                      {t('stopCamera')}
                    </Button>
                  </div>
                </div>
              ) : cameraState === 'denied' ? (
                <div className="py-4 space-y-2">
                  <CameraOff className="size-7 text-[var(--warning)] mx-auto stroke-[1.5]" />
                  <p className="text-xs text-ink-soft leading-relaxed">
                    {t('cameraPermissionDenied')}
                  </p>
                </div>
              ) : (
                <div className="py-4 space-y-3">
                  <Camera className="size-7 text-ink-soft mx-auto stroke-[1.5]" />
                  <Button type="button" variant="outline" size="sm" onClick={handleEnableCamera}>
                    <Camera className="size-3.5 stroke-[1.5] me-1.5" />
                    {t('requestCamera')}
                  </Button>
                </div>
              )}
            </div>

            {/* Manual Code Fallback */}
            <form onSubmit={handleManualScanSubmit} className="space-y-2.5 pt-2 border-t border-line">
              <label className="text-xs font-semibold text-ink">{t('manualCodeLabel')}</label>
              <div className="flex items-center gap-2">
                <Input
                  dir="ltr"
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value)}
                  placeholder={t('manualCodePlaceholder')}
                  className="font-mono text-xs h-10"
                />
                <Button
                  type="submit"
                  variant="default"
                  disabled={scanAttendanceMutation.isPending}
                  className="h-10 shrink-0 text-xs"
                >
                  {t('verifyCode')}
                </Button>
              </div>
            </form>

            {scanFeedback && (
              <div
                role="status"
                className={cn(
                  'rounded-[8px] border p-3 text-xs flex items-center gap-2',
                  scanFeedback.type === 'success' &&
                    'border-[var(--success)]/30 bg-[var(--success)]/10 text-[var(--success)]',
                  scanFeedback.type === 'already' &&
                    'border-[var(--warning)]/30 bg-[var(--warning)]/10 text-[var(--warning)]',
                  scanFeedback.type === 'invalid' &&
                    'border-[var(--danger)]/30 bg-[var(--danger)]/10 text-[var(--danger)]'
                )}
              >
                {scanFeedback.type === 'success' && (
                  <>
                    <CheckCircle2 className="size-4 shrink-0 stroke-[1.5]" />
                    <span>{t('scanSuccess', { name: scanFeedback.memberName || '' })}</span>
                  </>
                )}
                {scanFeedback.type === 'already' && (
                  <>
                    <AlertTriangle className="size-4 shrink-0 stroke-[1.5]" />
                    <span>{t('scanAlready', { name: scanFeedback.memberName || '' })}</span>
                  </>
                )}
                {scanFeedback.type === 'invalid' && (
                  <>
                    <XCircle className="size-4 shrink-0 stroke-[1.5]" />
                    <span>{t('scanInvalid')}</span>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
