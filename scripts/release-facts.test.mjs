import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { CODEVALANCHE, CODEVALANCHE_SHOTS } from '../app/_lib/site-metadata.ts';

test('llms.txt names the same current release as the pages', async () => {
  const llms = await readFile(new URL('../public/llms.txt', import.meta.url), 'utf8');
  assert.ok(llms.includes(`current version is ${CODEVALANCHE.version}, published on ${CODEVALANCHE.published}`));
});

test('pages take the current version from one place', async () => {
  const app = new URL('../app/', import.meta.url);
  for (const file of await readdir(app, { recursive: true })) {
    if (!file.endsWith('.tsx')) continue;
    const source = await readFile(new URL(file.replaceAll('\\', '/'), app), 'utf8');
    assert.doesNotMatch(source, /current version(?: is|,)?\s+\d+\.\d+/i, `${file} writes the current version by hand`);
  }
});

test('the app pictures were compared with the current release', async () => {
  assert.equal(CODEVALANCHE_SHOTS.checkedAgainst, CODEVALANCHE.version,
    'Look at the Codevalanche pictures next to the new release. Replace the ones that differ, then update CODEVALANCHE_SHOTS.');
  const folders = (await readdir(new URL('../public/media/codevalanche/', import.meta.url), { withFileTypes: true })).filter(entry => entry.isDirectory()).map(entry => entry.name);
  assert.deepEqual(folders, [CODEVALANCHE_SHOTS.takenFrom], 'Only the pictures in use stay in the repository');
});
