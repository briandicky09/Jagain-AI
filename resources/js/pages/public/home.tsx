import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import ForestBreezeBackdrop from '@/components/forest-breeze-backdrop';
import KarhutlaMap, {
    MapReport,
    MapObservation,
} from '@/components/karhutla-map';
import AnimatedContent from '@/components/react-bits/AnimatedContent';
import LogoLoop from '@/components/react-bits/LogoLoop';
import SpecularButton from '@/components/react-bits/SpecularButton';
import MagicBento, {
    type MagicBentoItem,
} from '@/components/react-bits/MagicBento';
import CountUp from '@/components/react-bits/CountUp';
import AnimatedList from '@/components/react-bits/AnimatedList';
import ShinyText from '@/components/react-bits/ShinyText';
import {
    MapPin,
    ArrowRight,
    Shield,
    AlertTriangle,
    Satellite,
    Flame,
    PhoneCall,
    Wind,
    CheckCircle2,
    Lock,
} from 'lucide-react';

const provincialContacts = [
    {
        province: 'Kalimantan Barat',
        posko: 'Pusdalops BPBD Provinsi Kalimantan Barat',
        phone: '(0561) 745300',
        address: 'Jl. Sutoyo No. 1, Pontianak',
    },
    {
        province: 'Kalimantan Tengah',
        posko: 'Pusdalops BPBD Provinsi Kalimantan Tengah',
        phone: '(0536) 3221139',
        address: 'Jl. Tjilik Riwut Km. 3.5, Palangka Raya',
    },
    {
        province: 'Kalimantan Selatan',
        posko: 'Pusdalops BPBD Provinsi Kalimantan Selatan',
        phone: '(0511) 4772030',
        address: 'Kawasan Perkantoran Pemprov, Banjarbaru',
    },
    {
        province: 'Kalimantan Timur',
        posko: 'Pusdalops BPBD Provinsi Kalimantan Timur',
        phone: '(0541) 741040',
        address: 'Jl. DI Panjaitan No. 49, Samarinda',
    },
    {
        province: 'Kalimantan Utara',
        posko: 'Pusdalops BPBD Provinsi Kalimantan Utara',
        phone: '(0552) 2024112',
        address: 'Jl. Poros Tanjung Selor, Bulungan',
    },
];

interface HomeProps {
    stats: {
        total_reports: number;
        verified_reports: number;
        active_dispatched: number;
        resolved_reports: number;
        simulated_hotspots: number;
    };
    recentReports: MapReport[];
    reports?: MapReport[];
    observations?: MapObservation[];
    categories?: Array<{ id: number; name: string; slug: string }>;
    provinces?: string[];
}

export default function Home({
    stats,
    recentReports,
    reports = [],
    observations = [],
}: HomeProps) {
    const [selectedProvince, setSelectedProvince] = useState<string>('');
    const [showSatelliteHotspots, setShowSatelliteHotspots] = useState(true);

    const baseReports = reports.length > 0 ? reports : recentReports;
    const mapReports = selectedProvince
        ? baseReports.filter((r) => r.province === selectedProvince)
        : baseReports;

    const baseObservations = showSatelliteHotspots ? observations : [];
    const displayedObservations = selectedProvince
        ? baseObservations.filter((o) => o.province === selectedProvince)
        : baseObservations;

    // Partner & Data Sources Logos for LogoLoop (pure logos without background)
    const partnerLogos = [
        {
            node: (
                <img
                    src="/images/LOGO%20INSTANSI/BRIN.png"
                    alt="BRIN Geospasial"
                    title="BRIN Geospasial (Badan Riset dan Inovasi Nasional)"
                    className="h-[84px] w-auto max-w-none object-contain select-none sm:h-[88px]"
                    loading="lazy"
                />
            ),
            title: 'BRIN Geospasial',
            hoverColor: '#10e57a',
        },
        {
            src: '/images/LOGO%20INSTANSI/BPBD.png',
            alt: 'BPBD 5 Provinsi Kalimantan',
            title: 'BPBD 5 Provinsi Kalimantan',
            hoverColor: '#10e57a',
        },
        {
            src: '/images/LOGO%20INSTANSI/nasa-firms.png',
            alt: 'NASA FIRMS',
            title: 'NASA FIRMS (Fire Information for Resource Management System)',
            hoverColor: '#10e57a',
        },
        {
            src: '/images/LOGO%20INSTANSI/BMKG.png',
            alt: 'BMKG Indonesia',
            title: 'BMKG (Badan Meteorologi, Klimatologi, dan Geofisika)',
            hoverColor: '#10e57a',
        },
        {
            src: '/images/LOGO%20INSTANSI/sipongi.png',
            alt: 'KLHK Sipongi+',
            title: 'KLHK Sipongi+ (Sistem Informasi Pengendalian Karhutla)',
            hoverColor: '#10e57a',
        },
        {
            src: '/images/LOGO%20INSTANSI/BNPB.png',
            alt: 'BNPB Pusdalops',
            title: 'BNPB (Badan Nasional Penanggulangan Bencana)',
            hoverColor: '#10e57a',
        },
        {
            src: '/images/LOGO%20INSTANSI/perhutani.png',
            alt: 'Kementerian Kehutanan RI',
            title: 'Kementerian Kehutanan Republik Indonesia',
            hoverColor: '#10e57a',
        },
    ];

    // AnimatedList Data Mapping for Laporan Terkini
    const reportListItems = recentReports.map((report) => {
        const locationParts = [report.regency_city, report.province].filter(
            Boolean,
        );
        const locationText = locationParts.join(', ');

        return {
            id: report.id,
            tracking_code: report.tracking_code,
            icon: (
                <div className="flex size-8.5 shrink-0 items-center justify-center rounded-xl border border-emerald-200/80 bg-emerald-50 text-emerald-700">
                    <Flame className="size-4" />
                </div>
            ),
            title: (
                <span className="line-clamp-1 block text-xs leading-snug font-bold text-neutral-900 sm:text-[13px]">
                    {report.title}
                </span>
            ),
            description: (
                <div className="mt-1 flex items-center gap-1.5 text-xs text-neutral-500">
                    <span className="font-mono text-[11px] font-semibold text-neutral-600">
                        {report.tracking_code}
                    </span>
                    {locationText && (
                        <>
                            <span className="text-neutral-300">•</span>
                            <span className="max-w-[200px] truncate text-[11px] text-neutral-500">
                                {locationText}
                            </span>
                        </>
                    )}
                </div>
            ),
            meta: (
                <div className="ml-3 flex shrink-0 items-center gap-2.5">
                    <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                            report.report_status === 'DISPATCHED'
                                ? 'border-emerald-200/80 bg-emerald-50 text-emerald-800'
                                : report.report_status === 'NEEDS_INFORMATION'
                                  ? 'border-neutral-200/80 bg-neutral-100 text-neutral-800'
                                  : report.report_status === 'VERIFIED' ||
                                      report.report_status ===
                                          'RESOLVED_VERIFIED'
                                    ? 'border-emerald-200/80 bg-emerald-50 text-emerald-800'
                                    : 'border-neutral-200/70 bg-neutral-100 text-neutral-700'
                        }`}
                    >
                        {report.status_label ||
                            (report.report_status === 'DISPATCHED'
                                ? 'Ditugaskan ke OPD'
                                : 'Baru Dikirim')}
                    </span>
                    <span className="shrink-0 text-[11px] font-medium whitespace-nowrap text-neutral-400 tabular-nums">
                        {report.reported_occurrence_at
                            ? new Date(
                                  report.reported_occurrence_at,
                              ).toLocaleDateString('id-ID', {
                                  day: 'numeric',
                                  month: 'short',
                              })
                            : 'Baru'}
                    </span>
                </div>
            ),
        };
    });

    // MagicBento Grid Items: Geospatial Observation, Analytics, Governance, and Recent Reports
    const bentoItems: MagicBentoItem[] = [
        {
            id: 'geospatial-map',
            colSpan: 12,
            content: (
                <div className="grid h-full grid-cols-1 gap-6 bg-white p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_370px]">
                    {/* Left: Map column */}
                    <div className="flex min-w-0 flex-col">
                        <div className="flex flex-col justify-between gap-4 pb-4 sm:flex-row sm:items-center">
                            <div className="min-w-0">
                                <h3 className="text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">
                                    Sebaran Titik Api di Lapangan
                                </h3>
                                <p className="mt-1 text-xs text-neutral-500">
                                    Pantauan titik koordinat spasial terkini di
                                    wilayah Kalimantan
                                </p>
                            </div>

                            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                                {/* Province Filter Dropdown */}
                                <select
                                    value={selectedProvince}
                                    onChange={(e) =>
                                        setSelectedProvince(e.target.value)
                                    }
                                    className="h-9 cursor-pointer rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 text-xs font-semibold text-neutral-800 transition-all hover:border-neutral-300 hover:bg-white focus:ring-2 focus:ring-[#10e57a] focus:outline-none"
                                >
                                    <option value="">
                                        Semua Provinsi ({mapReports.length})
                                    </option>
                                    <option value="Kalimantan Barat">
                                        Kalbar
                                    </option>
                                    <option value="Kalimantan Tengah">
                                        Kalteng
                                    </option>
                                    <option value="Kalimantan Selatan">
                                        Kalsel
                                    </option>
                                    <option value="Kalimantan Timur">
                                        Kaltim
                                    </option>
                                    <option value="Kalimantan Utara">
                                        Kaltara
                                    </option>
                                </select>

                                {observations.length > 0 && (
                                    <button
                                        id="toggle-satellite-layer"
                                        type="button"
                                        role="switch"
                                        aria-checked={showSatelliteHotspots}
                                        onClick={() =>
                                            setShowSatelliteHotspots((v) => !v)
                                        }
                                        className="group inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 text-xs font-semibold text-neutral-800 transition-all hover:border-neutral-300 active:scale-[0.98]"
                                    >
                                        <Satellite className="size-3.5 text-neutral-500" />
                                        <span>Satelit</span>
                                        <span
                                            className={`relative h-5 w-9 rounded-full transition-colors duration-200 ${
                                                showSatelliteHotspots
                                                    ? 'bg-[#10e57a]'
                                                    : 'bg-neutral-200'
                                            }`}
                                        >
                                            <span
                                                className={`absolute top-0.5 left-0.5 size-4 rounded-full bg-white shadow-xs transition-transform duration-200 ${
                                                    showSatelliteHotspots
                                                        ? 'translate-x-4'
                                                        : 'translate-x-0'
                                                }`}
                                            />
                                        </span>
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="relative flex-1 overflow-hidden rounded-2xl border border-neutral-200/90 shadow-xs">
                            <KarhutlaMap
                                reports={mapReports}
                                observations={displayedObservations}
                                height="470px"
                                minHeight="380px"
                                showLegend={false}
                                showSimulatedNotice={true}
                                className="w-full rounded-none border-0"
                            />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-3.5 font-sans text-xs text-neutral-500">
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                                <span className="inline-flex items-center gap-2 font-medium text-neutral-700">
                                    <span className="inline-block size-2.5 rounded-full bg-neutral-900" />
                                    <span>
                                        Laporan Warga ({mapReports.length})
                                    </span>
                                </span>
                                <span className="inline-flex items-center gap-2 font-medium text-neutral-700">
                                    <span className="inline-block size-2.5 rounded-full bg-[#10e57a]" />
                                    <span>
                                        Titik Panas Satelit (
                                        {displayedObservations.length})
                                    </span>
                                </span>
                            </div>
                            <span className="text-[11px] text-neutral-400">
                                Sumber: NASA FIRMS, BMKG & Warga
                            </span>
                        </div>
                    </div>

                    {/* Right: Clean Ledger Panel */}
                    <aside className="flex flex-col justify-between rounded-2xl border border-neutral-200/80 bg-neutral-50/70 p-5 text-neutral-950 sm:p-6">
                        <div>
                            <div>
                                <h3 className="text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">
                                    Rekap Penanganan
                                </h3>
                                <p className="mt-1 font-sans text-xs leading-relaxed text-neutral-500">
                                    Ringkasan publik seluruh laporan yang
                                    tercatat dalam daftar laporan terbuka.
                                </p>
                            </div>

                            {/* Total Reports Card */}
                            <div className="mt-5 flex items-center justify-between rounded-xl border border-neutral-200/80 bg-white p-4 shadow-xs">
                                <div>
                                    <span className="block text-[10px] font-bold tracking-wider text-neutral-400 uppercase">
                                        Total Laporan Masuk
                                    </span>
                                    <span className="mt-0.5 block text-xs font-semibold text-neutral-700">
                                        Catatan Resmi Kalimantan
                                    </span>
                                </div>
                                <div className="text-3xl font-black text-neutral-950 tabular-nums sm:text-4xl">
                                    <CountUp
                                        to={stats.total_reports}
                                        duration={1.6}
                                    />
                                </div>
                            </div>

                            {/* Breakdown List */}
                            <div className="mt-5 space-y-4">
                                {[
                                    {
                                        label: 'Terverifikasi',
                                        value: stats.verified_reports,
                                        delay: 0.1,
                                        color: 'bg-[#10e57a]',
                                    },
                                    {
                                        label: 'Ditangani petugas OPD',
                                        value: stats.active_dispatched,
                                        delay: 0.2,
                                        color: 'bg-emerald-600',
                                    },
                                    {
                                        label: 'Selesai diperiksa',
                                        value: stats.resolved_reports,
                                        delay: 0.3,
                                        color: 'bg-neutral-900',
                                    },
                                ].map((row) => {
                                    const pct =
                                        stats.total_reports > 0
                                            ? Math.round(
                                                  (row.value /
                                                      stats.total_reports) *
                                                      100,
                                              )
                                            : 0;
                                    return (
                                        <div
                                            key={row.label}
                                            className="space-y-1.5"
                                        >
                                            <div className="flex items-center justify-between text-xs">
                                                <span className="font-semibold text-neutral-700">
                                                    {row.label}
                                                </span>
                                                <div className="flex items-center gap-1.5 tabular-nums">
                                                    <span className="text-sm font-bold text-neutral-950">
                                                        <CountUp
                                                            to={row.value}
                                                            duration={1.6}
                                                            delay={row.delay}
                                                        />
                                                    </span>
                                                    <span className="text-[11px] text-neutral-400">
                                                        ({pct}%)
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-200/70">
                                                <div
                                                    className={`h-full rounded-full ${row.color} transition-[width] duration-700 ease-out`}
                                                    style={{ width: `${pct}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Bottom Link */}
                        <div className="mt-6 border-t border-neutral-200/70 pt-6">
                            <a
                                id="audit-methodology-link"
                                href="#transparansi"
                                className="group flex items-center justify-between text-xs font-bold text-neutral-800 transition-colors hover:text-black"
                            >
                                <span>Cara kerja &amp; keterbukaan data</span>
                                <ArrowRight className="size-3.5 text-neutral-600 transition-transform group-hover:translate-x-1" />
                            </a>
                        </div>
                    </aside>
                </div>
            ),
        },
        {
            id: 'verified-reports',
            colSpan: 12,
            content: (
                <div className="flex h-full flex-col justify-between p-6 sm:p-8">
                    {/* Header */}
                    <div className="border-b border-neutral-100 pb-4">
                        <div className="mb-2 inline-flex items-center rounded-full border border-emerald-200/60 bg-emerald-50 px-3 py-1 text-[10px] font-bold tracking-wider text-neutral-800 uppercase">
                            <span>Dokumen Terverifikasi</span>
                        </div>
                        <h3 className="text-xl font-black tracking-tight text-neutral-900 sm:text-2xl">
                            Laporan Terkini di Lapangan
                        </h3>
                    </div>

                    {/* Animated Report Feed */}
                    {recentReports.length === 0 ? (
                        <div className="py-12 text-center text-xs text-neutral-400">
                            Belum ada laporan terdaftar dalam arsip publik.
                        </div>
                    ) : (
                        <div className="my-auto py-3">
                            <AnimatedList
                                items={reportListItems}
                                onItemSelect={(item) => {
                                    if (item?.tracking_code) {
                                        router.visit(
                                            `/laporan-publik/${item.tracking_code}`,
                                        );
                                    }
                                }}
                                animation="none"
                                theme="light"
                                accentColor="#10e57a"
                                radius={14}
                                gap={12}
                                width="100%"
                                maxHeight={340}
                                frame={false}
                                showGradients={false}
                                displayScrollbar={false}
                            />
                        </div>
                    )}

                    {/* Footer */}
                    <div className="mt-2 border-t border-neutral-100 pt-4 text-xs">
                        <span className="text-[11px] font-medium text-neutral-400">
                            Pembaruan otomatis dari satelit NASA FIRMS &
                            verifikasi posko
                        </span>
                    </div>
                </div>
            ),
        },
    ];

    return (
        <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-hidden bg-white font-sans text-neutral-900 antialiased selection:bg-[#10e57a] selection:text-black">
            <Head title="JAGAIN — Platform Transparansi Karhutla Kalimantan" />

            <Navbar />

            <main className="flex-1">
                {/* =========================================================================
                    1. ORGANIC WAVE HERO SECTION (Cyber Green #10E57A + Forest Breeze)
                    Natural rolling terrain wave divider, generous breathing room
                    ========================================================================= */}
                <section
                    id="beranda"
                    className="relative z-20 scroll-mt-24 overflow-hidden bg-[#10e57a] px-4 pt-32 pb-24 text-black sm:px-6 sm:pt-36 sm:pb-28 lg:px-8 lg:pt-40 lg:pb-32"
                >
                    <ForestBreezeBackdrop variant="hero" />
                    <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6">
                        <AnimatedContent
                            distance={36}
                            direction="vertical"
                            duration={0.8}
                            delay={0.1}
                            ease="power3.out"
                            className="flex flex-col items-center text-center"
                        >
                            <div className="mb-4 inline-flex items-center rounded-full bg-black px-4 py-1.5 text-[10px] font-bold tracking-[0.2em] text-white uppercase shadow-md sm:mb-6 sm:text-[11px]">
                                <span>REGISTER PUBLIK RESMI KALIMANTAN</span>
                            </div>

                            <h1 className="w-full text-center text-3xl leading-[1.08] font-black tracking-tight uppercase sm:text-5xl sm:leading-[1.04] md:text-6xl lg:text-[68px] xl:text-[76px]">
                                <span className="block whitespace-nowrap">
                                    <ShinyText
                                        text="PANTAU KARHUTLA"
                                        color="#ffffff"
                                        shineColor="#86efac"
                                        speed={2.2}
                                        shineWidth={42}
                                        softness={0.7}
                                        glow={0.4}
                                        trigger="loop"
                                        className="inline-block"
                                    />
                                </span>
                                <span className="mt-1.5 block whitespace-nowrap sm:mt-2.5">
                                    <ShinyText
                                        text="KAWAL PENANGANAN"
                                        color="#ffffff"
                                        shineColor="#86efac"
                                        speed={2.2}
                                        delay={0.3}
                                        shineWidth={42}
                                        softness={0.7}
                                        glow={0.4}
                                        trigger="loop"
                                        className="inline-block"
                                    />
                                </span>
                            </h1>

                            <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-relaxed font-semibold text-balance text-white/95 sm:mt-6 sm:text-base md:text-lg lg:text-xl">
                                Platform independen untuk mengawal laporan
                                kebakaran hutan dan lahan Kalimantan. Data
                                terbuka, koordinat presisi, dan tuntas diaudit.
                            </p>

                            {/* Action CTAs: SpecularButton for Lapor Karhutla */}
                            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5 sm:mt-8 sm:gap-4">
                                <SpecularButton
                                    size="md"
                                    radius={999}
                                    tint="#000000"
                                    tintOpacity={1}
                                    textColor="#ffffff"
                                    lineColor="#10e57a"
                                    baseColor="#27272a"
                                    intensity={1.4}
                                    idleIntensity={0.5}
                                    glow={1.2}
                                    followMouse
                                    onClick={() => router.visit('/lapor')}
                                    className="cursor-pointer py-1.5 pr-2 pl-5 text-sm font-bold shadow-xl transition-all select-none active:scale-95"
                                >
                                    <span className="flex items-center gap-2.5">
                                        <span>Lapor Karhutla</span>
                                        <span className="flex size-7 items-center justify-center rounded-full bg-black/60 text-white">
                                            <ArrowRight className="size-3.5" />
                                        </span>
                                    </span>
                                </SpecularButton>

                                <a
                                    href="#peta-sebaran"
                                    className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 bg-black/50 px-6 py-2.5 text-sm font-bold text-white shadow-md backdrop-blur-xs transition-all duration-200 hover:scale-105 hover:border-white hover:bg-black/70 active:scale-95"
                                >
                                    <span>Buka Peta Sebaran</span>
                                    <ArrowRight className="size-3.5" />
                                </a>
                            </div>
                        </AnimatedContent>
                    </div>

                    {/* Organic Rolling Terrain Wave Divider (Aliran Gelombang Asimetris Halus) */}
                    <div className="pointer-events-none absolute inset-x-0 -bottom-1 z-10 leading-none">
                        <svg
                            viewBox="0 0 1440 90"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="block h-[45px] w-full sm:h-[65px] lg:h-[85px]"
                            preserveAspectRatio="none"
                        >
                            <defs>
                                <linearGradient
                                    id="waveRidgeGlow"
                                    x1="0%"
                                    y1="0%"
                                    x2="100%"
                                    y2="0%"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor="#01240e"
                                        stopOpacity="0.25"
                                    />
                                    <stop
                                        offset="50%"
                                        stopColor="#045624"
                                        stopOpacity="0.08"
                                    />
                                    <stop
                                        offset="100%"
                                        stopColor="#01240e"
                                        stopOpacity="0.3"
                                    />
                                </linearGradient>
                            </defs>
                            {/* Subtle terrain ridge accent line */}
                            <path
                                d="M0 45 C280 24 540 78 820 48 C1100 18 1280 62 1440 38"
                                stroke="url(#waveRidgeGlow)"
                                strokeWidth="2.5"
                                fill="none"
                            />
                            {/* Seamless Organic White Wave Cutting into Cyber Green */}
                            <path
                                d="M0 90 L1440 90 L1440 38 C1280 62 1100 18 820 48 C540 78 280 24 0 45 Z"
                                fill="#ffffff"
                            />
                        </svg>
                    </div>
                </section>

                {/* =========================================================================
                    2. TRUST BADGES & LOGO LOOP (Pure White Background + Reactive Reel)
                    Spacious breathing room below wave shape
                    ========================================================================= */}
                <section className="mx-auto w-full max-w-5xl px-4 pt-10 pb-14 text-center sm:px-6 sm:pt-14 lg:px-8">
                    <AnimatedContent
                        distance={24}
                        duration={0.8}
                        threshold={0.15}
                        initialOpacity={1}
                    >
                        {/* Infinite Smooth Logo Loop */}
                        <div>
                            <div className="mb-8 text-xs font-semibold tracking-wide text-neutral-600 sm:text-sm">
                                Integrasi Sumber Data & Mitra Observasi
                            </div>

                            <div className="relative overflow-hidden py-8">
                                <LogoLoop
                                    logos={partnerLogos}
                                    speed={40}
                                    direction="left"
                                    logoHeight={80}
                                    gap={76}
                                    fadeOut={true}
                                    fadeOutWidth={0.15}
                                    scaleOnHover={true}
                                    ariaLabel="Mitra Observasi dan Sumber Data Jagain"
                                />
                            </div>
                        </div>
                    </AnimatedContent>
                </section>

                {/* =========================================================================
                    3. OBSERVASI GEOSPASIAL & PETA SEBARAN (Magic Bento Grid)
                    ========================================================================= */}
                <section
                    id="peta-sebaran"
                    className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 pb-24 sm:px-6 lg:px-8"
                >
                    <AnimatedContent
                        distance={40}
                        duration={0.9}
                        threshold={0.1}
                        initialOpacity={1}
                    >
                        <div className="mx-auto mb-8 max-w-3xl space-y-3 text-center sm:mb-10">
                            <div className="inline-flex items-center rounded-full border border-emerald-200/80 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold tracking-wider text-emerald-950 uppercase">
                                <span>
                                    Peta Sebaran &amp; Ringkasan Laporan
                                </span>
                            </div>
                            <h2 className="text-2xl leading-snug font-black tracking-tight text-neutral-950 sm:text-3xl md:text-4xl">
                                Peta Sebaran &amp; Rekap Penanganan Karhutla
                            </h2>
                            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
                                Pemantauan titik api terpadu dari titik panas
                                satelit dan laporan warga terverifikasi
                                se-Kalimantan.
                            </p>
                        </div>

                        <MagicBento
                            items={bentoItems}
                            columns={12}
                            rowHeight="auto"
                            gap={24}
                            radius={24}
                            theme="light"
                            glowColor="#10e57a"
                            enableBorderGlow={true}
                            enableSpotlight={true}
                            spotlightRadius={320}
                            clickEffect={true}
                            enableTilt={false}
                            enableMagnetism={false}
                            intro={false}
                        />
                    </AnimatedContent>
                </section>

                {/* =========================================================================
                    4. PANDUAN KESELAMATAN & MITIGASI KRISIS
                    ========================================================================= */}
                <section
                    id="panduan-keselamatan"
                    className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 pb-24 sm:px-6 lg:px-8"
                >
                    <AnimatedContent
                        distance={30}
                        duration={0.8}
                        threshold={0.1}
                        initialOpacity={1}
                    >
                        <div className="mx-auto mb-8 max-w-3xl space-y-2.5 text-center sm:mb-10">
                            <div className="inline-flex items-center rounded-full border border-emerald-200/80 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold tracking-wider text-emerald-950 uppercase">
                                <span>Protokol Keselamatan Lapangan</span>
                            </div>
                            <h2 className="text-2xl leading-snug font-black tracking-tight text-neutral-950 sm:text-3xl md:text-4xl">
                                Panduan Keselamatan & Mitigasi Karhutla
                            </h2>
                            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
                                Pedoman perlindungan diri warga, standar mutu
                                udara (ISPU), serta direktori posko tanggap
                                darurat se-Kalimantan.
                            </p>
                        </div>

                        {/* Peatland Danger Directive Card with Indonesian Karhutla Image */}
                        <div className="mb-8 overflow-hidden rounded-3xl border border-amber-200/90 bg-white shadow-xs transition-shadow hover:shadow-md sm:mb-10">
                            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                                {/* Left Column: Directive & Advisory (7 cols) */}
                                <div className="flex flex-col justify-between bg-gradient-to-br from-amber-50/60 via-amber-50/20 to-white p-6 sm:p-8 lg:col-span-7">
                                    <div className="space-y-4">
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-100 px-3 py-1 text-xs font-bold tracking-wider text-amber-950 uppercase">
                                                <Flame className="size-3.5 text-amber-700" />
                                                <span>Bahaya Lahan Gambut</span>
                                            </div>
                                            <a
                                                href="tel:112"
                                                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-neutral-950 shadow-xs transition-colors hover:bg-amber-300"
                                            >
                                                <PhoneCall className="size-3" />
                                                <span>Darurat: 112</span>
                                            </a>
                                        </div>

                                        <div className="space-y-2">
                                            <h3 className="text-xl font-black tracking-tight text-neutral-950 sm:text-2xl">
                                                Dilarang Menginjak Lahan Gambut
                                                Berasap
                                            </h3>
                                            <p className="font-sans text-sm leading-relaxed text-neutral-700">
                                                Bara api membakar 1–3 meter di
                                                bawah permukaan tanah (
                                                <em>smoldering</em>) dan
                                                berisiko amblas seketika saat
                                                terinjak.
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-100/70 p-3.5 text-xs leading-relaxed font-medium text-amber-950">
                                            <AlertTriangle className="size-4 shrink-0 text-amber-800" />
                                            <span>
                                                <strong className="font-bold">
                                                    Peringatan:
                                                </strong>{' '}
                                                Jangan mendekat untuk foto atau
                                                video. Serahkan pemadaman gambut
                                                kepada Manggala Agni dan BPBD.
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between border-t border-amber-200/60 pt-4 text-[11px] text-neutral-500">
                                        <span className="font-semibold text-neutral-700">
                                            Satgas Manggala Agni & BPBD
                                        </span>
                                        <span>Protokol Lapangan</span>
                                    </div>
                                </div>

                                {/* Right Column: Indonesian Karhutla Image (5 cols) */}
                                <div className="relative min-h-[220px] overflow-hidden bg-neutral-900 sm:min-h-[260px] lg:col-span-5 lg:min-h-full">
                                    <img
                                        src="/images/karhutla-gambut.jpg"
                                        alt="Petugas Manggala Agni menangani kebakaran lahan gambut di Indonesia"
                                        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                                        loading="lazy"
                                    />
                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                                    <div className="absolute right-4 bottom-3.5 left-4 text-xs text-white">
                                        <p className="text-[11px] leading-snug font-medium text-neutral-200 drop-shadow-sm">
                                            Operasi pemadaman bara api bawah
                                            tanah (smoldering) di lahan gambut
                                            Kalimantan.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Direct Safety Actions & Emergency Hub (2 Columns) */}
                        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                            {/* Left: 4 Direct Safety Steps + ISPU reference (7 cols) */}
                            <div className="space-y-5 rounded-3xl border border-neutral-200/90 bg-white p-6 shadow-sm sm:p-7 lg:col-span-7">
                                <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                                    <div>
                                        <div className="mb-1 inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-emerald-800 uppercase">
                                            Tindakan Warga
                                        </div>
                                        <h3 className="text-lg font-black text-neutral-950">
                                            Prosedur Perlindungan Diri &
                                            Keluarga
                                        </h3>
                                    </div>
                                    <span className="hidden text-xs font-medium text-neutral-400 sm:inline">
                                        4 Langkah Inti
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                                    <div className="space-y-1 rounded-2xl border border-neutral-200/70 bg-neutral-50/80 p-4">
                                        <div className="flex items-center gap-2 text-xs font-bold text-neutral-900">
                                            <span className="flex size-5 items-center justify-center rounded-md bg-neutral-900 text-[11px] font-black text-white">
                                                1
                                            </span>
                                            <span>Lawan Arah Angin</span>
                                        </div>
                                        <p className="font-sans text-xs leading-relaxed text-neutral-600">
                                            Jaga jarak minimal 500m di posisi
                                            berlawanan arah angin (
                                            <em>upwind</em>) dari kobaran api.
                                        </p>
                                    </div>

                                    <div className="space-y-1 rounded-2xl border border-neutral-200/70 bg-neutral-50/80 p-4">
                                        <div className="flex items-center gap-2 text-xs font-bold text-neutral-900">
                                            <span className="flex size-5 items-center justify-center rounded-md bg-neutral-900 text-[11px] font-black text-white">
                                                2
                                            </span>
                                            <span>Respirator N95</span>
                                        </div>
                                        <p className="font-sans text-xs leading-relaxed text-neutral-600">
                                            Gunakan masker N95 atau KN95 yang
                                            menempel rapat tanpa celah untuk
                                            partikulat PM2.5.
                                        </p>
                                    </div>

                                    <div className="space-y-1 rounded-2xl border border-neutral-200/70 bg-neutral-50/80 p-4">
                                        <div className="flex items-center gap-2 text-xs font-bold text-neutral-900">
                                            <span className="flex size-5 items-center justify-center rounded-md bg-neutral-900 text-[11px] font-black text-white">
                                                3
                                            </span>
                                            <span>Segel Ruang Bersih</span>
                                        </div>
                                        <p className="font-sans text-xs leading-relaxed text-neutral-600">
                                            Tutup celah ventilasi rumah dengan
                                            kain lembap, amankan kelompok rentan
                                            di ruang ber-HEPA filter.
                                        </p>
                                    </div>

                                    <div className="space-y-1 rounded-2xl border border-neutral-200/70 bg-neutral-50/80 p-4">
                                        <div className="flex items-center gap-2 text-xs font-bold text-neutral-900">
                                            <span className="flex size-5 items-center justify-center rounded-md bg-neutral-900 text-[11px] font-black text-white">
                                                4
                                            </span>
                                            <span>Evakuasi Cepat</span>
                                        </div>
                                        <p className="font-sans text-xs leading-relaxed text-neutral-600">
                                            Bila jarak pandang di bawah 50m atau
                                            bau belerang menyengat, segera
                                            ungsikan keluarga ke shelter BPBD.
                                        </p>
                                    </div>
                                </div>

                                {/* Modern Minimalist ISPU Bar */}
                                <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-neutral-100 pt-3.5 text-[11px]">
                                    <div className="flex items-center gap-1.5 font-semibold text-neutral-800">
                                        <Wind className="size-3.5 text-neutral-400" />
                                        <span>Panduan Mutu Udara (ISPU):</span>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200/80 bg-neutral-50/80 px-2.5 py-1 text-[11px] font-medium text-neutral-800 transition-colors hover:bg-neutral-100/70">
                                            <span className="size-1.5 rounded-full bg-[#10e57a]" />
                                            <span>Baik</span>
                                            <span className="font-mono text-[10px] text-neutral-600 tabular-nums">
                                                (0–50)
                                            </span>
                                        </span>
                                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200/80 bg-neutral-50/80 px-2.5 py-1 text-[11px] font-medium text-neutral-800 transition-colors hover:bg-neutral-100/70">
                                            <span className="size-1.5 rounded-full bg-neutral-400" />
                                            <span>Sedang</span>
                                            <span className="font-mono text-[10px] text-neutral-600 tabular-nums">
                                                (51–100)
                                            </span>
                                        </span>
                                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200/80 bg-neutral-50/80 px-2.5 py-1 text-[11px] font-medium text-neutral-800 transition-colors hover:bg-neutral-100/70">
                                            <span className="size-1.5 rounded-full bg-neutral-600" />
                                            <span>Tidak Sehat</span>
                                            <span className="font-mono text-[10px] text-neutral-600 tabular-nums">
                                                (101–200)
                                            </span>
                                        </span>
                                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200/80 bg-neutral-50/80 px-2.5 py-1 text-[11px] font-medium text-neutral-800 transition-colors hover:bg-neutral-100/70">
                                            <span className="size-1.5 rounded-full bg-neutral-950" />
                                            <span>Berbahaya</span>
                                            <span className="font-mono text-[10px] text-neutral-600 tabular-nums">
                                                (&gt;300)
                                            </span>
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Right: BPBD Emergency Directory (5 cols) */}
                            <div className="space-y-4 rounded-3xl border border-neutral-200/90 bg-white p-6 shadow-sm sm:p-7 lg:col-span-5">
                                <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                                    <div>
                                        <div className="mb-1 inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-emerald-800 uppercase">
                                            Kanal Darurat
                                        </div>
                                        <h3 className="text-lg font-black text-neutral-950">
                                            Posko Pusdalops BPBD
                                        </h3>
                                    </div>
                                    <a
                                        href="tel:112"
                                        className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#10e57a] px-3 py-1 text-[11px] font-bold text-black shadow-xs transition-colors hover:bg-emerald-400"
                                    >
                                        <PhoneCall className="size-3" />
                                        <span>DARURAT: 112</span>
                                    </a>
                                </div>

                                <div className="space-y-2">
                                    {provincialContacts.map((c, idx) => (
                                        <div
                                            key={idx}
                                            className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200/70 bg-neutral-50 p-3 transition-all hover:bg-neutral-100/80"
                                        >
                                            <div className="min-w-0">
                                                <div className="truncate text-xs font-bold text-neutral-900">
                                                    {c.province}
                                                </div>
                                                <div className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-neutral-500">
                                                    <MapPin className="size-3 shrink-0 text-neutral-400" />
                                                    <span className="truncate">
                                                        {c.address}
                                                    </span>
                                                </div>
                                            </div>
                                            <a
                                                href={`tel:${c.phone.replace(/[^0-9]/g, '')}`}
                                                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#10e57a] px-3 py-1 text-xs font-bold text-black shadow-xs transition-all hover:bg-emerald-400 active:scale-95"
                                            >
                                                <PhoneCall className="size-3" />
                                                <span>{c.phone}</span>
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </AnimatedContent>
                </section>

                {/* =========================================================================
                    5. TRANSPARANSI, PROVENANCE & BATASAN SISTEM
                    ========================================================================= */}
                <section
                    id="transparansi"
                    className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 pb-24 sm:px-6 lg:px-8"
                >
                    <AnimatedContent
                        distance={30}
                        duration={0.8}
                        threshold={0.1}
                        initialOpacity={1}
                    >
                        <div className="mx-auto mb-8 max-w-3xl space-y-2.5 text-center sm:mb-10">
                            <div className="inline-flex items-center rounded-full border border-emerald-200/80 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold tracking-wider text-emerald-950 uppercase">
                                <span>Transparansi &amp; Sumber Data</span>
                            </div>
                            <h2 className="text-2xl leading-snug font-black tracking-tight text-neutral-950 sm:text-3xl md:text-4xl">
                                Prinsip Keterbukaan &amp; Privasi Warga
                            </h2>
                            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
                                Setiap laporan dapat dipantau perkembangannya
                                secara terbuka, identitas pelapor dilindungi
                                penuh, dan batas peran sistem dijelaskan secara
                                terbuka.
                            </p>
                        </div>

                        {/* Live Trust Metrics Strip */}
                        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                            <div className="rounded-2xl border border-neutral-200/80 bg-neutral-50 p-4 text-center shadow-xs sm:p-5 sm:text-left">
                                <div className="text-2xl font-black text-neutral-900 tabular-nums sm:text-3xl">
                                    <CountUp to={100} duration={1.5} />%
                                </div>
                                <span className="mt-1 block text-[11px] font-semibold text-neutral-500">
                                    Riwayat Penanganan Terbuka
                                </span>
                            </div>
                            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-4 text-center shadow-xs sm:p-5 sm:text-left">
                                <div className="text-2xl font-black text-emerald-800 tabular-nums sm:text-3xl">
                                    <CountUp to={5} duration={1.2} />
                                </div>
                                <span className="mt-1 block text-[11px] font-semibold text-emerald-700">
                                    Provinsi Kalimantan
                                </span>
                            </div>
                            <div className="rounded-2xl border border-neutral-200/80 bg-neutral-50 p-4 text-center shadow-xs sm:p-5 sm:text-left">
                                <div className="text-2xl font-black text-neutral-900 tabular-nums sm:text-3xl">
                                    <CountUp to={0} duration={0.8} />
                                </div>
                                <span className="mt-1 block text-[11px] font-semibold text-neutral-500">
                                    Kompromi Data Pribadi
                                </span>
                            </div>
                            <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-4 text-center text-white shadow-xs sm:p-5 sm:text-left">
                                <div className="text-2xl font-black text-[#10e57a] tabular-nums sm:text-3xl">
                                    24/7
                                </div>
                                <span className="mt-1 block text-[11px] font-semibold text-neutral-400">
                                    Akses Gratis untuk Publik
                                </span>
                            </div>
                        </div>

                        {/* 3 Core Trust Pillars */}
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                            <div className="flex flex-col justify-between space-y-4 rounded-3xl border border-neutral-200/90 bg-white p-6 shadow-sm sm:p-7">
                                <div className="space-y-3">
                                    <div className="flex size-10 items-center justify-center rounded-2xl border border-emerald-200/80 bg-emerald-50 text-emerald-700">
                                        <CheckCircle2 className="size-5" />
                                    </div>
                                    <h3 className="text-lg font-bold text-neutral-950">
                                        Catatan Terbuka &amp; Permanen
                                    </h3>
                                    <p className="font-sans text-xs leading-relaxed text-neutral-600 sm:text-sm">
                                        Seluruh lokasi dan urutan penanganan
                                        laporan tercatat permanen di daftar
                                        publik dengan waktu pencatatan yang
                                        jelas.
                                    </p>
                                </div>
                                <div className="border-t border-neutral-100 pt-2 text-[11px] font-semibold text-emerald-700">
                                    Mencegah Manipulasi Data
                                </div>
                            </div>

                            <div className="flex flex-col justify-between space-y-4 rounded-3xl border border-neutral-200/90 bg-white p-6 shadow-sm sm:p-7">
                                <div className="space-y-3">
                                    <div className="flex size-10 items-center justify-center rounded-2xl border border-emerald-200/80 bg-emerald-50 text-emerald-700">
                                        <Lock className="size-5" />
                                    </div>
                                    <h3 className="text-lg font-bold text-neutral-950">
                                        Privasi Pelapor Terlindungi
                                    </h3>
                                    <p className="font-sans text-xs leading-relaxed text-neutral-600 sm:text-sm">
                                        Nama dan nomor telepon pelapor
                                        disamarkan otomatis agar identitas tetap
                                        aman. Petugas lapangan hanya menerima
                                        titik lokasi kejadian.
                                    </p>
                                </div>
                                <div className="border-t border-neutral-100 pt-2 text-[11px] font-semibold text-emerald-700">
                                    Perlindungan Warga Pelapor
                                </div>
                            </div>

                            <div className="flex flex-col justify-between space-y-4 rounded-3xl border border-neutral-200/90 bg-white p-6 shadow-sm sm:p-7">
                                <div className="space-y-3">
                                    <div className="flex size-10 items-center justify-center rounded-2xl border border-amber-200/80 bg-amber-50 text-amber-700">
                                        <Shield className="size-5" />
                                    </div>
                                    <h3 className="text-lg font-bold text-neutral-950">
                                        Batas Tanggung Jawab Sistem
                                    </h3>
                                    <p className="font-sans text-xs leading-relaxed text-neutral-600 sm:text-sm">
                                        JAGAIN adalah platform pemantauan
                                        terbuka masyarakat sipil. Untuk keadaan
                                        darurat yang mengancam nyawa, warga
                                        wajib menghubungi 112 atau posko pemadam
                                        terdekat.
                                    </p>
                                </div>
                                <div className="border-t border-neutral-100 pt-2 text-[11px] font-semibold text-amber-700">
                                    Kanal Darurat Tetap 112
                                </div>
                            </div>
                        </div>
                    </AnimatedContent>
                </section>
            </main>

            <Footer />
        </div>
    );
}
