import 'package:flutter/material.dart';

class GuidesScreen extends StatelessWidget {
  const GuidesScreen({super.key});

  static const _guides = <Map<String, String>>[
    {
      'title': 'Demeurer dans la présence de Dieu',
      'month': 'Décembre 2026',
      'body': 'Prenons chaque jour un temps de silence, de prière et de lecture de la Parole. Demandons à Dieu de guider nos pensées et nos actions, puis mettons en pratique ce que nous avons médité.',
    },
    {
      'title': 'La foi qui persévère',
      'month': 'Novembre 2026',
      'body': 'La foi nous apprend à garder confiance même lorsque le chemin semble difficile. Persévérons dans la prière, encourageons-nous et avançons avec espérance.',
    },
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Guides de méditation')),
      body: ListView(
        children: _guides.map((guide) => ListTile(
          title: Text(guide['title']!),
          subtitle: Text(guide['month']!),
          trailing: const Icon(Icons.menu_book),
          onTap: () => Navigator.push(
            context,
            MaterialPageRoute(
              builder: (_) => Scaffold(
                appBar: AppBar(title: Text(guide['month']!)),
                body: Padding(
                  padding: const EdgeInsets.all(20),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(guide['title']!, style: Theme.of(context).textTheme.titleLarge),
                      const SizedBox(height: 16),
                      Text(guide['body']!, style: Theme.of(context).textTheme.bodyLarge),
                    ],
                  ),
                ),
              ),
            ),
          ),
        )).toList(),
      ),
    );
  }
}
