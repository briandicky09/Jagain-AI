import { Link } from '@inertiajs/react';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';
import { ArrowLeft } from 'lucide-react';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center bg-[#f0eee6] p-4 text-[#141413] sm:p-6 lg:p-8">
            {/* Top Quick Return Link */}
            <div className="mb-4 flex w-full max-w-md items-center justify-between">
                <Link
                    href={home()}
                    className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#141413] transition-colors hover:text-[#d97757]"
                >
                    <ArrowLeft className="size-3.5" />
                    <span>Kembali ke Beranda JAGAIN</span>
                </Link>
                <span className="hidden font-mono text-[11px] text-[#87867f] sm:inline">
                    Platform Transparansi Karhutla
                </span>
            </div>

            <div className="w-full max-w-md">
                <div className="rounded-2xl border border-[#cccbc8] bg-[#faf9f5] p-6 shadow-xs sm:p-8">
                    <div className="mb-6 flex flex-col items-center gap-3 text-center">
                        <Link
                            href={home()}
                            className="group inline-flex flex-col items-center gap-2"
                            aria-label="Beranda Jagain"
                        >
                            <img
                                src="/images/logo.png"
                                alt="jagain"
                                className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
                            />
                            <span className="rounded border border-[#cccbc8] bg-[#e3dacc]/70 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#141413] uppercase">
                                Sistem Masuk
                            </span>
                        </Link>

                        <div className="space-y-1">
                            <h1 className="font-serif text-2xl font-normal text-[#141413]">
                                {title}
                            </h1>
                            {description && (
                                <p className="mx-auto max-w-xs font-sans text-xs leading-relaxed text-[#87867f]">
                                    {description}
                                </p>
                            )}
                        </div>
                    </div>

                    {children}
                </div>

                <div className="mt-6 text-center font-serif text-xs leading-relaxed text-[#87867f]">
                    Sistem pemantauan & pengawalan tindak lanjut karhutla
                    Kalimantan terintegrasi.
                </div>
            </div>
        </div>
    );
}
