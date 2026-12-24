import 'dart:js_interop';
import 'dart:js_interop_unsafe';

import 'package:tracer/tracer.dart';

void main() {
  globalContext['masarInstrument'] = ((String source) => instrument(source)).toJS;
  globalContext['masarGuard'] = ((String source) => guard(source)).toJS;
  globalContext['masarTraceRuntime'] = runtimeSource.toJS;
  globalContext['masarGuardRuntime'] = guardSource.toJS;
}
