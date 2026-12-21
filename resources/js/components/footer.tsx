import { Link } from '@inertiajs/react';
import { ShieldAlert, PhoneCall, CheckCircle2 } from 'lucide-react';
import GrassBreezeBackdrop from '@/components/grass-breeze-backdrop';

export default function Footer() {
    return (
        <footer className="relative overflow-hidden border-t border-black/10 bg-[#10e57a] pt-16 pb-14 font-sans text-neutral-950">
            <GrassBreezeBackdrop />
            <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-10 border-b border-black/15 pb-12 md:grid-cols-12 lg:gap-12">
                    {/* Col 1: Identity & Scope (4 cols) */}
                    <div className="space-y-4 md:col-span-4">
                        <Link
                            href="/"
                            className="group inline-flex items-center gap-2.5 focus:outline-none"
                            aria-label="Beranda Jagain"
                        >
                            <img
                                src="/images/logo.png"
                                alt="jagain"
                                className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
                            />
                        </Link>

                        <p className="max-w-sm text-xs leading-relaxed font-medium text-neutral-900/85">
                            Platform independen transparansi karhutla
                            Kalimantan. Mengawal laporan warga, pantauan
                            satelit, dan audit lapangan secara terbuka.
                        </p>

                        <div className="inline-flex items-center rounded-full bg-black px-3 py-1.5 text-[10px] font-bold tracking-wider text-white shadow-xs">
                            <span>5 Provinsi Kalimantan</span>
                        </div>
                    </div>

                    {/* Col 2: Navigasi (2 cols) */}
                    <div className="space-y-4 md:col-span-2">
                        <h4 className="text-[11px] font-black tracking-[0.18em] text-black/70 uppercase">
                            Navigasi
                        </h4>
                        <ul className="space-y-2.5 text-xs">
                            <li>
                                <Link
                                    href="/"
                                    className="font-bold text-neutral-900/80 transition-colors hover:text-black"
                                >
                                    Beranda
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/#peta-sebaran"
                                    className="font-bold text-neutral-900/80 transition-colors hover:text-black"
                                >
                                    Peta Sebaran
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/lapor"
                                    className="font-bold text-neutral-900/80 transition-colors hover:text-black"
                                >
                                    Lapor Karhutla
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/#panduan-keselamatan"
                                    className="font-bold text-neutral-900/80 transition-colors hover:text-black"
                                >
                                    Panduan Keselamatan
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/#transparansi"
                                    className="font-bold text-neutral-900/80 transition-colors hover:text-black"
                                >
                                    Transparansi
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Col 3: Integritas Data (3 cols) */}
                    <div className="space-y-4 md:col-span-3">
                        <h4 className="text-[11px] font-black tracking-[0.18em] text-black/70 uppercase">
                            Integritas Data
                        </h4>
                        <div className="space-y-3.5 text-xs">
                            <div className="flex items-start gap-2.5">
                                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-black" />
                                <div>
                                    <strong className="block text-xs font-bold text-neutral-950">
                                        Pemantauan Titik Panas Satelit
                                    </strong>
                                    <p className="text-neutral-850 mt-0.5 text-[11px] leading-relaxed font-medium">
                                        Data titik panas NASA FIRMS &amp; BMKG
                                        sebagai petunjuk awal.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5">
                                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-black" />
                                <div>
                                    <strong className="block text-xs font-bold text-neutral-950">
                                        Verifikasi Lapangan
                                    </strong>
                                    <p className="text-neutral-850 mt-0.5 text-[11px] leading-relaxed font-medium">
                                        Pemeriksaan foto dan lokasi sebelum
                                        penugasan regu lapangan.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Col 4: Tanggap Darurat (3 cols) */}
                    <div className="space-y-4 md:col-span-3">
                        <h4 className="text-[11px] font-black tracking-[0.18em] text-black/70 uppercase">
                            Tanggap Darurat
                        </h4>

                        <div className="space-y-3 rounded-2xl bg-black p-4 text-white shadow-md sm:p-5">
                            <div className="flex items-center gap-2 text-xs font-bold text-[#10e57a]">
                                <ShieldAlert className="size-4 shrink-0" />
                                <span>Krisis Api Mengancam?</span>
                            </div>
                            <p className="text-[11px] leading-relaxed font-normal text-neutral-300">
                                Evakuasi mandiri dari arah asap dan segera
                                hubungi posko darurat:
                            </p>
                            <a
                                href="tel:112"
                                className="group flex w-full items-center justify-between rounded-xl bg-[#10e57a] px-3.5 py-2.5 text-xs font-black text-black shadow-xs transition-all hover:bg-emerald-400 active:scale-95"
                            >
                                <span className="flex items-center gap-2">
                                    <PhoneCall className="size-3.5 text-black" />
                                    <span>Hotline Bebas Pulsa</span>
                                </span>
                                <span className="rounded-md bg-black px-2.5 py-0.5 text-xs font-black text-white shadow-xs">
                                    112
                                </span>
                            </a>
                            <div className="text-center text-[10px] font-medium text-neutral-400">
                                Siaga 24 Jam BPBD, Damkar & Basarnas
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar: Copyright & Quick Links */}
                <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-neutral-900/80 sm:flex-row">
                    <p className="text-[11px] font-medium text-neutral-900/80">
                        © {new Date().getFullYear()} JAGAIN. Platform
                        Transparansi Karhutla Kalimantan.
                    </p>

                    <div className="flex items-center gap-5 text-[11px]">
                        <Link
                            href="/panduan-keselamatan"
                            className="font-bold text-neutral-900/80 transition-colors hover:text-black"
                        >
                            Panduan Krisis
                        </Link>
                        <Link
                            href="/tentang-kami"
                            className="font-bold text-neutral-900/80 transition-colors hover:text-black"
                        >
                            Cara Kerja &amp; Keterbukaan Data
                        </Link>
                        <div className="inline-flex items-center rounded-full bg-black/10 px-2.5 py-0.5 text-[10px] font-bold text-neutral-950">
                            <span>Publik Terbuka</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
