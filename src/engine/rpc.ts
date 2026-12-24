// JSON-RPC 2.0 over a MessagePort, as the DartPad SDK protocol defines it:
// the message travels as JSON, with an optional MessagePort or byte array beside it.
type Pending = { resolve: (v: any) => void; reject: (e: Error) => void };
type Extras = { port?: MessagePort; bytes?: Uint8Array };

export class RpcError extends Error {
  constructor(message: string, readonly code: number, readonly data?: any) { super(message); }
}

export class Rpc {
  private nextId = 1;
  private pending = new Map<number, Pending>();
  private handlers = new Map<string, (params: any) => void>();

  constructor(private port: MessagePort) {
    port.onmessage = (e) => this.receive(e.data);
    port.start();
  }

  on(method: string, handler: (params: any) => void) { this.handlers.set(method, handler); }

  request<T = any>(method: string, params: Record<string, unknown> = {}, extras: Extras = {}): Promise<T> {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.send({ jsonrpc: '2.0', method, params, id }, extras);
    });
  }

  notify(method: string, params: Record<string, unknown>) { this.send({ jsonrpc: '2.0', method, params }, {}); }

  close(reason = 'The compiler was stopped') {
    for (const p of this.pending.values()) p.reject(new Error(reason));
    this.pending.clear();
    this.port.onmessage = null;
    this.port.close();
  }

  private send(message: object, { port, bytes }: Extras) {
    this.port.postMessage({ payload: JSON.stringify(message), port, bytes }, port ? [port] : []);
  }

  private receive(data: any) {
    if (!data?.payload) return;
    const parsed = JSON.parse(data.payload);
    for (const m of Array.isArray(parsed) ? parsed : [parsed]) {
      if (m.method) { this.handlers.get(m.method)?.(m.params); continue; }
      const p = this.pending.get(m.id);
      if (!p) continue;
      this.pending.delete(m.id);
      if (m.error) p.reject(new RpcError(m.error.message, m.error.code, m.error.data));
      else {
        if (data.bytes && m.result) m.result.bytes = data.bytes;
        p.resolve(m.result);
      }
    }
  }
}
