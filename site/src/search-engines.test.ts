import { describe, expect, it } from 'vitest';
import page from '../index.html?raw';
import dataset from '../public/data/dataset.json';
import robots from '../public/robots.txt?raw';
import sitemap from '../public/sitemap.xml?raw';

const canonical = /<link rel="canonical" href="([^"]+)">/.exec(page)?.[1];

describe('what search engines read', () => {
  it('gives one https address in the page, the sitemap and robots.txt', () => {
    expect(canonical).toMatch(/^https:\/\/.+\/$/);
    expect(page).toContain(`<meta property="og:url" content="${canonical}">`);
    expect(sitemap).toContain(`<loc>${canonical}</loc>`);
    expect(robots).toContain(`Sitemap: ${canonical}sitemap.xml`);
  });

  it('lets crawlers in', () => {
    expect(robots).not.toMatch(/^Disallow: *\S/m);
    expect(page).not.toContain('noindex');
  });

  it('states the station count and release of the data in the introduction', () => {
    const intro = /<section class="pane-section intro"[\s\S]*?<\/section>/.exec(page)?.[0] ?? '';
    expect(intro).toContain(`${dataset.stationCount} stations`);
    expect(intro).toContain(`release ${dataset.release}`);
  });
});
