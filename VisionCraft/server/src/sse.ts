// server/src/sse.ts

// Very small in-memory pub/sub for job progress via Server-Sent Events (SSE).
// We keep a Set of Fastify replies per jobId and write "data: ..." lines to them.

const subscribers = new Map<string, Set<any>>();

/**
 * Subscribe a client to SSE for a given jobId.
 * Route usage:  app.get('/v1/jobs/:id/stream', (req, reply) => sseSubscribe(req.params.id, reply))
 */
export function sseSubscribe(jobId: string, reply: any) {
  // Required SSE headers
  reply.raw.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    // CORS for browsers consuming SSE directly
    'Access-Control-Allow-Origin': '*',
  });

  // Send a first heartbeat so the connection is considered open
  reply.raw.write(':\n\n');

  // Register this reply in the subscribers set
  let set = subscribers.get(jobId);
  if (!set) {
    set = new Set<any>();
    subscribers.set(jobId, set);
  }
  set.add(reply);

  // When the client disconnects, clean up
  reply.raw.on('close', () => {
    const s = subscribers.get(jobId);
    if (s) {
      s.delete(reply);
      if (s.size === 0) subscribers.delete(jobId);
    }
  });
}

/**
 * Emit an event payload to all subscribers of a jobId.
 */
export function sseEmit(jobId: string, data: unknown) {
  const set = subscribers.get(jobId);
  if (!set) return;

  const payload = `data: ${JSON.stringify(data)}\n\n`;
  for (const r of set) {
    try {
      r.raw.write(payload);
    } catch {
      // ignore broken pipes
    }
  }
}
