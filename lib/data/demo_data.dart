class AudioItem {
  final String title;
  final String category;
  final String url;
  const AudioItem(this.title, this.category, this.url);
}

const cats = <String>[
  'Enseignements',
  'Louange et Adoration',
  'Jeûne et Prière',
  'Communion',
  'Témoignages',
];

const audios = <AudioItem>[
  AudioItem('Marcher dans la foi', 'Enseignements', 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'),
  AudioItem('Un cœur reconnaissant', 'Louange et Adoration', 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'),
  AudioItem('La puissance de la prière', 'Jeûne et Prière', 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'),
  AudioItem('Grandir dans la communion', 'Communion', 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'),
  AudioItem('Dieu agit encore', 'Témoignages', 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3'),
];
