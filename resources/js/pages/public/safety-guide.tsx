import React, { useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    FileText,
    Printer,
    AlertTriangle,
    CheckCircle2,
    ExternalLink,
} from 'lucide-react';

const ispuLevels = [
    {
        range: '0 - 50',
        category: 'Baik',
        badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-300',
        description:
            'Tingkat mutu udara sangat baik, tidak memberikan efek negatif terhadap manusia maupun ekosistem gambut.',
        action: 'Aktivitas luar ruangan dapat dilakukan secara normal.',
    },
    {
        range: '51 - 100',
        category: 'Sedang',
        badgeBg: 'bg-yellow-50 text-yellow-900 border-yellow-300',
        description:
            'Mutu udara masih dapat diterima bagi kesehatan manusia dan vegetasi.',
        action: 'Kelompok sangat sensitif disarankan membatasi aktivitas fisik intensif di luar ruangan.',
    },
    {
        range: '101 - 200',
        category: 'Tidak Sehat',
        badgeBg: 'bg-orange-50 text-orange-900 border-orange-300',
        description:
            'Mutu udara bersifat merugikan bagi manusia, hewan, dan tumbuhan yang terpapar kabut asap partikulat.',
        action: 'Wajib mengenakan respirator partikulat N95/KN95 di luar ruangan. Batasi kegiatan luar ruang.',
    },
    {
        range: '201 - 300',
        category: 'Sangat Tidak Sehat',
        badgeBg: 'bg-rose-50 text-rose-900 border-rose-300',
        description:
            'Dapat meningkatkan risiko gangguan pernapasan akut secara luas pada seluruh segmen populasi masyarakat.',
        action: 'Hindari aktivitas di luar ruangan. Tutup rapat celah ventilasi rumah dan aktifkan pembersih udara HEPA.',
    },
    {
        range: '> 300',
        category: 'Berbahaya',
        badgeBg: 'bg-purple-50 text-purple-900 border-purple-300',
        description:
            'Tingkat mutu udara berbahaya secara umum dan dapat menimbulkan dampak kesehatan serius dan keracunan gas karbon.',
        action: 'Tetap berada di dalam ruang kedap udara atau segera lakukan evakuasi ke shelter udara bersih pemerintah daerah.',
    },
];

const provincialContacts = [
    {
        province: 'Kalimantan Barat',
        posko: 'Pusdalops BPBD Provinsi Kalimantan Barat',
        phone: '(0561) 745300',
        address: 'Jl. Sutoyo No. 1, Kota Pontianak',
    },
    {
        province: 'Kalimantan Tengah',
        posko: 'Pusdalops BPBD Provinsi Kalimantan Tengah',
        phone: '(0536) 3221139',
        address: 'Jl. Tjilik Riwut Km. 3.5, Kota Palangka Raya',
    },
    {
        province: 'Kalimantan Selatan',
        posko: 'Pusdalops BPBD Provinsi Kalimantan Selatan',
        phone: '(0511) 4772030',
        address: 'Kawasan Perkantoran Pemprov, Kota Banjarbaru',
    },
    {
        province: 'Kalimantan Timur',
        posko: 'Pusdalops BPBD Provinsi Kalimantan Timur',
        phone: '(0541) 741040',
        address: 'Jl. DI Panjaitan No. 49, Kota Samarinda',
    },
    {
        province: 'Kalimantan Utara',
        posko: 'Pusdalops BPBD Provinsi Kalimantan Utara',
        phone: '(0552) 2024112',
        address: 'Jl. Poros Tanjung Selor, Kab. Bulungan',
    },
];

export default function SafetyGuide() {
    useEffect(() => {
        document.documentElement.classList.remove('dark');
        document.documentElement.style.colorScheme = 'light';
    }, []);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen bg-[#eaeeeb] font-sans text-neutral-900 antialiased selection:bg-[#10e57a] selection:text-black">
            <Head title="Dokumen SOP Tanggap Darurat & Penanggulangan Karhutla — JAGAIN" />

            {/* Print Styles */}
            <style>{`
                @media print {
                    .no-print {
                        display: none !important;
                    }
                    body, html {
                        background: #ffffff !important;
                        padding: 0 !important;
                        margin: 0 !important;
                    }
                    .document-sheet {
                        box-shadow: none !important;
                        border: none !important;
                        margin: 0 !important;
                        max-width: 100% !important;
                        padding: 24px 32px !important;
                    }
                }
            `}</style>

            {/* Top Toolbar / Document Navigation Bar (Hidden on Print) */}
            <header className="no-print sticky top-0 z-30 flex h-14 w-full items-center justify-between border-b border-neutral-300 bg-white px-4 shadow-xs sm:px-8">
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-xs font-bold text-neutral-700 shadow-2xs transition-colors hover:bg-neutral-50"
                        title="Kembali ke halaman sebelumnya"
                    >
                        <ArrowLeft className="size-3.5 text-neutral-600" />
                        <span>Kembali</span>
                    </button>

                    <div className="mx-1 hidden h-4 w-px bg-neutral-300 sm:block" />

                    <div className="flex items-center gap-2">
                        <FileText className="size-4 shrink-0 text-emerald-700" />
                        <span className="text-xs font-bold tracking-tight text-neutral-900">
                            SOP-JAGAIN-KARHUTLA-2026.pdf
                        </span>
                        <span className="hidden items-center rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 md:inline-flex">
                            Resmi & Terkendali
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-3">
                    <Link
                        href="/lapor"
                        className="hidden items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-xs font-bold text-neutral-700 transition-colors hover:bg-neutral-50 sm:inline-flex"
                    >
                        <span>Buat Laporan</span>
                        <ExternalLink className="size-3 text-neutral-500" />
                    </Link>

                    <button
                        type="button"
                        onClick={handlePrint}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0c4e33] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#073623]"
                    >
                        <Printer className="size-3.5" />
                        <span>Cetak / Simpan PDF</span>
                    </button>
                </div>
            </header>

            {/* Document Paper Sheet Container */}
            <main className="flex justify-center px-2 py-6 sm:px-6 sm:py-10">
                <article className="document-sheet w-full max-w-[850px] rounded-xs border border-neutral-300/90 bg-white p-6 text-[13px] leading-relaxed text-neutral-900 shadow-lg sm:p-12 lg:p-16">
                    {/* =========================================================================
                        KOP DOKUMEN RESMI (OFFICIAL DOCUMENT HEADER)
                        ========================================================================= */}
                    <div className="mb-8 border-2 border-neutral-900 p-4 sm:p-6">
                        <div className="flex flex-col items-center justify-between gap-4 border-b-2 border-neutral-900 pb-4 text-center sm:flex-row sm:text-left">
                            <div className="flex items-center gap-3">
                                <img
                                    src="/images/logo.png"
                                    alt="JAGAIN"
                                    className="h-10 w-auto object-contain"
                                />
                                <div>
                                    <div className="text-[11px] font-bold tracking-wider text-neutral-600 uppercase">
                                        Pemerintah Republik Indonesia • Satuan
                                        Tugas Wilayah Kalimantan
                                    </div>
                                    <div className="text-sm font-extrabold tracking-tight text-neutral-950 uppercase">
                                        Sistem Pengawasan Karhutla Terpadu
                                        (JAGAIN)
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-neutral-300 pt-2 text-center sm:border-t-0 sm:pt-0 sm:text-right">
                                <span className="inline-block border border-neutral-400 bg-neutral-100 px-2.5 py-1 font-mono text-[11px] font-bold text-neutral-900 uppercase">
                                    DOKUMEN RESMI TERKENDALI
                                </span>
                            </div>
                        </div>

                        <div className="pt-4 text-center">
                            <h1 className="text-base font-black tracking-wide text-neutral-950 uppercase sm:text-lg">
                                Standar Operasional Prosedur (SOP)
                            </h1>
                            <h2 className="mt-0.5 text-sm font-bold text-neutral-800 uppercase sm:text-base">
                                Penanggulangan & Mitigasi Tanggap Darurat
                                Kebakaran Hutan dan Lahan
                            </h2>
                        </div>

                        {/* Document Metadata Table */}
                        <div className="mt-5 grid grid-cols-2 divide-x divide-y divide-neutral-900 border border-neutral-900 bg-neutral-50/70 font-mono text-[11px] sm:grid-cols-4 sm:divide-y-0">
                            <div className="p-2">
                                <span className="block text-[10px] text-neutral-500">
                                    No. Dokumen:
                                </span>
                                <strong className="text-neutral-900">
                                    SOP/JGN-KLB/2026/01
                                </strong>
                            </div>
                            <div className="p-2">
                                <span className="block text-[10px] text-neutral-500">
                                    Tanggal Berlaku:
                                </span>
                                <strong className="text-neutral-900">
                                    01 Juli 2026
                                </strong>
                            </div>
                            <div className="p-2">
                                <span className="block text-[10px] text-neutral-500">
                                    No. Revisi:
                                </span>
                                <strong className="text-neutral-900">
                                    02 (Mutakhir)
                                </strong>
                            </div>
                            <div className="p-2">
                                <span className="block text-[10px] text-neutral-500">
                                    Klasifikasi:
                                </span>
                                <strong className="text-neutral-900">
                                    Terbuka / Publik
                                </strong>
                            </div>
                        </div>
                    </div>

                    {/* =========================================================================
                        PASAL 1: MAKSUD DAN TUJUAN
                        ========================================================================= */}
                    <section className="mb-7">
                        <h3 className="mb-2.5 border-b border-neutral-300 pb-1 text-sm font-bold text-neutral-950 uppercase">
                            Pasal 1 — Maksud dan Tujuan
                        </h3>
                        <p className="mb-2 text-justify text-neutral-800">
                            1.1. Standar Operasional Prosedur (SOP) ini
                            diterbitkan sebagai pedoman resmi tata laksana
                            kesiapsiagaan, mitigasi bahaya kabut asap, evakuasi
                            dini, serta mekanisme pelaporan masyarakat berbasis
                            sistem terintegrasi JAGAIN di seluruh bentang alam
                            Pulau Kalimantan.
                        </p>
                        <p className="text-justify text-neutral-800">
                            1.2. Tujuan utama prosedur ini adalah melindungi
                            keselamatan jiwa warga negara, meminimalkan paparan
                            gas beracun partikulat PM2.5, serta mempercepat
                            waktu tanggap satuan tugas penanggulangan (BPBD,
                            Manggala Agni, dan Dinas Pemadam Kebakaran) dalam
                            memadamkan titik api kebakaran hutan dan lahan.
                        </p>
                    </section>

                    {/* =========================================================================
                        PASAL 2: LANDASAN HUKUM
                        ========================================================================= */}
                    <section className="mb-7">
                        <h3 className="mb-2.5 border-b border-neutral-300 pb-1 text-sm font-bold text-neutral-950 uppercase">
                            Pasal 2 — Landasan Hukum dan Regulasi Acuan
                        </h3>
                        <ol className="list-inside list-decimal space-y-1 text-neutral-800">
                            <li>
                                Undang-Undang Republik Indonesia Nomor 32 Tahun
                                2009 tentang Perlindungan dan Pengelolaan
                                Lingkungan Hidup.
                            </li>
                            <li>
                                Undang-Undang Republik Indonesia Nomor 24 Tahun
                                2007 tentang Penanggulangan Bencana.
                            </li>
                            <li>
                                Instruksi Presiden Republik Indonesia Nomor 3
                                Tahun 2020 tentang Penanggulangan Kebakaran
                                Hutan dan Lahan.
                            </li>
                            <li>
                                Peraturan Menteri Lingkungan Hidup dan Kehutanan
                                Nomor P.32/MenLHK/Setjen/Kum.1/3/2016 tentang
                                Pengendalian Kebakaran Hutan dan Lahan.
                            </li>
                        </ol>
                    </section>

                    {/* =========================================================================
                        PASAL 3: TINGKAT ISPU DAN TINDAKAN WAJIB
                        ========================================================================= */}
                    <section className="mb-7">
                        <h3 className="mb-2.5 border-b border-neutral-300 pb-1 text-sm font-bold text-neutral-950 uppercase">
                            Pasal 3 — Parameter Indeks Standar Pencemar Udara
                            (ISPU) & Tindakan Wajib
                        </h3>
                        <p className="mb-3 text-neutral-800">
                            Tingkat bahaya pencemaran udara akibat kabut asap
                            karhutla mengacu pada Keputusan Menteri LHK dan
                            wajib dipatuhi dengan ketentuan sebagai berikut:
                        </p>

                        <div className="hidden border border-neutral-400 sm:block">
                            <table className="w-full border-collapse text-left text-xs">
                                <thead>
                                    <tr className="border-b border-neutral-400 bg-neutral-100 font-bold text-neutral-900">
                                        <th className="w-24 border-r border-neutral-400 p-2.5">
                                            Rentang Nilai
                                        </th>
                                        <th className="w-32 border-r border-neutral-400 p-2.5">
                                            Kategori Mutu
                                        </th>
                                        <th className="border-r border-neutral-400 p-2.5">
                                            Dampak Kesehatan
                                        </th>
                                        <th className="p-2.5">
                                            Tindakan Wajib Warga
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-300 text-neutral-800">
                                    {ispuLevels.map((lvl) => (
                                        <tr
                                            key={lvl.range}
                                            className="hover:bg-neutral-50/80"
                                        >
                                            <td className="border-r border-neutral-300 p-2.5 font-mono font-bold whitespace-nowrap">
                                                {lvl.range}
                                            </td>
                                            <td className="border-r border-neutral-300 p-2.5 font-bold">
                                                <span
                                                    className={`inline-block rounded border px-2 py-0.5 text-[11px] ${lvl.badgeBg}`}
                                                >
                                                    {lvl.category}
                                                </span>
                                            </td>
                                            <td className="border-r border-neutral-300 p-2.5 leading-snug break-words">
                                                {lvl.description}
                                            </td>
                                            <td className="p-2.5 leading-snug font-medium break-words text-neutral-900">
                                                {lvl.action}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="block space-y-2.5 sm:hidden">
                            {ispuLevels.map((lvl) => (
                                <div
                                    key={lvl.range}
                                    className="space-y-1.5 rounded-sm border border-neutral-300 bg-neutral-50/60 p-3 text-xs"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-mono font-bold text-neutral-900">
                                            ISPU {lvl.range}
                                        </span>
                                        <span
                                            className={`inline-block rounded border px-2 py-0.5 text-[11px] font-bold ${lvl.badgeBg}`}
                                        >
                                            {lvl.category}
                                        </span>
                                    </div>
                                    <p className="leading-snug text-neutral-700">
                                        {lvl.description}
                                    </p>
                                    <p className="leading-snug font-medium text-neutral-900">
                                        <span className="font-bold">
                                            Tindakan:{' '}
                                        </span>
                                        {lvl.action}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* =========================================================================
                        PASAL 4: PERINGATAN KRITIS LAHAN GAMBUT
                        ========================================================================= */}
                    <section className="mb-7">
                        <h3 className="mb-2.5 border-b border-neutral-300 pb-1 text-sm font-bold text-neutral-950 uppercase">
                            Pasal 4 — Protokol Khusus Keselamatan Kawasan Gambut
                        </h3>
                        <div className="space-y-2 rounded-r-sm border-l-4 border-amber-600 bg-amber-50/60 p-4 text-neutral-900">
                            <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-amber-900 uppercase">
                                <AlertTriangle className="size-4 shrink-0 text-amber-700" />
                                <span>
                                    Peringatan Bahaya Kebakaran Bawah Tanah
                                    (Kebakaran Bawah Permukaan Gambut)
                                </span>
                            </div>
                            <p className="text-justify text-neutral-800">
                                Lahan gambut memiliki karakteristik pembakaran
                                bawah permukaan tanpa nyala api terbuka (bara
                                bawah permukaan). Abu tipis di permukaan sering
                                kali menyamarkan rongga pembakaran sedalam 1–3
                                meter yang bertemperatur lebih dari 400°C.
                            </p>
                            <p className="font-semibold text-neutral-950">
                                Ketentuan Wajib: Warga dan relawan dilarang
                                keras menginjak atau mendekati area gambut
                                berasap. Pengambilan dokumentasi visual harus
                                dilakukan dari tepi jalan beraspal atau zona
                                tanah padat yang aman.
                            </p>
                        </div>
                    </section>

                    {/* =========================================================================
                        PASAL 5: PROSEDUR PERLINDUNGAN DIRI & EVAKUASI
                        ========================================================================= */}
                    <section className="mb-7">
                        <h3 className="mb-2.5 border-b border-neutral-300 pb-1 text-sm font-bold text-neutral-950 uppercase">
                            Pasal 5 — Prosedur Perlindungan Diri & Evakuasi
                            Mandiri
                        </h3>
                        <div className="space-y-3 text-neutral-800">
                            <div>
                                <strong className="block text-neutral-950">
                                    5.1. Protokol Melawan Arah Angin (Bergerak
                                    Melawan Arah Angin)
                                </strong>
                                <p className="text-justify">
                                    Saat terdeteksi titik api atau kepulan asap,
                                    segera tentukan arah hembusan angin.
                                    Posisikan diri dan jalur penyelamatan selalu
                                    berlawanan arah dengan arah asap bergerak
                                    (melawan arah angin). Jangan pernah
                                    berlindung di daerah lembah atau parit
                                    gambut tertutup yang menjadi perangkap gas
                                    karbon monoksida.
                                </p>
                            </div>
                            <div>
                                <strong className="block text-neutral-950">
                                    5.2. Standar Masker Pelindung Pernapasan
                                </strong>
                                <p className="text-justify">
                                    Wajib mengenakan respirator partikulat
                                    bersertifikat N95, KN95, atau FFP2 yang
                                    terpasang rapat menutup hidung dan mulut.
                                    Masker bedah tipis dan kain biasa terbukti
                                    tidak mampu menyaring partikel beracun PM2.5
                                    yang memicu penyakit pernapasan akut (ISPA).
                                </p>
                            </div>
                            <div>
                                <strong className="block text-neutral-950">
                                    5.3. Pembuatan Ruang Udara Bersih (Clean
                                    Room Isolation)
                                </strong>
                                <p className="text-justify">
                                    Bagi warga yang berada di zona terdampak
                                    kabut asap, pilih satu ruangan paling minim
                                    ventilasi di dalam rumah. Tutup rapat celah
                                    jendela dan pintu menggunakan kain atau
                                    handuk basah, serta fungsikan penjernih
                                    udara berefisiensi tinggi (HEPA Filter).
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* =========================================================================
                        PASAL 6: ALUR LAPORAN & KOORDINASI SATGAS
                        ========================================================================= */}
                    <section className="mb-7">
                        <h3 className="mb-2.5 border-b border-neutral-300 pb-1 text-sm font-bold text-neutral-950 uppercase">
                            Pasal 6 — Alur Penanganan Laporan &amp; Penugasan
                            Satuan Tugas JAGAIN
                        </h3>
                        <div className="rounded-sm border border-neutral-300 bg-neutral-50/50 p-4">
                            <ol className="list-inside list-decimal space-y-2 text-neutral-800">
                                <li>
                                    <strong className="text-neutral-950">
                                        Pengiriman Bukti oleh Warga:
                                    </strong>{' '}
                                    Warga mengakses menu Buat Laporan di portal
                                    JAGAIN, menyertakan koordinat GPS otomatis
                                    dan dokumentasi foto lokasi kejadian.
                                </li>
                                <li>
                                    <strong className="text-neutral-950">
                                        Pemeriksaan Satelit &amp; Verifikasi
                                        Tim:
                                    </strong>{' '}
                                    Admin JAGAIN melakukan pencocokan dengan
                                    data titik panas satelit (NASA FIRMS /
                                    LAPAN) dalam waktu maksimal 15 menit.
                                </li>
                                <li>
                                    <strong className="text-neutral-950">
                                        Penugasan ke OPD Terdekat:
                                    </strong>{' '}
                                    Sistem membantu memetakan dan menugaskan
                                    instansi terdekat (BPBD Kabupaten/Kota,
                                    Posko Manggala Agni, atau Damkar setempat).
                                </li>
                                <li>
                                    <strong className="text-neutral-950">
                                        Pemberangkatan Regu Lapangan &amp;
                                        Pemadaman:
                                    </strong>{' '}
                                    Regu patroli dan armada pemadam meluncur ke
                                    titik lokasi dengan riwayat perkembangan
                                    yang dapat dipantau langsung oleh pelapor.
                                </li>
                            </ol>
                        </div>
                    </section>

                    {/* =========================================================================
                        PASAL 7: DIREKTORI PUSDALOPS KALIMANTAN
                        ========================================================================= */}
                    <section className="mb-9">
                        <h3 className="mb-2.5 border-b border-neutral-300 pb-1 text-sm font-bold text-neutral-950 uppercase">
                            Pasal 7 — Direktori Kontak Posko Siaga Pusdalops
                            Se-Kalimantan
                        </h3>
                        <p className="mb-3 text-neutral-800">
                            Berikut adalah kontak resmi pusat kendali operasi
                            kebencanaan daerah untuk koordinasi tanggap darurat
                            dan perbantuan evakuasi medis darurat:
                        </p>

                        <div className="hidden border border-neutral-400 sm:block">
                            <table className="w-full border-collapse text-left text-xs">
                                <thead>
                                    <tr className="border-b border-neutral-400 bg-neutral-100 font-bold text-neutral-900">
                                        <th className="w-[22%] border-r border-neutral-400 p-2.5">
                                            Wilayah
                                        </th>
                                        <th className="w-[28%] border-r border-neutral-400 p-2.5">
                                            Instansi / Posko
                                        </th>
                                        <th className="w-[20%] border-r border-neutral-400 p-2.5">
                                            Hotline / Telepon
                                        </th>
                                        <th className="w-[30%] p-2.5">
                                            Alamat Operasional
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-300 font-medium text-neutral-800">
                                    {provincialContacts.map((c) => (
                                        <tr
                                            key={c.province}
                                            className="hover:bg-neutral-50/80"
                                        >
                                            <td className="border-r border-neutral-300 p-2.5 font-bold break-words text-neutral-900">
                                                {c.province}
                                            </td>
                                            <td className="border-r border-neutral-300 p-2.5 break-words">
                                                {c.posko}
                                            </td>
                                            <td className="border-r border-neutral-300 p-2.5 font-mono font-bold break-words text-emerald-800">
                                                {c.phone}
                                            </td>
                                            <td className="p-2.5 break-words text-neutral-600">
                                                {c.address}
                                            </td>
                                        </tr>
                                    ))}
                                    <tr className="bg-emerald-50/60 font-bold text-emerald-950">
                                        <td className="border-r border-neutral-300 p-2.5">
                                            Nasional
                                        </td>
                                        <td className="border-r border-neutral-300 p-2.5">
                                            Panggilan Darurat Terpadu Pemda
                                            (NTE)
                                        </td>
                                        <td className="border-r border-neutral-300 p-2.5 font-mono text-base font-black text-emerald-900">
                                            112
                                        </td>
                                        <td className="p-2.5 text-xs text-neutral-700">
                                            Layanan bebas pulsa 24 jam seluruh
                                            operator
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="block space-y-2.5 text-xs sm:hidden">
                            {provincialContacts.map((c) => (
                                <div
                                    key={c.province}
                                    className="space-y-1 rounded-sm border border-neutral-300 bg-neutral-50/60 p-3"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-bold text-neutral-900">
                                            {c.province}
                                        </span>
                                        <span className="font-mono font-bold text-emerald-800">
                                            {c.phone}
                                        </span>
                                    </div>
                                    <div className="font-medium text-neutral-800">
                                        {c.posko}
                                    </div>
                                    <div className="leading-snug text-neutral-600">
                                        {c.address}
                                    </div>
                                </div>
                            ))}
                            <div className="space-y-1 rounded-sm border border-emerald-400 bg-emerald-50/60 p-3 font-bold text-emerald-950">
                                <div className="flex items-center justify-between gap-2">
                                    <span>Nasional</span>
                                    <span className="font-mono text-base font-black text-emerald-900">
                                        112
                                    </span>
                                </div>
                                <div>Panggilan Darurat Terpadu Pemda (NTE)</div>
                                <div className="font-normal text-neutral-700">
                                    Layanan bebas pulsa 24 jam seluruh operator
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* =========================================================================
                        LEMBAR PENGESAHAN DAN TANDA TANGAN RESMI
                        ========================================================================= */}
                    <div className="mt-8 border-t-2 border-neutral-900 pt-6">
                        <div className="flex flex-col items-start justify-between gap-6 text-xs sm:flex-row">
                            <div>
                                <p className="font-bold text-neutral-900">
                                    Catatan Dokumen:
                                </p>
                                <p className="mt-0.5 max-w-sm text-[11px] leading-relaxed text-neutral-600">
                                    Dokumen SOP ini sah dan mengikat bagi
                                    seluruh personel operasional di lingkungan
                                    sistem JAGAIN Kalimantan. Evaluasi dan
                                    revisi berkala dilakukan setiap menjelang
                                    puncak musim kemarau.
                                </p>
                            </div>

                            <div className="w-full text-center sm:w-auto sm:text-right">
                                <p className="text-[11px] text-neutral-700">
                                    Ditetapkan di: Pontianak, Kalimantan Barat
                                </p>
                                <p className="text-[11px] text-neutral-700">
                                    Pada tanggal: 01 Juli 2026
                                </p>

                                <div className="mt-4 flex flex-col items-center sm:items-end">
                                    <div className="mb-2 inline-flex items-center gap-1.5 rounded-sm border border-emerald-700 bg-emerald-50 px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-emerald-900 uppercase">
                                        <CheckCircle2 className="size-3 text-emerald-700" />
                                        <span>
                                            TERVERIFIKASI &amp; DISETUJUI SECARA
                                            DIGITAL
                                        </span>
                                    </div>
                                    <p className="text-xs font-bold text-neutral-950">
                                        Satgas Operasi Karhutla Terpadu
                                    </p>
                                    <p className="text-[10px] text-neutral-500">
                                        Sistem Informasi Pemantauan JAGAIN
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </article>
            </main>
        </div>
    );
}
