import 'package:flutter_test/flutter_test.dart';
import 'package:mimig_app/app.dart';

void main() {
  testWidgets('MIMIG application opens on the home screen', (tester) async {
    await tester.pumpWidget(const MimigApp());
    await tester.pumpAndSettle();
    expect(find.text('M I M I G'), findsOneWidget);
    expect(find.text('Nouveaux audios'), findsOneWidget);
  });
}
