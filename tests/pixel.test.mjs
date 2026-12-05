import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PIXEL_VISITOR_PATTERN,
  createVisitorId,
  deniedPixelConsent,
  normalizePixelEndpoint,
  normalizePixelEvent,
  normalizePixelPath,
  parsePixelConfig,
  parsePixelConsent,
  sanitizePixelMetadata,
} from '../lib/pixel/core.ts';

test('pixel config: empty or malformed settings stay silently off', () => {
  assert.equal(parsePixelConfig({}).metaPixelId, null);
  assert.equal(parsePixelConfig({}).endpoint, null);
  assert.equal(parsePixelConfig({ metaPixelId: 'abc', gaMeasurementId: 'UA-123' }).metaPixelId, null);
  assert.equal(normalizePixelEndpoint('http://insecure.example'), null);
  assert.equal(normalizePixelEndpoint('//evil.example'), null);
  assert.equal(normalizePixelEndpoint('/api/pixel/event'), '/api/pixel/event');
});

test('pixel config: well-formed identifiers are accepted', () => {
  const config = parsePixelConfig({
    metaPixelId: '123456789012345',
    gaMeasurementId: 'G-ABC123XYZ',
    endpoint: 'https://collect.example.com/pixel',
  });
  assert.equal(config.metaPixelId, '123456789012345');
  assert.equal(config.gaMeasurementId, 'G-ABC123XYZ');
  assert.equal(config.endpoint, 'https://collect.example.com/pixel');
  assert.equal(parsePixelConfig({ gaMeasurementIdLegacy: 'G-LEGACY123' }).gaMeasurementId, 'G-LEGACY123');
});

test('pixel events: aliases normalize, unknown events are rejected', () => {
  assert.equal(normalizePixelEvent('page_view'), 'page_view');
  assert.equal(normalizePixelEvent('PageView'), 'page_view');
  assert.equal(normalizePixelEvent('Lead'), 'lead');
  assert.equal(normalizePixelEvent('cta_click'), 'cta_click');
  assert.equal(normalizePixelEvent('purchase'), null);
  assert.equal(normalizePixelEvent(null), null);
  assert.equal(normalizePixelPath('/blog/?email=a@b.c#top'), '/blog/');
  assert.equal(normalizePixelPath('https://evil.example/x'), '/');
});

test('pixel metadata: personal identifiers never pass', () => {
  const metadata = sanitizePixelMetadata({
    surface: 'hero',
    position: '  Compare countries  ',
    email: 'someone@example.com',
    phone: '010-1234-5678',
    name: '홍길동',
    step: 2,
  });
  assert.deepEqual(metadata, { surface: 'hero', position: 'Compare countries', step: 2 });
  assert.equal(JSON.stringify(metadata).includes('@'), false);
});

test('pixel consent: missing or corrupted values mean fully denied', () => {
  assert.deepEqual(parsePixelConsent(undefined), deniedPixelConsent);
  assert.deepEqual(parsePixelConsent({ analytics: 'yes' }), deniedPixelConsent);
  assert.deepEqual(parsePixelConsent({ analytics: true, advertising: false, marketing: true }), {
    analytics: true,
    advertising: false,
    marketing: true,
  });
  const id = createVisitorId(() => '12345678-1234-1234-1234-123456789012');
  assert.ok(id && PIXEL_VISITOR_PATTERN.test(id));
  assert.equal(createVisitorId(() => 'short'), null);
});

test('static export keeps the collector off unless NEXT_PUBLIC_PIXEL_ENDPOINT is set', async () => {
  const { readFile } = await import('node:fs/promises');
  const source = await readFile(new URL('../lib/pixel/client.ts', import.meta.url), 'utf8');
  assert.ok(source.includes('const DEFAULT_ENDPOINT: string | null = null;'));
  assert.ok(source.includes('const endpoint = config.endpoint ?? DEFAULT_ENDPOINT;'));
});
