import 'dart:io';
import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:just_audio/just_audio.dart';
import 'package:path_provider/path_provider.dart';
import 'package:share_plus/share_plus.dart';
import '../data/demo_data.dart';

class PlayerScreen extends StatefulWidget {
  final AudioItem audio;
  const PlayerScreen({super.key, required this.audio});

  @override
  State<PlayerScreen> createState() => _PlayerScreenState();
}

class _PlayerScreenState extends State<PlayerScreen> {
  final AudioPlayer _player = AudioPlayer();
  bool _favorite = false;
  bool _loading = true;
  String? _error;

  @override
  void initState() {
    super.initState();
    _startPlayback();
  }

  Future<void> _startPlayback() async {
    try {
      await _player.setUrl(widget.audio.url);
      if (mounted) {
        setState(() => _loading = false);
        await _player.play();
      }
    } catch (_) {
      if (mounted) {
        setState(() {
          _loading = false;
          _error = 'Impossible de charger cet audio. Vérifiez votre connexion.';
        });
      }
    }
  }

  @override
  void dispose() {
    _player.dispose();
    super.dispose();
  }

  String _time(Duration duration) =>
      '${duration.inMinutes}:${(duration.inSeconds % 60).toString().padLeft(2, '0')}';

  Future<void> _download() async {
    try {
      final directory = await getApplicationDocumentsDirectory();
      final folder = Directory('${directory.path}/mimig_audio');
      await folder.create(recursive: true);
      final safeName = widget.audio.title.hashCode.toString();
      await Dio().download(widget.audio.url, '${folder.path}/$safeName.mp3');
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Audio téléchargé sur cet appareil')),
        );
      }
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Échec du téléchargement')),
        );
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Lecteur audio')),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(22),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Icon(Icons.graphic_eq, size: 130, color: Color(0xFFD4AF37)),
              Text(widget.audio.title, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold), textAlign: TextAlign.center),
              Text(widget.audio.category),
              if (_loading) const Padding(
                padding: EdgeInsets.all(16),
                child: CircularProgressIndicator(),
              ),
              if (_error != null) Text(_error!, textAlign: TextAlign.center),
              if (!_loading && _error == null) StreamBuilder<Duration>(
                stream: _player.positionStream,
                builder: (context, snapshot) {
                  final position = snapshot.data ?? Duration.zero;
                  final duration = _player.duration ?? const Duration(seconds: 1);
                  final max = duration.inMilliseconds.toDouble().clamp(1.0, double.infinity);
                  final value = position.inMilliseconds.toDouble().clamp(0.0, max);
                  return Column(
                    children: [
                      Slider(
                        value: value,
                        max: max,
                        onChanged: (v) => _player.seek(Duration(milliseconds: v.round())),
                      ),
                      Text('${_time(position)} / ${_time(duration)}'),
                    ],
                  );
                },
              ),
              StreamBuilder<PlayerState>(
                stream: _player.playerStateStream,
                builder: (context, snapshot) {
                  final playing = snapshot.data?.playing ?? false;
                  return IconButton(
                    iconSize: 72,
                    color: const Color(0xFFD4AF37),
                    icon: Icon(playing ? Icons.pause_circle : Icons.play_circle),
                    onPressed: _loading || _error != null
                        ? null
                        : () => playing ? _player.pause() : _player.play(),
                  );
                },
              ),
              Wrap(
                alignment: WrapAlignment.center,
                children: [
                  IconButton(icon: const Icon(Icons.replay_10), onPressed: () => _player.seek(_player.position - const Duration(seconds: 10))),
                  IconButton(icon: const Icon(Icons.forward_10), onPressed: () => _player.seek(_player.position + const Duration(seconds: 10))),
                  IconButton(
                    icon: Icon(_favorite ? Icons.favorite : Icons.favorite_border),
                    onPressed: () => setState(() => _favorite = !_favorite),
                  ),
                  PopupMenuButton<double>(
                    onSelected: (speed) => _player.setSpeed(speed),
                    itemBuilder: (_) => [1.0, 1.25, 1.5, 2.0]
                        .map((speed) => PopupMenuItem(value: speed, child: Text('${speed}x')))
                        .toList(),
                    child: const Padding(padding: EdgeInsets.all(12), child: Text('Vitesse')),
                  ),
                  IconButton(icon: const Icon(Icons.download), onPressed: _download),
                  IconButton(icon: const Icon(Icons.share), onPressed: () => Share.share('${widget.audio.title} ${widget.audio.url}')),
                ],
              ),
              const Text('Audio de démonstration', style: TextStyle(color: Colors.white54)),
            ],
          ),
        ),
      ),
    );
  }
}
