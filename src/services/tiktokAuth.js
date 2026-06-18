// =============================================================================
// tiktokAuth — MOCK "Login with TikTok".
//
// Real TikTok Login requires a registered app on the TikTok for Developers
// portal (client key + secret), an approved redirect URI, and the Login Kit
// scopes. That cannot be embedded in a public front-end repo, so this file
// SIMULATES the OAuth flow and returns a fake session.
//
// >>> HOW TO SWITCH TO THE REAL API LATER <<<
// 1. npx expo install expo-auth-session expo-web-browser expo-crypto
// 2. Register an app at https://developers.tiktok.com and add Login Kit.
// 3. Replace `loginWithTikTok()` below with the real flow (skeleton at bottom).
// The rest of the app only depends on the RETURN SHAPE, so nothing else changes.
// =============================================================================

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

/**
 * Simulated TikTok login.
 * @returns {Promise<{provider:string, accessToken:string, user:object}>}
 */
export async function loginWithTikTok() {
  await delay(1200); // pretend we opened the browser and came back

  // In reality these values come from the TikTok /userinfo endpoint.
  return {
    provider: 'tiktok',
    accessToken: `mock_tt_token_${Date.now()}`,
    user: {
      id: 'tt_demo_user',
      displayName: 'Demo Creator',
      username: '@blowup.demo',
      avatarUrl: null, // null -> the UI shows an initials avatar
      followerCount: 12400,
      niche: 'History & Education',
    },
  };
}

/**
 * Simulated logout. With the real API you would also revoke the token.
 */
export async function logoutFromTikTok() {
  await delay(300);
  return true;
}

/*
// -----------------------------------------------------------------------------
// REAL IMPLEMENTATION SKELETON (uncomment + fill in once you have credentials)
// -----------------------------------------------------------------------------
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';

WebBrowser.maybeCompleteAuthSession();

const TIKTOK_CLIENT_KEY = 'YOUR_CLIENT_KEY';
const discovery = {
  authorizationEndpoint: 'https://www.tiktok.com/v2/auth/authorize/',
  tokenEndpoint: 'https://open.tiktokapis.com/v2/oauth/token/',
};

export async function loginWithTikTok() {
  const redirectUri = AuthSession.makeRedirectUri({ scheme: 'blowup' });
  const request = new AuthSession.AuthRequest({
    clientId: TIKTOK_CLIENT_KEY,
    scopes: ['user.info.basic', 'video.publish'],
    redirectUri,
    responseType: 'code',
    extraParams: { client_key: TIKTOK_CLIENT_KEY },
  });
  const result = await request.promptAsync(discovery);
  if (result.type !== 'success') throw new Error('TikTok login cancelled');
  // Exchange result.params.code for a token on YOUR backend (keep the secret server-side),
  // then call /v2/user/info/ and return the same shape as the mock above.
}
*/
