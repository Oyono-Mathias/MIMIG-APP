import 'package:flutter/material.dart';
import '../data/demo_data.dart';
import 'player_screen.dart';
import 'audio_list_screen.dart';
import 'admin_screen.dart';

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
            icon: const Icon(Icons.lock_outline),
            onPressed: () => Navigator.push(
              context,
              MaterialPageRoute(builder: (_) => const AdminScreen()),
            ),
          ),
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
                Icon(Icons.auto_awesome, color: Color(0xFFD4AF37), size: 40),
                SizedBox(height: 12),
                Text(
                  'MISSION INTERNATIONALE DES MODÈLES D’IMPACT DES GÉNÉRATIONS',
                  style: TextStyle(fontWeight: FontWeight.bold, fontSize: 18),
                ),
                SizedBox(height: 8),
                Text(
                  'Construire, Impacter, Transformer les Générations',
                  style: TextStyle(color: Color(0xFFD4AF37)),
                ),
                Text('Bangui • République Centrafricaine'),
              ],
            ),
          ),
          const SizedBox(height: 24),
          const Text('Nouveaux audios', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
          ...audios.map((audio) => Card(
            child: ListTile(
              leading: const Icon(Icons.headphones, color: Color(0xFFD4AF37)),
              title: Text(audio.title),
              subtitle: Text(audio.category),
              onTap: () => Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => PlayerScreen(audio: audio)),
              ),
            ),
          )),
          const SizedBox(height: 16),
          const Text('Catégories', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
          ...cats.map((category) => ListTile(
            title: Text(category),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => Navigator.push(
              context,
              MaterialPageRoute(builder: (_) => AudioListScreen(category: category)),
            ),
          )),
        ],
      ),
    );
  }
}
