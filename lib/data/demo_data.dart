class AudioItem {
  final String title;
  final String category;
  final String url;
  final String imageUrl;
  final String durationLabel;

  const AudioItem(
    this.title,
    this.category,
    this.url, {
    required this.imageUrl,
    required this.durationLabel,
  });
}

const cats = <String>[
  'Enseignements',
  'Louange et Adoration',
  'Jeûne et Prière',
  'Communion',
  'Témoignages',
];

const audios = <AudioItem>[
  AudioItem(
    'Marcher dans la foi',
    'Enseignements',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=480&auto=format&fit=crop',
    durationLabel: '≈ 06:13',
  ),
  AudioItem(
    'Un cœur reconnaissant',
    'Louange et Adoration',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=480&auto=format&fit=crop',
    durationLabel: '≈ 05:40',
  ),
  AudioItem(
    'La puissance de la prière',
    'Jeûne et Prière',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    imageUrl: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=480&auto=format&fit=crop',
    durationLabel: '≈ 07:05',
  ),
  AudioItem(
    'Grandir dans la communion',
    'Communion',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    imageUrl: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=480&auto=format&fit=crop',
    durationLabel: '≈ 06:30',
  ),
  AudioItem(
    'Dieu agit encore',
    'Témoignages',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    imageUrl: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=480&auto=format&fit=crop',
    durationLabel: '≈ 04:55',
  ),
];
