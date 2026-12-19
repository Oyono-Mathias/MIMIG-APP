import 'package:flutter/material.dart';
import '../data/demo_data.dart';
import 'player_screen.dart';

const _gold = Color(0xFFD4AF37);

class AudioListScreen extends StatefulWidget {
  final String category;

  const AudioListScreen({super.key, required this.category});

  @override
  State<AudioListScreen> createState() => _AudioListState();
}

class _AudioListState extends State<AudioListScreen> {
  String q = '';

  @override
  Widget build(BuildContext context) {
    final list = audios
        .where(
          (audio) =>
              audio.category == widget.category &&
              audio.title.toLowerCase().contains(q.toLowerCase()),
        )
        .toList();

    return Scaffold(
      appBar: AppBar(title: Text(widget.category)),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: TextField(
              decoration: const InputDecoration(
                prefixIcon: Icon(Icons.search),
                hintText: 'Rechercher',
              ),
              onChanged: (value) => setState(() => q = value),
            ),
          ),
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.symmetric(horizontal: 10),
              itemCount: list.length,
              itemBuilder: (context, index) {
                final audio = list[index];
                return Card(
                  clipBehavior: Clip.antiAlias,
                  child: ListTile(
                    contentPadding: const EdgeInsets.symmetric(
                      horizontal: 10,
                      vertical: 7,
                    ),
                    leading: ClipRRect(
                      borderRadius: BorderRadius.circular(9),
                      child: Image.network(
                        audio.imageUrl,
                        width: 64,
                        height: 64,
                        fit: BoxFit.cover,
                        errorBuilder: (_, __, ___) => Container(
                          width: 64,
                          height: 64,
                          color: const Color(0xFF342B17),
                          child: const Icon(Icons.headphones, color: _gold),
                        ),
                      ),
                    ),
                    title: Text(audio.title),
                    subtitle: Padding(
                      padding: const EdgeInsets.only(top: 5),
                      child: Text(audio.durationLabel),
                    ),
                    trailing: IconButton(
                      tooltip: 'Écouter',
                      style: IconButton.styleFrom(
                        backgroundColor: _gold,
                        foregroundColor: Colors.black,
                      ),
                      icon: const Icon(Icons.play_arrow_rounded),
                      onPressed: () => Navigator.push(
                        context,
                        MaterialPageRoute(
                          builder: (_) => PlayerScreen(audio: audio),
                        ),
                      ),
                    ),
                    onTap: () => Navigator.push(
                      context,
                      MaterialPageRoute(
                        builder: (_) => PlayerScreen(audio: audio),
                      ),
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
