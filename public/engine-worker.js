// Starts the Dart SDK worker and hands its message port back to the page.
try {
  const folder = new URL(self.location.href).searchParams.get('sdk');
  if (!/^(dart|flutter)-[\w.-]+\/$/.test(folder)) throw new Error('Unknown compiler folder');
  const { Worker } = await import(new URL(`sdk/${folder}worker.js`, self.location.href).href);
  self.dart = await Worker.create({});
  const { port1, port2 } = new MessageChannel();
  self.dart.session(port1);
  self.postMessage({ action: 'session', port: port2 }, [port2]);
} catch (e) {
  self.postMessage({ action: 'error', message: String(e) });
}
