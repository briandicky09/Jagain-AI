import React, { useEffect } from 'react';
import { Head } from '@inertiajs/react';
import {
    ArrowLeft,
    Printer,
    ShieldCheck,
    FileText,
    CheckCircle2,
    Lock,
    EyeOff,
    Satellite,
    AlertCircle,
    Building2,
    Activity,
    Scale,
} from 'lucide-react';

export default function AboutPage() {
    useEffect(() => {
        document.documentElement.classList.remove('dark');
        document.documentElement.style.colorScheme = 'light';
    }, []);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen bg-[#eaeeeb] font-sans text-neutral-900 antialiased selection:bg-[#10e57a] selection:text-black">
            <Head title="Dokumen Transparansi & Sumber Data — JAGAIN" />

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
                        <ShieldCheck className="size-4 shrink-0 text-emerald-700" />
                        <span className="text-xs font-bold tracking-tight text-neutral-900">
                            DOKUMEN KETERBUKAAN INFORMASI PUBLIK &amp; SUMBER
                            DATA
                        </span>
                        <span className="hidden items-center rounded border border-neutral-200 bg-neutral-100 px-2 py-0.5 font-mono text-[10px] font-bold text-neutral-700 md:inline-flex">
                            DOC/JGN-KIP/2026/XI
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={handlePrint}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0c4e33] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#083824]"
                        title="Cetak atau simpan sebagai PDF"
                    >
                        <Printer className="size-3.5" />
                        <span>Cetak / Unduh PDF</span>
                    </button>
                </div>
            </header>

            {/* Document Sheet (Paper container) */}
            <main className="px-3 py-6 sm:px-6 sm:py-10">
                <article className="document-sheet mx-auto max-w-4xl rounded-sm border border-neutral-300 bg-white p-6 text-neutral-900 shadow-sm sm:p-12">
                    {/* Institutional Header & Document Letterhead */}
                    <header className="mb-6 border-b-2 border-neutral-900 pb-5 text-center">
                        <div className="mb-2 flex items-center justify-center gap-3">
                            <div className="flex size-11 items-center justify-center rounded-lg bg-[#0c4e33] text-xl font-black tracking-tighter text-white">
                                J
                            </div>
                            <div className="text-left">
                                <h2 className="text-xs font-bold tracking-widest text-neutral-600 uppercase">
                                    KONSORSIUM KAWAL KARHUTLA TERPADU KALIMANTAN
                                </h2>
                                <h1 className="text-lg leading-tight font-black tracking-wide text-neutral-950 uppercase sm:text-xl">
                                    JAGAIN (JAGA HUTAN, KAWAL PENANGANAN)
                                </h1>
                            </div>
                        </div>
                        <p className="font-mono text-[11px] tracking-wider text-neutral-500 uppercase">
                            Pusat Pemantauan Wilayah, Catatan Riwayat Permanen
                            &amp; Keterbukaan Informasi Publik
                        </p>

                        {/* Document Classification & Metadata Grid */}
                        <div className="mt-5 grid grid-cols-2 divide-x divide-y divide-neutral-900 border border-neutral-900 bg-neutral-50/70 text-left font-mono text-[11px] sm:grid-cols-4 sm:divide-y-0">
                            <div className="p-2.5">
                                <span className="block text-[10px] font-semibold text-neutral-500 uppercase">
                                    Nomor Berkas:
                                </span>
                                <strong className="font-bold text-neutral-900">
                                    DOC/JGN-KIP/2026/XI-01
                                </strong>
                            </div>
                            <div className="p-2.5">
                                <span className="block text-[10px] font-semibold text-neutral-500 uppercase">
                                    Klasifikasi Dokumen:
                                </span>
                                <strong className="font-bold text-emerald-800">
                                    TERBUKA (PUBLIK)
                                </strong>
                            </div>
                            <div className="p-2.5">
                                <span className="block text-[10px] font-semibold text-neutral-500 uppercase">
                                    Cakupan Wilayah:
                                </span>
                                <strong className="font-bold text-neutral-900">
                                    5 Provinsi Kalimantan
                                </strong>
                            </div>
                            <div className="p-2.5">
                                <span className="block text-[10px] font-semibold text-neutral-500 uppercase">
                                    Pembaruan Terakhir:
                                </span>
                                <strong className="font-bold text-neutral-900">
                                    04 Nov 2026, 14.00 WIB
                                </strong>
                            </div>
                        </div>
                    </header>

                    {/* Document Title Banner */}
                    <div className="mb-8 border-b border-neutral-200 pb-3">
                        <h2 className="text-lg font-bold tracking-tight text-neutral-950 uppercase sm:text-xl">
                            DOKUMEN TRANSPARANSI PLATFORM, SUMBER DATA &amp;
                            AKUNTABILITAS PUBLIK
                        </h2>
                        <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                            Dokumen resmi keterbukaan publik mengenai
                            pengelolaan data, sumber pantauan satelit,
                            perlindungan identitas pelapor, serta standar waktu
                            penanganan oleh instansi terkait (OPD/BPBD) di
                            Kalimantan.
                        </p>
                    </div>

                    {/* Section 1: Landasan Hukum & Hak Atas Informasi Publik */}
                    <section className="mb-8">
                        <h3 className="mb-3 flex items-center gap-2 border-b border-neutral-300 pb-1 text-sm font-bold text-neutral-950 uppercase">
                            <Scale className="size-4 text-emerald-800" />
                            <span>
                                1. Landasan Hukum & Hak Atas Informasi Publik
                            </span>
                        </h3>
                        <p className="mb-3 text-justify text-xs leading-relaxed text-neutral-800">
                            Platform JAGAIN beroperasi berlandaskan komitmen
                            keterbukaan tata kelola pemerintahan dan partisipasi
                            warga negara, merujuk pada ketentuan
                            perundang-undangan berikut:
                        </p>
                        <div className="hidden overflow-hidden rounded-sm border border-neutral-300 text-xs sm:block">
                            <table className="w-full text-left">
                                <thead className="border-b border-neutral-300 bg-neutral-100 font-bold text-neutral-900">
                                    <tr>
                                        <th className="w-1/3 border-r border-neutral-300 p-2.5">
                                            Dasar Hukum
                                        </th>
                                        <th className="p-2.5">
                                            Amanat & Implementasi Sistem
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-200 text-neutral-800">
                                    <tr>
                                        <td className="border-r border-neutral-300 p-2.5 font-mono text-[11px] font-semibold break-words">
                                            UU No. 14 Tahun 2008 (KIP)
                                        </td>
                                        <td className="p-2.5 leading-snug break-words">
                                            Menjamin hak masyarakat untuk
                                            mengakses informasi publik mengenai
                                            potensi bahaya kebakaran lingkungan
                                            hidup secara berkala, serta-merta,
                                            dan tanpa diskriminasi.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="border-r border-neutral-300 p-2.5 font-mono text-[11px] font-semibold break-words">
                                            UU No. 32 Tahun 2009 (PPLH)
                                        </td>
                                        <td className="p-2.5 leading-snug break-words">
                                            Setiap orang berhak atas lingkungan
                                            hidup yang baik dan sehat serta
                                            berhak mendapatkan pendidikan
                                            lingkungan, akses informasi, dan
                                            akses partisipasi.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="border-r border-neutral-300 p-2.5 font-mono text-[11px] font-semibold break-words">
                                            UU No. 27 Tahun 2022 (PDP)
                                        </td>
                                        <td className="p-2.5 leading-snug break-words">
                                            Kewajiban pelindungan data pribadi
                                            warga negara. Nomor telepon, email,
                                            dan nama asli pelapor wajib
                                            disamarkan pada tampilan publik.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="border-r border-neutral-300 p-2.5 font-mono text-[11px] font-semibold break-words">
                                            UU No. 1 Tahun 2024 (ITE)
                                        </td>
                                        <td className="p-2.5 leading-snug break-words">
                                            Keutuhan catatan elektronik melalui
                                            riwayat pencatatan permanen yang
                                            dapat dipertanggungjawabkan.
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div className="block space-y-2.5 text-xs sm:hidden">
                            <div className="space-y-1 rounded-sm border border-neutral-300 bg-neutral-50/60 p-3">
                                <div className="font-mono text-[11px] font-bold text-neutral-900">
                                    UU No. 14 Tahun 2008 (KIP)
                                </div>
                                <p className="leading-snug text-neutral-700">
                                    Menjamin hak masyarakat untuk mengakses
                                    informasi publik mengenai potensi bahaya
                                    kebakaran lingkungan hidup secara berkala,
                                    serta-merta, dan tanpa diskriminasi.
                                </p>
                            </div>
                            <div className="space-y-1 rounded-sm border border-neutral-300 bg-neutral-50/60 p-3">
                                <div className="font-mono text-[11px] font-bold text-neutral-900">
                                    UU No. 32 Tahun 2009 (PPLH)
                                </div>
                                <p className="leading-snug text-neutral-700">
                                    Setiap orang berhak atas lingkungan hidup
                                    yang baik dan sehat serta berhak mendapatkan
                                    pendidikan lingkungan, akses informasi, dan
                                    akses partisipasi.
                                </p>
                            </div>
                            <div className="space-y-1 rounded-sm border border-neutral-300 bg-neutral-50/60 p-3">
                                <div className="font-mono text-[11px] font-bold text-neutral-900">
                                    UU No. 27 Tahun 2022 (PDP)
                                </div>
                                <p className="leading-snug text-neutral-700">
                                    Kewajiban pelindungan data pribadi warga
                                    negara. Nomor telepon, email, dan nama asli
                                    pelapor wajib disamarkan pada tampilan
                                    publik.
                                </p>
                            </div>
                            <div className="space-y-1 rounded-sm border border-neutral-300 bg-neutral-50/60 p-3">
                                <div className="font-mono text-[11px] font-bold text-neutral-900">
                                    UU No. 1 Tahun 2024 (ITE)
                                </div>
                                <p className="leading-snug text-neutral-700">
                                    Keutuhan catatan elektronik melalui riwayat
                                    pencatatan permanen yang dapat
                                    dipertanggungjawabkan.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 2: Prinsip Utama & Alur Pengolahan Data */}
                    <section className="mb-8">
                        <h3 className="mb-3 flex items-center gap-2 border-b border-neutral-300 pb-1 text-sm font-bold text-neutral-950 uppercase">
                            <Activity className="size-4 text-emerald-800" />
                            <span>
                                2. Prinsip Utama Pengolahan Data Laporan Warga
                            </span>
                        </h3>
                        <p className="mb-3 text-justify text-xs leading-relaxed text-neutral-800">
                            Setiap laporan masyarakat yang masuk ke dalam sistem
                            JAGAIN diproses melalui 4 prinsip keterbukaan:
                        </p>
                        <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                            <div className="rounded-sm border border-neutral-300 bg-neutral-50/60 p-3">
                                <div className="mb-1 flex items-center gap-1.5 font-bold text-neutral-950">
                                    <CheckCircle2 className="size-3.5 text-emerald-700" />
                                    <span>Kode Pelacakan Unik</span>
                                </div>
                                <p className="text-[11px] leading-snug text-neutral-600">
                                    Setiap laporan diterbitkan nomor pelacakan
                                    resmi dengan format{' '}
                                    <code className="rounded bg-neutral-200 px-1 py-0.5 font-mono">
                                        JGN-YYYYMM-XXXXX
                                    </code>{' '}
                                    untuk memantau perkembangannya kapan saja.
                                </p>
                            </div>

                            <div className="rounded-sm border border-neutral-300 bg-neutral-50/60 p-3">
                                <div className="mb-1 flex items-center gap-1.5 font-bold text-neutral-950">
                                    <Lock className="size-3.5 text-emerald-700" />
                                    <span>Catatan Riwayat Permanen</span>
                                </div>
                                <p className="text-[11px] leading-snug text-neutral-600">
                                    Seluruh perubahan status, penugasan OPD, dan
                                    catatan pemeriksaan disimpan permanen dan
                                    tidak dapat dihapus atau diubah.
                                </p>
                            </div>

                            <div className="rounded-sm border border-neutral-300 bg-neutral-50/60 p-3">
                                <div className="mb-1 flex items-center gap-1.5 font-bold text-neutral-950">
                                    <EyeOff className="size-3.5 text-emerald-700" />
                                    <span>Perlindungan Data Pribadi Warga</span>
                                </div>
                                <p className="text-[11px] leading-snug text-neutral-600">
                                    Identitas pribadi pelapor (nama asli, nomor
                                    telepon, alamat) disamarkan otomatis dari
                                    publik demi menjaga keselamatan pelapor.
                                </p>
                            </div>

                            <div className="rounded-sm border border-neutral-300 bg-neutral-50/60 p-3">
                                <div className="mb-1 flex items-center gap-1.5 font-bold text-neutral-950">
                                    <Building2 className="size-3.5 text-emerald-700" />
                                    <span>
                                        Penugasan Terbuka ke Instansi Berwenang
                                    </span>
                                </div>
                                <p className="text-[11px] leading-snug text-neutral-600">
                                    Laporan terverifikasi diteruskan secara
                                    terbuka ke BPBD, Manggala Agni KLHK, Dinas
                                    Damkar, atau TNI/Polri setempat dengan
                                    status tercatat jelas.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 3: Data Provenance & Sumber Observasi Satelit */}
                    <section className="mb-8">
                        <h3 className="mb-3 flex items-center gap-2 border-b border-neutral-300 pb-1 text-sm font-bold text-neutral-950 uppercase">
                            <Satellite className="size-4 text-emerald-800" />
                            <span>
                                3. Sumber Data Pantauan Satelit Terbuka (NASA
                                FIRMS)
                            </span>
                        </h3>
                        <p className="mb-3 text-justify text-xs leading-relaxed text-neutral-800">
                            Selain laporan warga langsung, peta publik JAGAIN
                            menggabungkan data titik panas dari satelit NASA
                            FIRMS (Fire Information for Resource Management
                            System) dengan rincian berikut:
                        </p>
                        <div className="hidden overflow-hidden rounded-sm border border-neutral-300 text-xs sm:block">
                            <table className="w-full text-left">
                                <thead className="border-b border-neutral-300 bg-neutral-100 font-bold text-neutral-900">
                                    <tr>
                                        <th className="w-[24%] border-r border-neutral-300 p-2.5">
                                            Jenis Sensor
                                        </th>
                                        <th className="w-[34%] border-r border-neutral-300 p-2.5">
                                            Keterangan Satelit
                                        </th>
                                        <th className="w-[42%] p-2.5">
                                            Kegunaan
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-200 text-neutral-800">
                                    <tr>
                                        <td className="border-r border-neutral-300 p-2.5 font-mono text-[11px] font-semibold break-words">
                                            Sensor VIIRS
                                        </td>
                                        <td className="border-r border-neutral-300 p-2.5 font-mono text-[11px] break-words">
                                            Suomi-NPP &amp; NOAA-20 (Resolusi
                                            375m)
                                        </td>
                                        <td className="p-2.5 text-[11px] leading-snug break-words">
                                            Deteksi titik panas resolusi tinggi,
                                            mampu mendeteksi kebakaran lahan
                                            skala kecil.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="border-r border-neutral-300 p-2.5 font-mono text-[11px] font-semibold break-words">
                                            Sensor MODIS
                                        </td>
                                        <td className="border-r border-neutral-300 p-2.5 font-mono text-[11px] break-words">
                                            Terra &amp; Aqua (Resolusi 1km)
                                        </td>
                                        <td className="p-2.5 text-[11px] leading-snug break-words">
                                            Data historis dan perbandingan
                                            energi panas api (FRP MW).
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="border-r border-neutral-300 p-2.5 font-mono text-[11px] font-semibold break-words">
                                            Waktu Pembaruan Data
                                        </td>
                                        <td className="border-r border-neutral-300 p-2.5 font-mono text-[11px] break-words">
                                            ± 1,5 s/d 3 Jam Setelah Satelit
                                            Melintas
                                        </td>
                                        <td className="p-2.5 text-[11px] leading-snug break-words">
                                            Diperlukan waktu pengiriman data
                                            dari stasiun bumi sebelum tampil di
                                            sistem.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="border-r border-neutral-300 p-2.5 font-mono text-[11px] font-semibold break-words">
                                            Tingkat Keyakinan Satelit
                                        </td>
                                        <td className="border-r border-neutral-300 p-2.5 font-mono text-[11px] break-words">
                                            Tinggi (&ge; 80%), Sedang (50-79%),
                                            Rendah (&lt; 50%)
                                        </td>
                                        <td className="p-2.5 text-[11px] leading-snug break-words">
                                            Menunjukkan keyakinan satelit bahwa
                                            titik panas benar-benar api, bukan
                                            pantulan matahari atau atap seng.
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div className="block space-y-2.5 text-xs sm:hidden">
                            <div className="space-y-1 rounded-sm border border-neutral-300 bg-neutral-50/60 p-3">
                                <div className="font-mono font-bold text-neutral-900">
                                    Sensor VIIRS
                                </div>
                                <div className="font-mono text-[11px] text-emerald-800">
                                    Suomi-NPP &amp; NOAA-20 (Resolusi 375m)
                                </div>
                                <p className="text-[11px] leading-snug text-neutral-700">
                                    Deteksi titik panas resolusi tinggi, mampu
                                    mendeteksi kebakaran lahan skala kecil.
                                </p>
                            </div>
                            <div className="space-y-1 rounded-sm border border-neutral-300 bg-neutral-50/60 p-3">
                                <div className="font-mono font-bold text-neutral-900">
                                    Sensor MODIS
                                </div>
                                <div className="font-mono text-[11px] text-emerald-800">
                                    Terra &amp; Aqua (Resolusi 1km)
                                </div>
                                <p className="text-[11px] leading-snug text-neutral-700">
                                    Data historis dan perbandingan energi panas
                                    api (FRP MW).
                                </p>
                            </div>
                            <div className="space-y-1 rounded-sm border border-neutral-300 bg-neutral-50/60 p-3">
                                <div className="font-mono font-bold text-neutral-900">
                                    Waktu Pembaruan Data
                                </div>
                                <div className="font-mono text-[11px] text-emerald-800">
                                    ± 1,5 s/d 3 Jam Setelah Satelit Melintas
                                </div>
                                <p className="text-[11px] leading-snug text-neutral-700">
                                    Diperlukan waktu pengiriman data dari
                                    stasiun bumi sebelum tampil di sistem.
                                </p>
                            </div>
                            <div className="space-y-1 rounded-sm border border-neutral-300 bg-neutral-50/60 p-3">
                                <div className="font-mono font-bold text-neutral-900">
                                    Tingkat Keyakinan Satelit
                                </div>
                                <div className="font-mono text-[11px] text-emerald-800">
                                    Tinggi (&ge; 80%), Sedang (50-79%), Rendah
                                    (&lt; 50%)
                                </div>
                                <p className="text-[11px] leading-snug text-neutral-700">
                                    Menunjukkan keyakinan satelit bahwa titik
                                    panas benar-benar api, bukan pantulan
                                    matahari atau atap seng.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 4: Standar Layanan (SLA) & Tahapan Penanganan */}
                    <section className="mb-8">
                        <h3 className="mb-3 flex items-center gap-2 border-b border-neutral-300 pb-1 text-sm font-bold text-neutral-950 uppercase">
                            <FileText className="size-4 text-emerald-800" />
                            <span>
                                4. Standar Waktu Pemeriksaan &amp; Penugasan
                            </span>
                        </h3>
                        <p className="mb-3 text-justify text-xs leading-relaxed text-neutral-800">
                            Setiap laporan masyarakat melalui 4 tahapan status
                            resmi yang dipantau waktu penanganannya:
                        </p>
                        <div className="space-y-2 text-xs">
                            <div className="flex items-start gap-3 rounded-sm border border-neutral-300 bg-neutral-50/40 p-3">
                                <span className="mt-0.5 shrink-0 rounded bg-neutral-200 px-2 py-0.5 font-mono text-[10px] font-bold text-neutral-800">
                                    TAHAP 1
                                </span>
                                <div>
                                    <strong className="text-neutral-950">
                                        Laporan Baru Masuk &bull; Target
                                        Pemeriksaan Awal: &lt; 15 Menit
                                    </strong>
                                    <p className="mt-0.5 text-[11px] leading-snug text-neutral-600">
                                        Pemeriksaan awal lokasi pada wilayah 5
                                        provinsi Kalimantan, foto bukti, dan
                                        pencocokan dengan laporan lain di
                                        sekitar lokasi yang sama.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 rounded-sm border border-blue-200 border-neutral-300 bg-blue-50/40 p-3">
                                <span className="mt-0.5 shrink-0 rounded bg-blue-100 px-2 py-0.5 font-mono text-[10px] font-bold text-blue-900">
                                    TAHAP 2
                                </span>
                                <div>
                                    <strong className="text-blue-950">
                                        Sedang Ditinjau &amp; Terverifikasi
                                        &bull; Target: &lt; 30 Menit
                                    </strong>
                                    <p className="mt-0.5 text-[11px] leading-snug text-blue-900/80">
                                        Admin memeriksa kecocokan laporan dengan
                                        pantauan satelit dan menetapkan
                                        prioritas penanganan (Ringan, Sedang,
                                        atau Berat).
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 rounded-sm border border-amber-200 border-neutral-300 bg-amber-50/40 p-3">
                                <span className="mt-0.5 shrink-0 rounded bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                                    TAHAP 3
                                </span>
                                <div>
                                    <strong className="text-amber-950">
                                        Penugasan ke Instansi Terkait (OPD)
                                        &bull; Target: &lt; 60 Menit
                                    </strong>
                                    <p className="mt-0.5 text-[11px] leading-snug text-amber-900/80">
                                        Penugasan diteruskan ke posko BPBD
                                        kabupaten/kota, regu Manggala Agni, atau
                                        pos Damkar terdekat untuk pengerahan
                                        petugas ke lapangan.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 rounded-sm border border-emerald-200 border-neutral-300 bg-emerald-50/40 p-3">
                                <span className="mt-0.5 shrink-0 rounded bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-900">
                                    TAHAP 4
                                </span>
                                <div>
                                    <strong className="text-emerald-950">
                                        Selesai Terverifikasi &bull; Laporan
                                        Penutupan Resmi
                                    </strong>
                                    <p className="mt-0.5 text-[11px] leading-snug text-emerald-900/80">
                                        Tim lapangan mengunggah bukti pemadaman
                                        dan pendinginan bara gambut (pendinginan
                                        sisa api). Laporan ditutup dengan
                                        riwayat lengkap yang dapat diperiksa
                                        publik.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 5: Batasan Sistem & Disclaimer Resmi */}
                    <section className="mb-8">
                        <h3 className="mb-3 flex items-center gap-2 border-b border-neutral-300 pb-1 text-sm font-bold text-neutral-950 uppercase">
                            <AlertCircle className="size-4 text-amber-700" />
                            <span>
                                5. Batasan Sistem &amp; Peringatan Darurat
                            </span>
                        </h3>
                        <div className="space-y-2 rounded-sm border border-amber-300 bg-amber-50/60 p-4 text-xs leading-relaxed text-amber-950">
                            <p className="font-bold">
                                PERHATIAN: JAGAIN adalah sistem pemantauan dan
                                pengawalan koordinasi, bukan pengganti layanan
                                darurat penyelamatan jiwa.
                            </p>
                            <p className="text-[11px] text-amber-900">
                                1. Jika kebakaran mengancam pemukiman, fasilitas
                                umum, atau keselamatan jiwa secara langsung,
                                warga <strong>WAJIB SEGERA MENGHUBUNGI</strong>{' '}
                                nomor darurat darat:{' '}
                                <strong>Pemadam Kebakaran (113)</strong>,{' '}
                                <strong>Kedaruratan Bencana (112)</strong>, atau{' '}
                                <strong>Polsek/Koramil setempat</strong>.
                            </p>
                            <p className="text-[11px] text-amber-900">
                                2. Pantauan satelit dapat terhalang oleh awan
                                tebal atau tutupan hutan lebat. Tidak adanya
                                titik panas pada peta satelit tidak menjamin
                                suatu wilayah bebas dari kebakaran di permukaan
                                gambut.
                            </p>
                        </div>
                    </section>

                    {/* Section 6: Pengesahan & Audit Metadata */}
                    <section className="border-t-2 border-neutral-900 pt-6">
                        <div className="grid grid-cols-1 gap-8 text-xs sm:grid-cols-2">
                            <div>
                                <p className="font-bold text-neutral-900">
                                    Catatan Keaslian Dokumen:
                                </p>
                                <p className="mt-1 text-[11px] leading-relaxed text-neutral-600">
                                    Dokumen ini diterbitkan secara elektronik
                                    dengan pencatatan riwayat permanen pada
                                    sistem JAGAIN. Setiap pihak berhak
                                    menyebarluaskan dokumen ini untuk
                                    kepentingan perlindungan lingkungan hidup
                                    dan transparansi publik.
                                </p>
                            </div>

                            <div className="border-t border-neutral-200 pt-4 text-right sm:border-t-0 sm:pt-0 sm:text-right">
                                <div className="mb-2 inline-flex items-center gap-1.5 rounded-sm border border-emerald-700 bg-emerald-50 px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-emerald-900 uppercase">
                                    <span>TERVALIDASI SECARA ELEKTRONIK</span>
                                </div>
                                <p className="text-xs font-bold text-neutral-950">
                                    Tata Kelola Data & Keterbukaan Publik
                                </p>
                                <p className="text-[11px] text-neutral-600">
                                    Konsorsium Pengendalian Karhutla Terpadu
                                    Kalimantan
                                </p>
                                <p className="mt-1 font-mono text-[10px] text-neutral-400">
                                    ID Otorisasi: JGN-AUTH-2026-PUBKIP
                                </p>
                            </div>
                        </div>
                    </section>
                </article>
            </main>
        </div>
    );
}
