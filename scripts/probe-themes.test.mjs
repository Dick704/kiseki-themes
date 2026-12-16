import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { buildGalleryIndex } from './build-index.mjs';
import { probeThemes } from './probe-themes.mjs';

for (const hasWallpaper of [true, false]) {
  test(`mirrors validated archives once (hasWallpaper=${hasWallpaper})`, async (context) => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'kiseki-mirror-'));
    context.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const entries = path.join(root, 'data', 'themes', 'alice');
    fs.mkdirSync(entries, { recursive: true });
    fs.writeFileSync(
      path.join(entries, 'night.yml'),
      'id: night\nrepo: alice/night\ndescription:\n  en: Night\n  zh: 夜色\n',
    );
    const pack = path.join(root, 'pack');
    fs.mkdirSync(pack);
    fs.writeFileSync(path.join(pack, 'manifest.json'), '{"id":"night","name":"Night"}');
    fs.writeFileSync(path.join(pack, 'tokens.json'), JSON.stringify({
      atmosphere: hasWallpaper ? { wallpaper: 'assets/wallpaper.png' } : {},
    }));
    const archive = execFileSync('tar', ['-czf', '-', '-C', root, 'pack']);
    const commit = 'a'.repeat(40);
    const url = `https://codeload.github.com/alice/night/tar.gz/${commit}`;
    const dest = path.join(root, 'dist', 'r2-assets', 'archives', `alice--night-${commit}.tar.gz`);
    const state = () => JSON.parse(fs.readFileSync(path.join(root, 'data', 'probe-state.json')));
    let downloads = 0;
    context.mock.method(globalThis, 'fetch', async (location) => {
      if (location === 'https://api.github.com/graphql') {
        return Response.json({ data: { r0: { defaultBranchRef: { target: { oid: commit } } } } });
      }
      if (location === url) {
        downloads++;
        return new Response(archive);
      }
      return Response.json({ themes: {} });
    });

    const validate = () => ({ valid: true });
    await probeThemes(root, { validate, mirrorArchives: false });
    assert.equal(state()['@alice/night'].download.r2Mirrored, false);
    await probeThemes(root, { validate: () => ({ valid: false }) });
    assert.equal(fs.existsSync(dest), false);
    assert.equal(state()['@alice/night'].download.r2Mirrored, false);

    await probeThemes(root, { validate });
    assert.deepEqual(fs.readFileSync(dest), archive);
    assert.equal(state()['@alice/night'].download.r2Mirrored, true);
    const [theme] = buildGalleryIndex(root).themes;
    assert.equal(theme.capabilities.hasWallpaper, hasWallpaper);
    assert.equal(theme.download.url, url);
    assert.ok(theme.download.trackUrl.endsWith(`/gallery/dl/alice/night/${commit}`));
    assert.equal(theme.download.sha256, crypto.createHash('sha256').update(archive).digest('hex'));

    await probeThemes(root, { validate });
    assert.equal(downloads, 3);
  });
}
