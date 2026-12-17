const BATCHES = ['2022-23', '2023-24', '2024-25', '2025-26'];

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();

  const body = req.body || {};
  const name = String(body.name || '').trim().replace(/\s+/g, ' ').slice(0, 80);
  const batch = String(body.batch || '');
  const rawPhone = String(body.phone || '').replace(/\D/g, '');

  if (!name || !BATCHES.includes(batch)) {
    return res.status(400).json({ error: 'invalid' });
  }

  let phone = null;
  if (rawPhone) {
    phone = rawPhone.slice(-10);
    if (phone.length !== 10) return res.status(400).json({ error: 'bad_phone' });
  }

  const r = await fetch(process.env.REUNION_SUPABASE_URL + '/rest/v1/responses', {
    method: 'POST',
    headers: {
      apikey: process.env.REUNION_SUPABASE_KEY,
      Authorization: 'Bearer ' + process.env.REUNION_SUPABASE_KEY,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal'
    },
    body: JSON.stringify({ name, batch, phone })
  });

  if (r.status === 409) return res.status(409).json({ error: 'duplicate' });
  if (!r.ok) return res.status(500).json({ error: 'save_failed' });
  res.status(200).json({ ok: true });
};
