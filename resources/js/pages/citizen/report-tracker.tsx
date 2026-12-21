import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import StatusBadge from '@/components/status-badge';
import FireConditionBadge from '@/components/fire-condition-badge';
import KarhutlaMap from '@/components/karhutla-map';
import { getOperationalUpdateTypeLabel } from '@/lib/ai-terminology';
import {
    AlertCircle,
    ArrowLeft,
    Building,
    Check,
    CheckCircle2,
    Clock,
    Copy,
    Lock,
    MapPin,
    Send,
} from 'lucide-react';

interface ReportTrackerProps {
    report: {
        id: number;
        tracking_code: string;
        title: string;
        description: string;
        category?: { name: string } | null;
        latitude: number;
        longitude: number;
        province: string;
        regency_city: string;
        location_description: string;
        reported_occurrence_at?: string | null;
        report_status: string;
        status_label: string;
        fire_condition: string;
        fire_condition_label: string;
        fire_condition_source?: string | null;
        fire_condition_observed_at?: string | null;
        information_requested?: string | null;
        close_reason?: string | null;
        created_at?: string | null;
        evidence: Array<{
            id: number;
            file_path: string;
            caption?: string | null;
        }>;
        status_history: Array<{
            id: number;
            from_status?: string | null;
            to_status: string;
            reason?: string | null;
            note?: string | null;
            created_at?: string | null;
        }>;
        assignments: Array<{
            id: number;
            agency_name: string;
            jurisdiction: string;
            status: string;
            status_label: string;
            assigned_at: string;
            operational_updates: Array<{
                id: number;
                update_type: string;
                note: string;
                fire_condition_observed?: string | null;
                created_at?: string | null;
            }>;
        }>;
    };
}

function getProgressStage(status: string): number {
    switch (status) {
        case 'SUBMITTED':
            return 1;
        case 'UNDER_REVIEW':
        case 'NEEDS_INFORMATION':
        case 'VERIFIED':
            return 2;
        case 'DISPATCHED':
        case 'RESOLUTION_REVIEW':
            return 3;
        case 'RESOLVED_VERIFIED':
        case 'CLOSED_WITH_REASON':
            return 4;
        default:
            return 1;
    }
}

export default function ReportTracker({ report }: ReportTrackerProps) {
    const [copied, setCopied] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        supplementary_info: '',
    });

    const currentStage = getProgressStage(report.report_status);
    const stages = [
        { step: 1, label: 'Laporan Terkirim' },
        { step: 2, label: 'Peninjauan Admin' },
        { step: 3, label: 'Penanganan OPD' },
        { step: 4, label: 'Selesai / Ditutup' },
    ];

    const handleCopyCode = () => {
        void navigator.clipboard?.writeText(report.tracking_code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSendInfo = (e: React.FormEvent) => {
        e.preventDefault();
        post(`/laporan-saya/${report.tracking_code}/tambah-informasi`, {
            onSuccess: () => reset(),
        });
    };

    return (
        <div className="min-h-screen w-full max-w-full space-y-6 overflow-x-hidden bg-[#F8FAF9] p-4 font-sans text-[#171C19] sm:p-6 lg:p-8 dark:bg-[#0D120F] dark:text-[#F3F7F4]">
            <Head
                title={`Pelacakan Laporan ${report.tracking_code} — JAGAIN`}
            />

            <div className="mx-auto max-w-5xl space-y-6">
                {/* Top Navigation Bar */}
                <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#DDE3DE] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:px-6 dark:border-neutral-800 dark:bg-[#141A16]">
                    <Link
                        href="/laporan-saya"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#216B49] transition-colors hover:text-[#174B35] dark:text-[#10e57a]"
                    >
                        <ArrowLeft className="size-4 shrink-0" />
                        <span>Kembali ke Daftar Laporan Saya</span>
                    </Link>

                    <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs text-[#68716B] dark:text-neutral-400">
                            Kode Lacak Warga:
                        </span>
                        <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-[#E8F1EB] px-3 py-1 font-mono text-xs font-bold text-[#174B35] dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                            <span>{report.tracking_code}</span>
                            <button
                                type="button"
                                onClick={handleCopyCode}
                                aria-label="Salin Kode Lacak"
                                className="cursor-pointer p-0.5 text-[#216B49] transition-colors hover:text-[#171C19] dark:text-emerald-300"
                                title="Salin Kode Lacak"
                            >
                                {copied ? (
                                    <Check className="size-3.5" />
                                ) : (
                                    <Copy className="size-3.5" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Citizen 4-Stage Progress Stepper */}
                <div className="rounded-2xl border border-[#DDE3DE] bg-white p-5 shadow-xs sm:p-6 dark:border-neutral-800 dark:bg-[#141A16]">
                    <div className="mb-4 text-xs font-bold tracking-wider text-[#68716B] uppercase dark:text-neutral-400">
                        Tahapan Penanganan Laporan Anda
                    </div>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {stages.map((item) => {
                            const reached = currentStage >= item.step;
                            return (
                                <div
                                    key={item.step}
                                    className={`rounded-xl border p-3 text-xs transition-colors ${
                                        reached
                                            ? 'border-emerald-200 bg-[#E8F1EB]/70 text-[#174B35] dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                                            : 'border-[#DDE3DE] bg-[#F8FAF9] text-[#68716B] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400'
                                    }`}
                                >
                                    <div className="flex items-center gap-2 font-bold">
                                        <span
                                            className={`flex size-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] ${
                                                reached
                                                    ? 'bg-[#216B49] text-white'
                                                    : 'bg-neutral-200 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
                                            }`}
                                        >
                                            {reached ? (
                                                <CheckCircle2 className="size-3.5" />
                                            ) : (
                                                item.step
                                            )}
                                        </span>
                                        <span>{item.label}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Header Card */}
                <div className="space-y-4 rounded-2xl border border-[#DDE3DE] bg-white p-6 shadow-xs sm:p-8 dark:border-neutral-800 dark:bg-[#141A16]">
                    <div className="flex flex-wrap items-center gap-2">
                        <StatusBadge
                            status={report.report_status}
                            label={report.status_label}
                        />
                        {report.category && (
                            <span className="rounded-lg border border-[#DDE3DE] bg-neutral-100 px-2.5 py-1 text-xs font-medium text-[#343B36] dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                                {report.category.name}
                            </span>
                        )}
                    </div>

                    <h1 className="text-xl leading-tight font-extrabold text-[#171C19] sm:text-2xl lg:text-3xl dark:text-white">
                        {report.title}
                    </h1>

                    <p className="text-sm leading-relaxed whitespace-pre-line text-[#343B36] dark:text-neutral-300">
                        {report.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-5 border-t border-[#DDE3DE] pt-3 text-xs text-[#68716B] dark:border-neutral-800 dark:text-neutral-400">
                        <div className="flex items-center gap-1.5">
                            <MapPin className="size-3.5 text-[#216B49] dark:text-[#10e57a]" />
                            <span className="font-semibold text-[#171C19] dark:text-white">
                                {report.regency_city}, {report.province}
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5 font-mono text-[11px]">
                            <Clock className="size-3.5 text-[#68716B]" />
                            <span>
                                Dikirim:{' '}
                                {report.created_at
                                    ? new Date(
                                          report.created_at,
                                      ).toLocaleString('id-ID')
                                    : '-'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* ACTION REQUIRED: If NEEDS_INFORMATION */}
                {report.report_status === 'NEEDS_INFORMATION' && (
                    <div className="space-y-5 rounded-2xl border border-amber-300 bg-amber-50/80 p-6 shadow-xs sm:p-8 dark:border-amber-800 dark:bg-amber-950/30">
                        <div className="flex items-start gap-3 border-b border-amber-200 pb-3 dark:border-amber-800/70">
                            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-amber-200 bg-white text-amber-700 dark:border-amber-800 dark:bg-neutral-900 dark:text-amber-400">
                                <AlertCircle className="size-5" />
                            </div>
                            <div>
                                <h2 className="text-sm font-bold text-[#171C19] dark:text-white">
                                    Petugas Membutuhkan Informasi Tambahan untuk
                                    Memverifikasi Laporan
                                </h2>
                                <p className="mt-0.5 text-xs text-[#68716B] dark:text-neutral-300">
                                    Lengkapi keterangan di bawah agar petugas
                                    pemeriksa dapat meneruskan laporan Anda ke
                                    instansi terkait. Data pribadi pada teks
                                    otomatis disaring jika dipublikasikan.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-1 rounded-xl border border-amber-200 bg-white p-4 text-xs text-[#171C19] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
                            <strong className="block font-mono text-[11px] tracking-wider text-[#68716B] uppercase dark:text-neutral-400">
                                Catatan Klarifikasi dari Admin:
                            </strong>
                            <p className="text-sm font-medium italic">
                                &ldquo;{report.information_requested}&rdquo;
                            </p>
                        </div>

                        <form onSubmit={handleSendInfo} className="space-y-4">
                            <div>
                                <label
                                    htmlFor="citizen-supp-info"
                                    className="mb-1.5 block text-xs font-bold text-[#171C19] dark:text-neutral-200"
                                >
                                    Lengkapi Keterangan Tambahan:
                                </label>
                                <textarea
                                    id="citizen-supp-info"
                                    rows={3}
                                    value={data.supplementary_info}
                                    onChange={(e) =>
                                        setData(
                                            'supplementary_info',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Tuliskan keterangan detail patok lokasi, akses jalan kendaraan pemadam, atau informasi tambahan yang diminta..."
                                    className="w-full rounded-xl border border-[#DDE3DE] bg-white p-3.5 text-sm leading-relaxed text-[#171C19] focus:border-[#216B49] focus:ring-2 focus:ring-[#216B49]/20 focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                                    required
                                />
                                {errors.supplementary_info && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.supplementary_info}
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#216B49] px-6 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#174B35] disabled:opacity-50"
                            >
                                <Send className="size-3.5" />
                                <span>
                                    {processing
                                        ? 'Mengirim Data...'
                                        : 'Kirim Informasi Tambahan'}
                                </span>
                            </button>
                        </form>
                    </div>
                )}

                {/* Closed Reason Notice */}
                {report.report_status === 'CLOSED_WITH_REASON' && (
                    <div className="space-y-2 rounded-2xl border border-[#DDE3DE] bg-white p-6 shadow-xs dark:border-neutral-800 dark:bg-[#141A16]">
                        <h3 className="text-sm font-bold text-[#171C19] dark:text-white">
                            Laporan Ditutup dengan Catatan Alasan
                        </h3>
                        <p className="text-xs leading-relaxed text-[#68716B] dark:text-neutral-400">
                            Alasan:{' '}
                            {report.close_reason ||
                                'Laporan telah ditutup sesuai tinjauan administratif.'}
                        </p>
                    </div>
                )}

                {/* Ground Fire Condition & Assigned Agency Card */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="space-y-3 rounded-2xl border border-[#DDE3DE] bg-white p-6 shadow-xs dark:border-neutral-800 dark:bg-[#141A16]">
                        <div className="text-xs font-bold tracking-wider text-[#171C19] uppercase dark:text-white">
                            Kondisi Lapangan Terkini
                        </div>
                        <FireConditionBadge
                            condition={report.fire_condition}
                            source={report.fire_condition_source}
                            observedAt={report.fire_condition_observed_at}
                        />
                        <p className="border-t border-[#DDE3DE] pt-2 text-xs leading-relaxed text-[#68716B] dark:border-neutral-800 dark:text-neutral-400">
                            Status kondisi api dicatat terpisah dan hanya dapat
                            dikonfirmasi oleh petugas lapangan berwenang.
                        </p>
                    </div>

                    <div className="space-y-3 rounded-2xl border border-[#DDE3DE] bg-white p-6 shadow-xs dark:border-neutral-800 dark:bg-[#141A16]">
                        <div className="text-xs font-bold tracking-wider text-[#171C19] uppercase dark:text-white">
                            Instansi Penugasan
                        </div>
                        {report.assignments.length > 0 ? (
                            <div className="space-y-1 rounded-xl border border-emerald-200 bg-[#E8F1EB]/70 p-4 dark:border-emerald-800 dark:bg-emerald-950/40">
                                <div className="text-sm font-bold text-[#174B35] dark:text-emerald-200">
                                    {report.assignments[0].agency_name}
                                </div>
                                <div className="text-xs text-[#343B36] dark:text-neutral-300">
                                    Wilayah:{' '}
                                    {report.assignments[0].jurisdiction}
                                </div>
                                <div className="border-t border-emerald-200/70 pt-1.5 font-mono text-[11px] text-[#174B35] dark:border-emerald-800/70 dark:text-emerald-300">
                                    Status Tugas:{' '}
                                    {report.assignments[0].status_label}
                                </div>
                            </div>
                        ) : (
                            <div className="rounded-xl border border-[#DDE3DE] bg-[#F8FAF9] p-4 text-xs leading-relaxed text-[#68716B] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                                Laporan sedang dalam tahap pemeriksaan
                                administratif admin sebelum ditugaskan ke OPD.
                            </div>
                        )}
                    </div>
                </div>

                {/* Chronology & Operational Updates */}
                <div className="space-y-6 rounded-2xl border border-[#DDE3DE] bg-white p-6 shadow-xs sm:p-8 dark:border-neutral-800 dark:bg-[#141A16]">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDE3DE] pb-3 dark:border-neutral-800">
                        <h2 className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#171C19] uppercase dark:text-white">
                            <Clock className="size-4 text-[#216B49] dark:text-[#10e57a]" />
                            <span>
                                Kronologi Perjalanan Laporan & Respon OPD
                            </span>
                        </h2>
                        <span className="font-mono text-[11px] text-[#68716B] dark:text-neutral-400">
                            Riwayat Resmi
                        </span>
                    </div>

                    <div className="relative space-y-6 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-0.5 before:bg-[#DDE3DE] dark:before:bg-neutral-800">
                        {report.status_history.map((hist) => (
                            <div key={hist.id} className="relative">
                                <span className="absolute top-1.5 -left-6 size-3.5 rounded-full border-2 border-white bg-[#216B49] dark:border-[#141A16]" />
                                <div className="space-y-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <StatusBadge
                                            status={hist.to_status}
                                            size="sm"
                                        />
                                        <span className="font-mono text-[11px] text-[#68716B] dark:text-neutral-400">
                                            {hist.created_at
                                                ? new Date(
                                                      hist.created_at,
                                                  ).toLocaleString('id-ID')
                                                : ''}
                                        </span>
                                    </div>
                                    {hist.note && (
                                        <p className="mt-1.5 rounded-xl border border-[#DDE3DE] bg-[#F8FAF9] p-3 text-xs leading-relaxed text-[#343B36] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
                                            {hist.note}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {report.assignments.some(
                        (a) => a.operational_updates.length > 0,
                    ) && (
                        <div className="mt-8 space-y-4 border-t border-[#DDE3DE] pt-6 dark:border-neutral-800">
                            <h3 className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#171C19] uppercase dark:text-white">
                                <Building className="size-4 text-[#216B49] dark:text-[#10e57a]" />
                                <span>
                                    Catatan Progres Tindak Lanjut dari Petugas
                                    Lapangan
                                </span>
                            </h3>
                            <div className="space-y-3">
                                {report.assignments.map((assignment) =>
                                    assignment.operational_updates.map(
                                        (update) => (
                                            <div
                                                key={update.id}
                                                className="space-y-1.5 rounded-xl border border-emerald-200 bg-[#E8F1EB]/50 p-4 text-xs dark:border-emerald-800/60 dark:bg-emerald-950/30"
                                            >
                                                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#174B35] dark:text-emerald-300">
                                                    <span>
                                                        Tindakan:{' '}
                                                        {getOperationalUpdateTypeLabel(
                                                            update.update_type,
                                                        )}
                                                    </span>
                                                    <span className="font-mono text-[#68716B] dark:text-neutral-400">
                                                        {update.created_at
                                                            ? new Date(
                                                                  update.created_at,
                                                              ).toLocaleString(
                                                                  'id-ID',
                                                              )
                                                            : ''}
                                                    </span>
                                                </div>
                                                <p className="text-xs leading-relaxed text-[#171C19] dark:text-neutral-200">
                                                    {update.note}
                                                </p>
                                            </div>
                                        ),
                                    ),
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Privacy Shield Notice & Location Map */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="space-y-2.5 rounded-2xl border border-emerald-200 bg-[#E8F1EB]/70 p-6 dark:border-emerald-800/60 dark:bg-emerald-950/30">
                        <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#174B35] uppercase dark:text-emerald-300">
                            <Lock className="size-4" />
                            <span>Perlindungan Data Pribadi Pelapor</span>
                        </div>
                        <p className="text-xs leading-relaxed text-[#343B36] dark:text-neutral-300">
                            Nama dan nomor kontak Anda hanya dapat dilihat oleh
                            petugas berwenang. Pada peta dan halaman publik,
                            detail identitas serta data teknis tersembunyi pada
                            foto otomatis dibersihkan.
                        </p>
                    </div>

                    <div className="space-y-4 rounded-2xl border border-[#DDE3DE] bg-white p-6 shadow-xs lg:col-span-2 dark:border-neutral-800 dark:bg-[#141A16]">
                        <h3 className="text-xs font-bold tracking-wider text-[#171C19] uppercase dark:text-white">
                            Peta Posisi Kejadian Terlapor
                        </h3>
                        <div className="overflow-hidden rounded-xl border border-[#DDE3DE] dark:border-neutral-800">
                            <KarhutlaMap
                                reports={[
                                    {
                                        id: report.id,
                                        tracking_code: report.tracking_code,
                                        title: report.title,
                                        category: report.category,
                                        latitude: report.latitude,
                                        longitude: report.longitude,
                                        province: report.province,
                                        regency_city: report.regency_city,
                                        location_description:
                                            report.location_description,
                                        report_status: report.report_status,
                                        status_label: report.status_label,
                                    },
                                ]}
                                height="260px"
                                showLegend={false}
                                showFloatingLegend={false}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
