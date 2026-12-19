import 'package:flutter/material.dart';
import '../data/demo_data.dart';
import 'audio_list_screen.dart';

class CategoriesScreen extends StatelessWidget {
  const CategoriesScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Catégories')),
      body: ListView(
        children: cats.map((category) => ListTile(
          title: Text(category),
          trailing: const Icon(Icons.chevron_right),
          onTap: () => Navigator.push(
            context,
            MaterialPageRoute(builder: (_) => AudioListScreen(category: category)),
          ),
        )).toList(),
      ),
    );
  }
}
