import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSplitLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    useEffect(() => {
        // Enforce light mode on auth pages so that it is never dark
        const root = document.documentElement;
        const hadDark = root.classList.contains('dark');
        root.classList.remove('dark');
        root.style.colorScheme = 'light';

        return () => {
            if (hadDark) {
                root.classList.add('dark');
                root.style.colorScheme = 'dark';
            }
        };
    }, []);

    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-white text-gray-900 lg:grid lg:grid-cols-2">
            {/* LEFT COLUMN: Clean Full Visual Hero Image (Desktop) */}
            <div className="relative hidden h-full min-h-screen flex-col justify-between overflow-hidden bg-black p-6 text-white lg:flex lg:p-8 xl:p-10">
                {/* Background Image: Kalimantan Karhutla / Peatland */}
                <img
                    src="/images/karhutla-gambut.jpg"
                    alt="Hutan Gambut Kalimantan"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                />

                {/* Subtle Gradient Overlays for High Photo Clarity & Top/Bottom Legibility */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/45" />

                {/* Top Return Link */}
                <div className="relative z-20">
                    <Link
                        href={home()}
                        className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-sm backdrop-blur-md transition-all hover:border-[#10e57a]/60 hover:bg-black/70 hover:text-[#10e57a]"
                    >
                        <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
                        <span>Kembali ke Beranda</span>
                    </Link>
                </div>

                {/* Spacer to keep flex justify-between alignment */}
                <div className="pointer-events-none flex-1" />

                {/* Bottom Left Footer Info with Frosted Glass Pill */}
                <div className="relative z-20 flex items-center justify-between rounded-2xl border border-white/15 bg-black/40 px-4 py-2.5 text-xs text-white/90 backdrop-blur-md">
                    <span>© 2026 Jagain Kalimantan. Hak cipta dilindungi.</span>
                    <span className="font-mono text-[11px] text-[#10e57a]">
                        Integritas & Pemulihan Ekosistem
                    </span>
                </div>
            </div>

            {/* RIGHT COLUMN: Minimalist Clean Form Panel (Always Light & Bright) */}
            <div className="flex min-h-screen w-full flex-col justify-between bg-white p-6 text-gray-900 sm:p-8 lg:p-10 xl:p-14">
                {/* Mobile Top Back Link (Hidden on lg) */}
                <div className="mb-2 flex items-center justify-between pb-4 lg:hidden">
                    <Link
                        href={home()}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 transition-colors hover:text-emerald-700"
                    >
                        <ArrowLeft className="size-3.5" />
                        <span>Kembali ke Beranda</span>
                    </Link>
                </div>

                {/* Center Form Wrapper */}
                <div className="mx-auto my-auto w-full max-w-[420px] py-2 sm:max-w-[450px] sm:py-3 lg:max-w-[480px]">
                    {/* Fallback Title/Description if provided by layout and not inside children */}
                    {title && (
                        <div className="mb-6">
                            <h1 className="text-2xl font-extrabold tracking-tight text-gray-950 sm:text-3xl">
                                {title}
                            </h1>
                            {description && (
                                <p className="mt-2 text-sm text-gray-500">
                                    {description}
                                </p>
                            )}
                        </div>
                    )}

                    {children}
                </div>

                {/* Bottom Right Footer Info */}
                <div className="pt-6 text-center font-sans text-xs text-gray-400">
                    JAGAIN Kalimantan — Kolaborasi Warga & Aparatur Penegak
                    Hukum
                </div>
            </div>
        </div>
    );
}
