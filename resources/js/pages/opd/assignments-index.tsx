import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import StatusBadge from '@/components/status-badge';
import { Building, ArrowLeft, ArrowRight, MapPin, Clock } from 'lucide-react';

interface AssignmentItem {
    id: number;
    assignment_status: string;
    assigned_at: string;
    notes?: string | null;
    report: {
        id: number;
        tracking_code: string;
        title: string;
        province?: string | null;
        regency_city?: string | null;
        location_description?: string | null;
        category?: { name: string } | null;
    };
}

interface StatusOption {
    value: string;
    label: string;
    subValues?: string[];
}

interface AssignmentsIndexProps {
    agency: {
        id: number;
        name: string;
        code?: string | null;
    };
    assignments: {
        data: AssignmentItem[];
        current_page: number;
        last_page: number;
        total: number;
        links: Array<{ url: string | null; label: string; active: boolean }>;
    };
    filters: {
        status?: string;
    };
    statusOptions: StatusOption[];
}

const defaultStatusOptions: StatusOption[] = [
    {
        value: 'BARU',
        label: 'Baru',
        subValues: ['BARU', 'ASSIGNED', 'RECEIVED_BY_AGENCY'],
    },
    {
        value: 'DITANGANI',
        label: 'Ditangani',
        subValues: ['DITANGANI', 'IN_PROGRESS'],
    },
    {
        value: 'DITINJAU',
        label: 'Ditinjau',
        subValues: ['DITINJAU', 'SUBMITTED_FOR_REVIEW'],
    },
    {
        value: 'SELESAI',
        label: 'Selesai',
        subValues: ['SELESAI', 'COMPLETED', 'DECLINED_BY_AGENCY'],
    },
];

export default function OpdAssignmentsIndex({
    agency,
    assignments,
    filters,
    statusOptions,
}: AssignmentsIndexProps) {
    const [status, setStatus] = useState(filters.status || '');

    const optionsToRender =
        statusOptions?.length === 4 ? statusOptions : defaultStatusOptions;

    const isOptionActive = (opt: StatusOption) => {
        if (status === opt.value) return true;
        if (opt.subValues && opt.subValues.includes(status)) return true;
        return false;
    };

    const handleFilterChange = (newStatus: string) => {
        const isCurrentActive =
            status === newStatus ||
            (optionsToRender
                .find((o) => o.value === newStatus)
                ?.subValues?.includes(status) ??
                false);
        const nextStatus = isCurrentActive ? '' : newStatus;
        setStatus(nextStatus);
        router.get(
            '/opd/tugas',
            { status: nextStatus || undefined },
            { preserveState: true },
        );
    };

    return (
        <div className="min-h-screen space-y-6 bg-[#F8FAF9] p-4 text-neutral-900 sm:p-6 lg:p-8 dark:bg-[#0D120F] dark:text-neutral-100">
            <Head
                title={`Daftar Penugasan ${agency.code || agency.name} — JAGAIN`}
            />

            {/* Header Bar */}
            <div className="flex flex-col justify-between gap-4 border-b border-neutral-200/80 pb-5 sm:flex-row sm:items-start dark:border-neutral-800">
                <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#216B49] uppercase dark:text-emerald-400">
                        <Building className="size-3.5" />
                        <span>
                            {agency.name}
                            {agency.code ? ` (${agency.code})` : ''}
                        </span>
                    </div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-[#171C19] sm:text-3xl dark:text-white">
                        Daftar Penugasan Lapangan
                    </h1>
                    <p className="max-w-2xl text-xs leading-relaxed text-[#68716B] sm:text-sm dark:text-neutral-400">
                        Tugas penanganan kebakaran hutan dan lahan yang
                        didelegasikan kepada instansi Anda ({assignments.total}{' '}
                        total penugasan).
                    </p>
                </div>

                <Link
                    href="/opd/dashboard"
                    className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-700 shadow-2xs transition-all hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                    <ArrowLeft className="size-3.5" />
                    <span>Kembali ke Dashboard OPD</span>
                </Link>
            </div>

            <div className="space-y-4">
                {/* Filter Tabs (4 ringkas) */}
                <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 text-xs sm:flex-wrap">
                    {optionsToRender.map((opt) => {
                        const active = isOptionActive(opt);
                        return (
                            <button
                                key={opt.value}
                                type="button"
                                onClick={() => handleFilterChange(opt.value)}
                                className={`shrink-0 cursor-pointer rounded-xl border px-4 py-2 text-xs font-semibold transition-all ${
                                    active
                                        ? 'border-[#216B49] bg-[#216B49] text-white shadow-xs'
                                        : 'border-neutral-200 bg-white text-neutral-700 hover:bg-[#E8F1EB] hover:text-[#174B35] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300'
                                }`}
                            >
                                {opt.label}
                            </button>
                        );
                    })}
                </div>

                {/* Desktop Table View (>= lg) */}
                <div className="hidden overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs lg:block dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="w-full">
                        <table className="w-full text-xs">
                            <thead className="border-b border-neutral-200 bg-[#F3F7F4] text-[11px] font-bold tracking-wider text-neutral-700 uppercase dark:border-neutral-800 dark:bg-neutral-800/70 dark:text-neutral-300">
                                <tr>
                                    <th
                                        scope="col"
                                        className="w-[15%] px-3 py-3.5 text-center"
                                    >
                                        Kode Lacak
                                    </th>
                                    <th
                                        scope="col"
                                        className="w-[29%] px-3 py-3.5 text-left"
                                    >
                                        Judul Kejadian
                                    </th>
                                    <th
                                        scope="col"
                                        className="w-[21%] px-3 py-3.5 text-left"
                                    >
                                        Wilayah Operasi
                                    </th>
                                    <th
                                        scope="col"
                                        className="w-[12%] px-2.5 py-3.5 text-center"
                                    >
                                        Status
                                    </th>
                                    <th
                                        scope="col"
                                        className="w-[11%] px-2.5 py-3.5 text-center"
                                    >
                                        Ditugaskan
                                    </th>
                                    <th
                                        scope="col"
                                        className="w-[12%] px-3 py-3.5 text-center"
                                    >
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                                {assignments.data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="py-12 text-center text-xs text-neutral-400"
                                        >
                                            Tidak ada penugasan yang sesuai
                                            dengan kriteria filter ini.
                                        </td>
                                    </tr>
                                ) : (
                                    assignments.data.map((asg) => (
                                        <tr
                                            key={asg.id}
                                            className="transition-colors hover:bg-neutral-50/70 dark:hover:bg-neutral-800/50"
                                        >
                                            <td className="px-3 py-3.5 text-center align-middle font-mono">
                                                <span className="inline-block rounded-md border border-neutral-200 bg-neutral-100 px-2 py-1 font-mono text-[11px] font-semibold tracking-wide break-all text-neutral-800 select-all dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
                                                    {asg.report.tracking_code}
                                                </span>
                                            </td>
                                            <td className="px-3 py-3.5 text-left align-middle break-words">
                                                <div className="space-y-1">
                                                    <div className="text-xs leading-snug font-semibold text-neutral-900 dark:text-white">
                                                        {asg.report.title}
                                                    </div>
                                                    {asg.notes && (
                                                        <div className="mt-1 rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 text-[11px] leading-relaxed text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                                                            <span className="font-semibold text-neutral-800 dark:text-white">
                                                                Instruksi:{' '}
                                                            </span>
                                                            <span>
                                                                {asg.notes}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-3 py-3.5 text-left align-middle break-words">
                                                {(() => {
                                                    const region = [
                                                        asg.report.regency_city,
                                                        asg.report.province,
                                                    ]
                                                        .filter(Boolean)
                                                        .join(', ');
                                                    const desc =
                                                        asg.report
                                                            .location_description;
                                                    if (region && desc) {
                                                        return (
                                                            <div className="space-y-0.5">
                                                                <div className="text-xs font-medium text-neutral-900 dark:text-neutral-100">
                                                                    {region}
                                                                </div>
                                                                <div className="text-[11px] leading-snug text-neutral-500 dark:text-neutral-400">
                                                                    {desc}
                                                                </div>
                                                            </div>
                                                        );
                                                    }
                                                    return (
                                                        <div className="text-xs leading-snug font-medium text-neutral-900 dark:text-neutral-100">
                                                            {region ||
                                                                desc ||
                                                                'Wilayah Terdata Lapangan'}
                                                        </div>
                                                    );
                                                })()}
                                            </td>
                                            <td className="px-2.5 py-3.5 text-center align-middle">
                                                <div className="inline-flex justify-center">
                                                    <StatusBadge
                                                        status={
                                                            asg.assignment_status
                                                        }
                                                        size="sm"
                                                    />
                                                </div>
                                            </td>
                                            <td className="px-2.5 py-3.5 text-center align-middle font-mono text-xs text-neutral-900 dark:text-neutral-100">
                                                <div className="font-medium">
                                                    {new Date(
                                                        asg.assigned_at,
                                                    ).toLocaleDateString(
                                                        'id-ID',
                                                        {
                                                            day: '2-digit',
                                                            month: 'short',
                                                            year: 'numeric',
                                                        },
                                                    )}
                                                </div>
                                                <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                                                    {new Date(
                                                        asg.assigned_at,
                                                    ).toLocaleTimeString(
                                                        'id-ID',
                                                        {
                                                            hour: '2-digit',
                                                            minute: '2-digit',
                                                        },
                                                    )}{' '}
                                                    WIB
                                                </div>
                                            </td>
                                            <td className="px-3 py-3.5 text-center align-middle whitespace-nowrap">
                                                <Link
                                                    href={`/opd/tugas/${asg.id}`}
                                                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-neutral-800 shadow-2xs transition-all hover:border-[#216B49] hover:bg-[#216B49] hover:text-white dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200"
                                                >
                                                    <span>Tindak Lanjut</span>
                                                    <ArrowRight className="size-3.5" />
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Tablet & Mobile Cards View (< lg) */}
                <div className="block space-y-3 lg:hidden">
                    {assignments.data.length === 0 ? (
                        <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center text-xs text-neutral-500 shadow-xs dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                            Tidak ada penugasan yang sesuai dengan kriteria
                            filter ini.
                        </div>
                    ) : (
                        assignments.data.map((asg) => (
                            <div
                                key={asg.id}
                                className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs dark:border-neutral-800 dark:bg-neutral-900"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <span className="rounded-lg border border-emerald-200 bg-[#E8F1EB] px-2.5 py-1 font-mono text-xs font-bold text-[#174B35] dark:border-emerald-800/50 dark:bg-emerald-950/60 dark:text-emerald-300">
                                        {asg.report.tracking_code}
                                    </span>
                                    <StatusBadge
                                        status={asg.assignment_status}
                                        size="sm"
                                    />
                                </div>

                                <div>
                                    <Link
                                        href={`/opd/tugas/${asg.id}`}
                                        className="block text-sm leading-snug font-bold text-[#171C19] transition-colors hover:text-[#216B49] dark:text-white dark:hover:text-emerald-400"
                                    >
                                        {asg.report.title}
                                    </Link>
                                </div>

                                <div className="space-y-1.5 text-xs text-neutral-600 dark:text-neutral-400">
                                    <div className="flex items-start gap-1.5">
                                        <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#216B49] dark:text-emerald-400" />
                                        <span className="leading-snug">
                                            {[
                                                asg.report.regency_city,
                                                asg.report.province,
                                            ]
                                                .filter(Boolean)
                                                .join(', ') ||
                                                asg.report
                                                    .location_description ||
                                                'Wilayah Terdata Lapangan'}
                                        </span>
                                    </div>
                                    {asg.notes && (
                                        <div className="rounded-xl border border-neutral-200/80 bg-neutral-50 p-2.5 text-[11px] leading-relaxed text-neutral-700 dark:border-neutral-700/80 dark:bg-neutral-800/80 dark:text-neutral-300">
                                            <strong className="font-semibold text-neutral-900 dark:text-white">
                                                Instruksi:{' '}
                                            </strong>
                                            {asg.notes}
                                        </div>
                                    )}
                                </div>

                                <div className="flex items-center justify-between gap-2 border-t border-neutral-100 pt-2.5 dark:border-neutral-800">
                                    <div className="flex items-center gap-1 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                                        <Clock className="size-3 text-neutral-400" />
                                        <span>
                                            {new Date(
                                                asg.assigned_at,
                                            ).toLocaleDateString('id-ID', {
                                                day: '2-digit',
                                                month: 'short',
                                            })}{' '}
                                            •{' '}
                                            {new Date(
                                                asg.assigned_at,
                                            ).toLocaleTimeString('id-ID', {
                                                hour: '2-digit',
                                                minute: '2-digit',
                                            })}{' '}
                                            WIB
                                        </span>
                                    </div>

                                    <Link
                                        href={`/opd/tugas/${asg.id}`}
                                        className="inline-flex items-center gap-1 rounded-xl bg-[#216B49] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#174B35] active:scale-95"
                                    >
                                        <span>Tindak Lanjut</span>
                                        <ArrowRight className="size-3.5" />
                                    </Link>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Pagination */}
            {assignments.last_page > 1 && (
                <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white p-3.5 text-xs">
                    <span className="font-sans font-medium text-neutral-500">
                        Halaman {assignments.current_page} dari{' '}
                        {assignments.last_page}
                    </span>
                    <div className="flex items-center gap-1">
                        {assignments.links.map((link, idx) => (
                            <button
                                key={idx}
                                type="button"
                                disabled={!link.url}
                                onClick={() =>
                                    link.url &&
                                    router.get(
                                        link.url,
                                        {},
                                        { preserveState: true },
                                    )
                                }
                                className={`rounded-lg border px-3 py-1 font-sans text-xs transition-all ${
                                    link.active
                                        ? 'border-neutral-900 bg-neutral-900 font-semibold text-white shadow-xs'
                                        : 'border-neutral-200 bg-white font-medium text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50 disabled:opacity-40'
                                }`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
