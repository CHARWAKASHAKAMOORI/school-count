const BATCHES = ['2022-23', '2023-24', '2024-25', '2025-26'];

module.exports = async (req, res) => {
  const pw = req.headers['x-admin-password'];
  if (!pw || pw !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'wrong_password' });
  }

  const r = await fetch(
    process.env.REUNION_SUPABASE_URL +
      '/rest/v1/responses?select=name,batch,phone&order=name.asc&limit=10000',
    {
      headers: {
        apikey: process.env.REUNION_SUPABASE_KEY,
        Authorization: 'Bearer ' + process.env.REUNION_SUPABASE_KEY
      }
    }
  );
  if (!r.ok) return res.status(500).json({ error: 'read_failed' });

  const rows = await r.json();
  const byBatch = {};
  BATCHES.forEach(b => (byBatch[b] = []));
  rows.forEach(x => {
    if (byBatch[x.batch]) byBatch[x.batch].push({ name: x.name, phone: x.phone });
  });

  res.status(200).json({ batches: BATCHES, byBatch, total: rows.length });
};
