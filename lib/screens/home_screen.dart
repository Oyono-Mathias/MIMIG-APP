import 'package:flutter/material.dart';
import '../data/demo_data.dart';
import 'player_screen.dart';
import 'audio_list_screen.dart';
import 'admin_screen.dart';

const _gold = Color(0xFFD4AF37);

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('M I M I G'),
        actions: [
          IconButton(
            tooltip: 'Administration',
            icon: const Icon(Icons.lock_outline, size: 18),
            color: Colors.white38,
            constraints: const BoxConstraints(minWidth: 38, minHeight: 38),
            onPressed: () => Navigator.push(
              context,
              MaterialPageRoute(builder: (_) => const AdminScreen()),
            ),
          ),
          const SizedBox(width: 6),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.all(18),
        children: [
          Container(
            padding: const EdgeInsets.all(22),
            decoration: BoxDecoration(
              color: const Color(0xFF342B17),
              borderRadius: BorderRadius.circular(20),
            ),
            child: const Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Marque typographique provisoire : le logo officiel reste à fournir.
                CircleAvatar(
                  radius: 29,
                  backgroundColor: Color(0xFFD4AF37),
                  child: Text(
                    'MIMIG',
                    style: TextStyle(
                      color: Colors.black,
                      fontWeight: FontWeight.w900,
                      fontSize: 13,
                      letterSpacing: 1,
                    ),
                  ),
                ),
                SizedBox(height: 12),
                Text(
                  'MISSION INTERNATIONALE DES MODÈLES D’IMPACT DES GÉNÉRATIONS',
                  style: TextStyle(fontWeight: FontWeight.bold, fontSize: 18),
                ),
                SizedBox(height: 8),
                Text(
                  'Construire, Impacter, Transformer les Générations',
                  style: TextStyle(color: _gold),
                ),
                Text('Bangui • République Centrafricaine'),
              ],
            ),
          ),
          const SizedBox(height: 24),
          const Text(
            'Nouveaux audios',
            style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
          ),
          const SizedBox(height: 10),
          ...audios.map(
            (audio) => Card(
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
                title: Text(
                  audio.title,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                ),
                subtitle: Padding(
                  padding: const EdgeInsets.only(top: 5),
                  child: Text('undefined • undefined'),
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
            ),
          ),
          const SizedBox(height: 16),
          const Text(
            'Catégories',
            style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
          ),
          ...cats.map(
            (category) => ListTile(
              title: Text(category),
              trailing: const Icon(Icons.chevron_right),
              onTap: () => Navigator.push(
                context,
                MaterialPageRoute(
                  builder: (_) => AudioListScreen(category: category),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
