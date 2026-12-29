<?php

use App\Services\Ai\AiServiceClient;
use App\Services\Ai\AiServiceException;
use Illuminate\Support\Facades\Http;

beforeEach(function () {
    config()->set('ai.enabled', true);
    config()->set('ai.base_url', 'https://inference.test');
    config()->set('ai.service_secret', bin2hex(random_bytes(32)));
    Http::preventStrayRequests();
});

test('redirects are disabled for both health checks and private report requests', function () {
    Http::fake(['*' => Http::response(['status' => 'ok'], 307, ['Location' => 'https://redirect.test'])]);

    $client = new class extends AiServiceClient
    {
        public function redirectsAllowed(): bool
        {
            return $this->client()->getOptions()['allow_redirects'] !== false;
        }
    };
    expect($client->redirectsAllowed())->toBeFalse();
    expect($client->health())->toBe(['status' => 'unavailable', 'http_status' => 307]);
    expect(fn () => $client->redactPii([]))->toThrow(AiServiceException::class, 'AI service returned HTTP 307.');
    Http::assertSentCount(2);
});

test('privacy flags must be booleans rather than truthy strings', function () {
    Http::fake(['*' => Http::response([
        'schema_version' => '1.0', 'detector_version' => 'fixture',
        'pii_detected' => 'false', 'redaction_applied' => false,
        'sanitized_title' => 'Demo', 'sanitized_description' => 'Demo', 'entity_counts' => [],
    ])]);
    expect(fn () => app(AiServiceClient::class)->redactPii([]))
        ->toThrow(AiServiceException::class, 'Invalid privacy response.');
});

test('deduplication rejects inconsistent report identities and vectors', function ($id, $vector) {
    Http::fake(['*' => Http::response([
        'schema_version' => '1.0', 'source_report' => $id, 'embedding_model' => 'fixture',
        'model_version' => '1', 'dimensions' => 2, 'source_embedding' => $vector,
        'source_content_hash' => 'fixture', 'potential_duplicates' => [],
    ])]);
    $payload = ['source_report' => ['report_id' => '42']];
    expect(fn () => app(AiServiceClient::class)->detectDuplicates($payload))
        ->toThrow(AiServiceException::class);
})->with([['43', [0.1, 0.2]], ['42', [0.1]], ['42', ['bad', 0.2]]]);

test('triage must match the submitted report and confidence interval', function ($id, $confidence) {
    $data = array_fill_keys([
        'analysis_version', 'schema_version', 'incident_category', 'severity_recommendation',
        'severity_rationale', 'summary', 'text_analysis', 'image_analysis', 'consistency',
        'confidence_type', 'model_name', 'model_version',
    ], 'fixture');
    Http::fake(['*' => Http::response($data + [
        'report_id' => $id, 'confidence' => $confidence, 'requires_human_review' => true,
    ])]);
    expect(fn () => app(AiServiceClient::class)->analyzeTriage(['report_id' => '42']))
        ->toThrow(AiServiceException::class, 'Invalid triage response.');
})->with([['43', 0.7], ['42', 1.1], ['42', '0.7']]);
