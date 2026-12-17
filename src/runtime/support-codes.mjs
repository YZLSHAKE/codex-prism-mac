/* Codex Prism · GPL-3.0-only · Mac support codes 2026-12-17
 * Only these two public, maintainer-supplied images may be bundled. */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../../', import.meta.url));
export const supportImages = [
  { key: 'wechat', file: 'src/runtime/support/wechat.jpg', mime: 'image/jpeg',
    sha256: '133652457f11d90255f5ecfbad850e7f9e1d65ee3ee316c5378832cb499a84ca' },
  { key: 'alipay', file: 'src/runtime/support/alipay.jpg', mime: 'image/jpeg',
    sha256: '11e6db72927204f557aaed8b615e1c7a9319b444cb5f92b58ad3208d1b9f5eb4' },
];

export function readSupportCode(asset, rootDir = root) {
  try {
    const bytes = readFileSync(join(rootDir, asset.file));
    if (createHash('sha256').update(bytes).digest('hex') === asset.sha256) {
      return 'data:' + asset.mime + ';base64,' + bytes.toString('base64');
    }
  } catch {
    // A missing image must not disable the rest of the dock.
  }
  return null;
}
