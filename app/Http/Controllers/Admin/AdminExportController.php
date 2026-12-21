<?php

namespace App\Http\Controllers\Admin;

use App\Enums\ReportStatus;
use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Report;
use App\Models\ReportCategory;
use App\Services\AuditLogService;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AdminExportController extends Controller
{
    public function __construct(
        private readonly AuditLogService $auditLogService,
    ) {}

    public function reports(Request $request): StreamedResponse
    {
        $status = $request->string('status')->toString();
        $categoryId = $request->integer('category_id');

        $query = Report::query()->with(['category', 'creator']);

        if (! empty($status)) {
            if ($status === 'REVIEW' || $status === 'perlu_review') {
                $query->whereIn('report_status', ['SUBMITTED', 'UNDER_REVIEW', 'NEEDS_INFORMATION']);
            } elseif ($status === 'OPD' || $status === 'penanganan_opd') {
                $query->whereIn('report_status', ['VERIFIED', 'DISPATCHED', 'RESOLUTION_REVIEW']);
            } elseif ($status === 'RESOLVED' || $status === 'selesai') {
                $query->whereIn('report_status', ['RESOLVED_VERIFIED', 'CLOSED_WITH_REASON']);
            } elseif (str_contains($status, ',')) {
                $query->whereIn('report_status', explode(',', $status));
            } else {
                $query->where('report_status', $status);
            }
        }

        if (! empty($categoryId)) {
            $query->where('category_id', $categoryId);
        }

        $exportCount = (clone $query)->count();

        $this->auditLogService->log(
            actor: $request->user(),
            action: 'REPORTS_EXPORTED_CSV',
            entityType: 'System',
            entityId: 1,
            after: [
                'format' => 'CSV',
                'filter_status' => $status ?: 'Semua Status',
                'category_id' => $categoryId ?: 'Semua Kategori',
                'total_exported' => $exportCount,
                'exported_at' => now()->toIso8601String(),
            ],
            reason: "Ekspor {$exportCount} baris data laporan ke CSV (filter status='".($status ?: 'Semua')."', kategori='".($categoryId ?: 'Semua')."')",
        );

        $filename = 'jagain-laporan-'.now()->format('Ymd-His').'.csv';

        return response()->streamDownload(function () use ($query) {
            $handle = fopen('php://output', 'w');
            if ($handle === false) {
                return;
            }

            fputcsv($handle, [
                'ID Laporan',
                'Judul',
                'Status Laporan',
                'Kategori',
                'Latitude',
                'Longitude',
                'Deskripsi Lokasi',
                'Pelapor',
                'Waktu Kejadian Dilaporkan',
                'Waktu Dibuat',
                'Data Simulasi',
            ]);

            $query->chunk(200, function ($reports) use ($handle) {
                foreach ($reports as $report) {
                    fputcsv($handle, [
                        $report->id,
                        $report->title,
                        $report->report_status instanceof ReportStatus ? $report->report_status->value : (string) $report->report_status,
                        ($report->category instanceof Category || $report->category instanceof ReportCategory)
                            ? $report->category->name
                            : (is_string($report->category) ? $report->category : '-'),
                        $report->latitude,
                        $report->longitude,
                        $report->location_description,
                        $report->creator->name ?? 'Anonim',
                        $report->reported_occurrence_at?->toIso8601String() ?? '-',
                        $report->created_at?->toIso8601String() ?? '-',
                        $report->is_simulated ? 'Ya' : 'Tidak',
                    ]);
                }
            });

            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => "attachment; filename=\"{$filename}\"",
        ]);
    }
}
