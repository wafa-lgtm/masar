// Writes the instrumented form of a file next to its runtime: dart bin/instrument.dart in.dart outDir
import 'dart:io';
import 'package:tracer/tracer.dart';

void main(List<String> args) {
  Directory(args[1]).createSync(recursive: true);
  File('${args[1]}/main.dart').writeAsStringSync(instrument(File(args[0]).readAsStringSync()));
  File('${args[1]}/trace_runtime.dart').writeAsStringSync(runtimeSource);
}
