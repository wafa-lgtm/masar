import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

void main() => checkApp(user.main, [
  () => same([for (final w in [120.0, 393.0, 800.0, 2000.0]) user.columnsFor(w)], [1, 2, 5, 6]),
  () {
    final grid = widgets<GridView>().firstOrNull, box = rectOf(GridView);
    if (grid == null || box == null) return 'No grid on the screen';
    final used = switch (grid.gridDelegate) {
      SliverGridDelegateWithFixedCrossAxisCount d => d.crossAxisCount,
      _ => -1,
    };
    return want(used == (box.width ~/ 160).clamp(1, 6), 'The grid is ${box.width.round()} wide and has $used columns');
  },
]);
