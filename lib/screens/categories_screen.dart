import 'package:flutter/material.dart';
import '../data/demo_data.dart';
import 'audio_list_screen.dart';
class CategoriesScreen extends StatelessWidget{const CategoriesScreen({super.key});@override Widget build(BuildContext c)=>Scaffold(appBar:AppBar(title:const Text('Catégories')),body:ListView(children:cats.map((x)=>ListTile(title:Text(x),trailing:const Icon(Icons.chevron_right),onTap:()=>Navigator.push(c,MaterialPageRoute(builder:(_)=>AudioListScreen(category:x))))).toList()));}}
