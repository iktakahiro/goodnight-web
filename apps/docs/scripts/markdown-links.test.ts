import { expect, test } from 'bun:test';
import { rewriteMarkdownLinks } from './markdown-links';

const site = 'https://example.com/preview/';
const slugs = new Set(['', 'docs/security', 'ja/docs/getting-started']);
const rewrite = (line: string, slug = 'ja/docs/getting-started') =>
  rewriteMarkdownLinks(line, slug, site, slugs);

test('sends whole-page links to Markdown and keeps the query', () => {
  expect(rewrite('[Security](/docs/security/?ref=guide) [Home](/)')).toBe(
    `[Security](${site}docs/security.md?ref=guide) [Home](${site}index.md)`,
  );
});

test('sends local and cross-page fragments to the canonical HTML pages', () => {
  expect(
    rewrite(
      '[Domain](#custom-domain) <Link href="/docs/security?ref=guide#sql-injection" />',
    ),
  ).toBe(
    `[Domain](${site}ja/docs/getting-started/#custom-domain) <Link href="${site}docs/security/?ref=guide#sql-injection" />`,
  );
  expect(rewrite('[Section](#steps)', '')).toBe(`[Section](${site}#steps)`);
});

test('keeps asset links and does not rebase external URLs', () => {
  expect(
    rewrite('[Logo](/favicon.svg) [External](//other.test/path#item)'),
  ).toBe(`[Logo](${site}favicon.svg) [External](//other.test/path#item)`);
});
