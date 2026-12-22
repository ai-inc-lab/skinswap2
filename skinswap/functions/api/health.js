export async function onRequestGet({ env }) {
  return Response.json({ ok: true, service: 'SkinSwap API', environment: env.APP_ENV || 'development', liveTradingEnabled: false });
}
