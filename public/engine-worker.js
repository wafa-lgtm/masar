// Starts the Dart SDK worker and hands its message port back to the page.
try {
  const sdk = new URL(self.location.href).searchParams.get('sdk');
  const { Worker } = await import(new URL(sdk + 'worker.js', self.location.href).href);
  self.dart = await Worker.create({});
  const { port1, port2 } = new MessageChannel();
  self.dart.session(port1);
  self.postMessage({ action: 'session', port: port2 }, [port2]);
} catch (e) {
  self.postMessage({ action: 'error', message: String(e) });
}
