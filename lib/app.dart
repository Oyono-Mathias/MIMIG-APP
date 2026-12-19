import 'package:flutter/material.dart';
import 'screens/home_screen.dart';
import 'screens/categories_screen.dart';
import 'screens/guides_screen.dart';
import 'screens/about_screen.dart';
import 'screens/favorites_screen.dart';
import 'screens/downloads_screen.dart';
const gold=Color(0xFFD4AF37);
class MimigApp extends StatelessWidget{const MimigApp({super.key});@override Widget build(BuildContext c)=>MaterialApp(title:'MIMIG',debugShowCheckedModeBanner:false,theme:ThemeData(useMaterial3:true,colorScheme:ColorScheme.fromSeed(seedColor:gold,brightness:Brightness.dark),scaffoldBackgroundColor:const Color(0xFF101010)),home:const Shell());}
class Shell extends StatefulWidget{const Shell({super.key});@override State<Shell> createState()=>_ShellState();}
class _ShellState extends State<Shell>{int i=0;final pages=const [HomeScreen(),CategoriesScreen(),GuidesScreen(),FavoritesScreen(),DownloadsScreen(),AboutScreen()];@override Widget build(BuildContext c)=>Scaffold(body:IndexedStack(index:i,children:pages),bottomNavigationBar:NavigationBar(selectedIndex:i,onDestinationSelected:(v)=>setState(()=>i=v),destinations:const [NavigationDestination(icon:Icon(Icons.home),label:'Accueil'),NavigationDestination(icon:Icon(Icons.grid_view),label:'Catégories'),NavigationDestination(icon:Icon(Icons.menu_book),label:'Guides'),NavigationDestination(icon:Icon(Icons.favorite_border),label:'Favoris'),NavigationDestination(icon:Icon(Icons.download),label:'Hors ligne'),NavigationDestination(icon:Icon(Icons.info),label:'À propos') ]));}
