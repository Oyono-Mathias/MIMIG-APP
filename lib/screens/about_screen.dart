import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:url_launcher/url_launcher.dart';

class AboutScreen extends StatelessWidget {
  const AboutScreen({super.key});

  Future<void> _go(String value) async {
    final uri = Uri.parse(value);
    if (await canLaunchUrl(uri)) {
      await launchUrl(uri, mode: LaunchMode.externalApplication);
    }
  }

  Widget _donation(String label, String number) => ListTile(
    title: Text(label),
    subtitle: Text(number),
    trailing: IconButton(
      tooltip: 'Copier le numéro',
      icon: const Icon(Icons.copy),
      onPressed: () => Clipboard.setData(ClipboardData(text: number)),
    ),
  );

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('À propos')),
      body: ListView(
        padding: const EdgeInsets.all(18),
        children: [
          const Text(
            'Mission Internationale des Modèles d’Impact des Générations',
            style: TextStyle(fontSize: 21, fontWeight: FontWeight.bold),
          ),
          const SizedBox(height: 8),
          const Text('Construire, Impacter, Transformer les Générations'),
          const Text('Bangui • République Centrafricaine'),
          const SizedBox(height: 20),
          const Text('Rencontres', style: TextStyle(fontSize: 19, fontWeight: FontWeight.bold)),
          const ListTile(title: Text('Jeudi'), subtitle: Text('16h00 – 18h00')),
          const ListTile(title: Text('Vendredi'), subtitle: Text('12h00 – 13h00')),
          const Divider(),
          ListTile(
            leading: const Icon(Icons.email),
            title: const Text('mimigmission@gmail.com'),
            onTap: () => _go('mailto:mimigmission@gmail.com'),
          ),
          ListTile(
            leading: const Icon(Icons.phone),
            title: const Text('Appeler'),
            onTap: () => _go('tel:+23672550451'),
          ),
          ListTile(
            leading: const Icon(Icons.chat),
            title: const Text('WhatsApp'),
            onTap: () => _go('https://wa.me/23672550451'),
          ),
          const Divider(),
          const Text('Dons', style: TextStyle(fontSize: 19, fontWeight: FontWeight.bold)),
          _donation('Orange Money', '+236 72 55 04 51'),
          _donation('Orange Money', '+236 74 39 02 09'),
          _donation('Pata Biani', '+236 75 86 67 06'),
        ],
      ),
    );
  }
}
