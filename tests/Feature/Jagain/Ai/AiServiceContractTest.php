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
