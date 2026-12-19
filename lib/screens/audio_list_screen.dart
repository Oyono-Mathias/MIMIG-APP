import 'package:flutter/material.dart';
import '../data/demo_data.dart';
import 'player_screen.dart';
class AudioListScreen extends StatefulWidget{final String category;const AudioListScreen({super.key,required this.category});@override State<AudioListScreen> createState()=>_AudioListState();}
class _AudioListState extends State<AudioListScreen>{String q='';@override Widget build(BuildContext c){final list=audios.where((a)=>a.category==widget.category&&a.title.toLowerCase().contains(q.toLowerCase())).toList();return Scaffold(appBar:AppBar(title:Text(widget.category)),body:Column(children:[Padding(padding:const EdgeInsets.all(12),child:TextField(decoration:const InputDecoration(prefixIcon:Icon(Icons.search),hintText:'Rechercher'),onChanged:(v)=>setState(()=>q=v))),Expanded(child:ListView(children:list.map((a)=>ListTile(title:Text(a.title),leading:const Icon(Icons.play_circle),onTap:()=>Navigator.push(c,MaterialPageRoute(builder:(_)=>PlayerScreen(audio:a))))).toList()))]));}}
