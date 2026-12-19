import 'package:flutter/material.dart';

class AdminScreen extends StatelessWidget {
  const AdminScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Administration')),
      body: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            const Icon(Icons.lock, size: 60),
            const Text('Maquette administrateur — connexion Firebase à l’étape 2'),
            const TextField(decoration: InputDecoration(labelText: 'Identifiant')),
            const TextField(obscureText: true, decoration: InputDecoration(labelText: 'Mot de passe')),
            FilledButton(
              onPressed: () => ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Fonction disponible à l’étape 2')),
              ),
              child: const Text('Connexion'),
            ),
            const Text('Ajouter / modifier / supprimer audios et guides : étape 2'),
          ],
        ),
      ),
    );
  }
}
