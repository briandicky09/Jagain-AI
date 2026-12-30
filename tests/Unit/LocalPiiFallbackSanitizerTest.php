<?php

use App\Services\Ai\LocalPiiFallbackSanitizer;

test('redacts email, valid indonesian nik, phone, address, and person name', function () {
    $sanitizer = new LocalPiiFallbackSanitizer;

    $result = $sanitizer->sanitizeReportFields(
        'Laporan atas nama Budi Santoso',
        'Hubungi WA 081234567890 atau budi@example.com. NIK 6171011508900001 tinggal di Jl. Ahmad Yani No. 12 RT 01/RW 02.',
        'Dekat lokasi Jl. Merdeka No. 45'
    );

    expect($result['pii_detected'])->toBeTrue();
    expect($result['redaction_applied'])->toBeTrue();
    expect($result['sanitized_title'])->toContain('[REDACTED_NAME]');
    expect($result['sanitized_title'])->not->toContain('Budi Santoso');
    expect($result['sanitized_description'])->toContain('[REDACTED_PHONE]');
    expect($result['sanitized_description'])->toContain('[REDACTED_EMAIL]');
    expect($result['sanitized_description'])->toContain('[REDACTED_NIK]');
    expect($result['sanitized_description'])->toContain('[REDACTED_ADDRESS]');
    expect($result['sanitized_description'])->not->toContain('081234567890');
    expect($result['sanitized_description'])->not->toContain('budi@example.com');
    expect($result['sanitized_description'])->not->toContain('6171011508900001');
    expect($result['sanitized_location_description'])->toContain('[REDACTED_ADDRESS]');
    expect($result['entity_counts']['EMAIL'])->toBe(1);
    expect($result['entity_counts']['NIK'])->toBe(1);
    expect($result['entity_counts']['PHONE'])->toBe(1);
    expect($result['entity_counts']['PERSON_NAME'])->toBe(1);
    expect($result['entity_counts']['RESIDENTIAL_ADDRESS'])->toBeGreaterThanOrEqual(2);
});

test('keeps non-pii text and invalid 16-digit numbers untouched', function () {
    $sanitizer = new LocalPiiFallbackSanitizer;

    $result = $sanitizer->sanitizeReportFields(
        'Asap terpantau di lahan gambut',
        'Nomor referensi tiket 9999999999999999 belum ditindaklanjuti.',
        null
    );

    expect($result['pii_detected'])->toBeFalse();
    expect($result['redaction_applied'])->toBeFalse();
    expect($result['sanitized_title'])->toBe('Asap terpantau di lahan gambut');
    expect($result['sanitized_description'])->toContain('9999999999999999');
    expect($result['sanitized_location_description'])->toBeNull();
});

test('handles empty strings and preserves allowlisted agency names after pelapor prefix', function () {
    $sanitizer = new LocalPiiFallbackSanitizer;

    expect($sanitizer->redactText(''))->toBe('');

    $kept = $sanitizer->redactText('Pelapor: BPBD Pontianak');
    expect($kept)->toBe('Pelapor: BPBD Pontianak');
});
