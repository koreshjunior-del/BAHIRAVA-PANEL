const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
app.disable('x-powered-by');
app.use(express.json({ limit: '32kb' }));
app.use(express.static(path.join(__dirname, 'public')));
const started = Date.now();
const events = [];
function record(type, details = {}) {
  events.unshift({ at: new Date().toISOString(), type, details });
  if (events.length > 100) events.pop();
}
app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'SAYAN isolated security lab', uptimeSeconds: Math.floor((Date.now()-started)/1000) }));
app.get('/api/events', (_req, res) => res.json({ events }));
app.post('/api/validate', (req, res) => {
  const value = req.body && req.body.sample;
  if (typeof value !== 'string') return res.status(400).json({ ok:false, error:'sample must be a string' });
  const bytes = Buffer.byteLength(value, 'utf8');
  const result = { ok: bytes <= 4096, bytes, maxBytes: 4096, containsNull: value.includes('\\0'), note: bytes <= 4096 ? 'Input accepted by the lab validator.' : 'Input rejected: exceeds the 4 KiB lab limit.' };
  record('input-validation', { bytes, accepted: result.ok });
  res.status(result.ok ? 200 : 413).json(result);
});
app.post(['/sy','/sy2','/sy3','/sygc'], (_req, res) => res.status(410).json({ ok:false, error:'This legacy action was intentionally disabled. Use the isolated /lab page for safe protocol and input testing.' }));
app.post(['/connect','/disconnect'], (_req, res) => res.status(501).json({ ok:false, error:'Live WhatsApp pairing is not part of this isolated lab backend. Run only on a separately reviewed, persistent backend.' }));
app.get('/active-sessions', (_req,res)=>res.json({activeSessions:[]}));
app.post('/session-status', (_req,res)=>res.json({status:'lab-only'}));
app.get('/lab', (_req,res)=>res.sendFile(path.join(__dirname,'public','lab.html')));
app.use((err,_req,res,_next)=>{ console.error(err); res.status(500).json({ok:false,error:'Internal server error'}); });
app.listen(PORT, '0.0.0.0', ()=>console.log(`SAYAN lab listening on ${PORT}`));
