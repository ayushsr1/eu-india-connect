import assert from 'node:assert/strict';
import test from 'node:test';
import { isRelevant, parseFeed } from './news-refresh.js';

test('parses RSS titles, article links, dates, and encoded descriptions', () => {
  const items = parseFeed(`<?xml version="1.0"?>
    <rss version="2.0"><channel><item>
      <title><![CDATA[India &amp; EU agree on trade]]></title>
      <link>https://example.com/article?a=1&amp;b=2</link>
      <description>&lt;p&gt;A trade agreement was announced.&lt;/p&gt;</description>
      <pubDate>Thu, 17 Dec 2026 10:50:47 GMT</pubDate>
    </item></channel></rss>`, 'Test publisher');

  assert.deepEqual(items, [{
    title: 'India & EU agree on trade',
    url: 'https://example.com/article?a=1&b=2',
    source: 'Test publisher',
    publishedOn: '2026-12-17',
    summary: 'A trade agreement was announced.',
  }]);
});

test('requires both India and EU-related terms for feed relevance', () => {
  assert.equal(isRelevant({ title: 'India and the European Union discuss trade' }), true);
  assert.equal(isRelevant({ title: 'European Commission announces new rules' }), false);
  assert.equal(isRelevant({ title: 'India announces new trade rules' }), false);
});

test('rejects unsupported or malformed feeds', () => {
  assert.throws(() => parseFeed('<html><body>Unavailable</body></html>', 'Test publisher'), /invalid RSS feed/);
});
