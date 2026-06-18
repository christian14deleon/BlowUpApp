// =============================================================================
// shareService — MOCK content sharing / auto-repost.
//
// Simulates publishing a video or script to TikTok and other platforms.
// As a nice touch it can attempt to open the real TikTok app via deep link if
// it is installed (harmless if it isn't).
//
// >>> REAL API NOTES <<<
// - Posting to TikTok requires the Content Posting API (video.publish scope)
//   and an approved app. Uploads happen from a backend, not the client.
// - YouTube/Instagram/Facebook each have their own Graph/Data APIs.
// Swap `shareToPlatform` for real backend calls; keep the return shape.
// =============================================================================

import { Linking } from 'react-native';

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

/**
 * Try to open the installed TikTok app (best-effort, no error if missing).
 */
export async function openTikTokApp() {
  try {
    const url = 'tiktok://';
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
      return true;
    }
  } catch (e) {
    // ignore — app not installed / not allowed
  }
  return false;
}

/**
 * Simulate sharing a single piece of content to one platform.
 * @returns {Promise<{platform:string, status:'shared', postUrl:string}>}
 */
export async function shareToPlatform(platformId, content) {
  await delay(900);
  return {
    platform: platformId,
    status: 'shared',
    postUrl: `https://example.com/${platformId}/post/${Date.now()}`,
    title: content?.title || 'Untitled',
  };
}

/**
 * Auto-repost the same content to several platforms at once.
 * @param {string[]} platformIds
 * @param {object} content
 * @returns {Promise<Array>}
 */
export async function repostToAll(platformIds, content) {
  const results = [];
  for (const id of platformIds) {
    // eslint-disable-next-line no-await-in-loop
    const r = await shareToPlatform(id, content);
    results.push(r);
  }
  return results;
}
