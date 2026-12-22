const demoItems = [
  { id: 'demo-awp-asiimov', name: 'AWP | Asiimov', type: 'Sniper Rifle', exterior: 'Field-Tested', priceCents: 8642 },
  { id: 'demo-ak-neon', name: 'AK-47 | Neon Rider', type: 'Rifle', exterior: 'Minimal Wear', priceCents: 7218 },
  { id: 'demo-karambit-doppler', name: 'Karambit | Doppler', type: 'Knife', exterior: 'Factory New', priceCents: 51290 }
];
export async function onRequestGet({ env }) {
  if (!env.DB) return Response.json({ mode: 'demo', items: demoItems });
  const { results } = await env.DB.prepare('SELECT id, market_hash_name AS name, weapon_type AS type, exterior, price_cents AS priceCents FROM items ORDER BY price_cents DESC LIMIT 100').all();
  return Response.json({ mode: 'database', items: results });
}
