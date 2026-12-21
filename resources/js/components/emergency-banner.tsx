export default function EmergencyBanner() {
    return (
        <aside
            aria-label="Pemberitahuan Darurat"
            className="border-b border-white/10 bg-[#0a0a0a] px-4 py-2 font-sans text-xs text-neutral-300"
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <span className="size-2 animate-pulse rounded-full bg-[#10e57a]" />
                    <span>
                        <strong className="font-semibold text-white">
                            Platform Transparansi:
                        </strong>{' '}
                        JAGAIN mencatat dan mengawal laporan publik karhutla
                        Kalimantan, bukan unit dispatch darurat resmi.
                    </span>
                </div>
                <div className="hidden shrink-0 items-center gap-2 text-right text-[11px] font-medium text-neutral-400 sm:flex">
                    <span>Darurat Api Mengancam?</span>
                    <a
                        href="tel:112"
                        className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-bold text-white transition-all hover:bg-[#10e57a] hover:text-black"
                    >
                        Hubungi 112
                    </a>
                </div>
            </div>
        </aside>
    );
}
