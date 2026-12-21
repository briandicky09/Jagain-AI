import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Satellite, Flame } from 'lucide-react';
import KarhutlaMap, {
    MapReport,
    MapObservation,
} from '@/components/karhutla-map';

interface AdminMapProps {
    reports: MapReport[];
    observations: MapObservation[];
}

export default function AdminMapPage({ reports, observations }: AdminMapProps) {
    const [showSatelliteHotspots, setShowSatelliteHotspots] = useState(true);
    const displayedObservations = showSatelliteHotspots ? observations : [];

    return (
        <>
            <Head title="Peta Sebaran Karhutla - Pusat Kendali JAGAIN" />

            <div className="relative flex h-[calc(100vh-4rem)] w-full flex-1 flex-col overflow-hidden bg-neutral-100">
                {/* Floating Quick Controls Overlay */}
                <div className="pointer-events-auto absolute top-3 right-3 z-[500] flex items-center gap-2 sm:top-4 sm:right-4">
                    {/* Hotspot Count Pill */}
                    <div className="hidden items-center gap-2 rounded-full border border-neutral-200/80 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-neutral-800 shadow-md backdrop-blur-md sm:inline-flex dark:border-neutral-700 dark:bg-neutral-900/95 dark:text-neutral-200">
                        <Flame className="size-3.5 text-emerald-600" />
                        <span>{reports.length} Laporan Warga</span>
                    </div>

                    {/* Satellite Layer Switch Pill */}
                    {observations.length > 0 && (
                        <button
                            type="button"
                            onClick={() => setShowSatelliteHotspots((v) => !v)}
                            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold shadow-md backdrop-blur-md transition-all ${
                                showSatelliteHotspots
                                    ? 'border-orange-300 bg-white/95 text-orange-950 dark:border-orange-800 dark:bg-neutral-900/95 dark:text-orange-300'
                                    : 'border-neutral-200 bg-white/80 text-neutral-500 dark:border-neutral-700 dark:bg-neutral-900/80'
                            }`}
                        >
                            <Satellite className="size-3.5 text-orange-500" />
                            <span>
                                Titik Panas Satelit ({observations.length})
                            </span>
                            <span
                                className={`relative inline-block h-3.5 w-6 rounded-full transition-colors ${
                                    showSatelliteHotspots
                                        ? 'bg-orange-500'
                                        : 'bg-neutral-300 dark:bg-neutral-600'
                                }`}
                            >
                                <span
                                    className={`absolute top-0.5 left-0.5 size-2.5 rounded-full bg-white transition-transform ${
                                        showSatelliteHotspots
                                            ? 'translate-x-2.5'
                                            : 'translate-x-0'
                                    }`}
                                />
                            </span>
                        </button>
                    )}
                </div>

                {/* Pure Full-Area Map */}
                <KarhutlaMap
                    reports={reports}
                    observations={displayedObservations}
                    reportUrlPrefix="/admin/reports"
                    height="100%"
                    minHeight="100%"
                    showLegend={true}
                    showSimulatedNotice={false}
                    className="h-full w-full flex-1 rounded-none border-0"
                />
            </div>
        </>
    );
}
