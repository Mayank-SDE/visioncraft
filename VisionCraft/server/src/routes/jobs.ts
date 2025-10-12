// server/src/routes/jobs.ts
import { channel, QUEUE } from '../rabbit.js';

export async function jobsRoutes(app: any) {
  // start job
  app.post('/', async (req: any, res: any) => {
    const { projectId, type = 'photogrammetry' } = req.body || {};
    if (!projectId) return res.code(400).send({ error: 'projectId required' });

    const jobId = `${projectId}-${Date.now()}`;
    const ch = await channel();
    ch.sendToQueue(
      QUEUE,
      Buffer.from(JSON.stringify({ jobId, projectId, type })),
      { persistent: true }
    );
    res.send({ jobId });
  });

  // job progress (SSE bridge)
  app.post('/:id/progress', async (req: any, res: any) => {
    const { sseEmit } = await import('../sse.js');
    const { stage, pct, overall, message } = req.body || {};
    sseEmit(req.params.id, { stage, pct, overall, message });
    res.send({ ok: true });
  });

  // subscribe to job stream
  app.get('/:id/stream', async (req: any, reply: any) => {
    const { sseSubscribe } = await import('../sse.js');
    sseSubscribe(req.params.id, reply);
  });
}
