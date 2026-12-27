import React from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';

const productions = [
  { id: 'caminhada', title: 'A Caminhada', type: 'Série baseada em fatos', detail: '5 episódios', symbol: '✦' },
  { id: 'reino', title: 'Reino Esquecido', type: 'História fictícia', detail: '3 episódios', symbol: '◇' },
  { id: 'roma', title: 'Roma Antiga', type: 'Documentário', detail: 'Em desenvolvimento', symbol: '⌂' },
];

export default function HomeScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={s.content}>
        <View style={s.top}>
          <View>
            <Text style={s.brand}>HSF <Text style={s.gold}>CREATOR AI</Text></Text>
            <Text style={s.tagline}>HISTORY • SERIES • FILMS</Text>
          </View>
          <Pressable style={s.profile} onPress={() => router.push('/account')}><Text style={s.profileText}>◎</Text></Pressable>
        </View>

        <View style={s.hero}>
          <Text style={s.eyebrow}>SEU ESTÚDIO CRIATIVO</Text>
          <Text style={s.heroTitle}>Sua próxima história começa aqui.</Text>
          <Text style={s.muted}>Crie documentários, séries e filmes com apoio de inteligência artificial.</Text>
          <Pressable style={s.primary} onPress={() => router.push('/create')}>
            <Text style={s.primaryText}>＋  Nova produção</Text>
          </Pressable>
        </View>

        <View style={s.sectionHeader}>
          <Text style={s.sectionTitle}>Produções feitas</Text>
          <Text style={s.mutedSmall}>{productions.length} projetos</Text>
        </View>
        {productions.map((p) => (
          <Pressable key={p.id} style={s.card} onPress={() => router.push({ pathname: '/production/[id]', params: { id: p.id } })}>
            <View style={s.poster}><Text style={s.posterSymbol}>{p.symbol}</Text></View>
            <View style={s.cardInfo}>
              <Text style={s.cardTitle}>{p.title}</Text>
              <Text style={s.mutedSmall}>{p.type}</Text>
              <Text style={s.cardDetail}>{p.detail}</Text>
            </View>
            <Text style={s.chevron}>›</Text>
          </Pressable>
        ))}
        <Text style={s.footer}>Protótipo inicial • Suas produções ficarão separadas.</Text>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen:{flex:1,backgroundColor:'#090A0D'}, content:{padding:22,paddingTop:58,paddingBottom:40},
  top:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:28},
  brand:{color:'#F4F1E9',fontSize:23,fontWeight:'900',letterSpacing:1},gold:{color:'#C9A45C'},
  tagline:{color:'#8C8B88',fontSize:9,letterSpacing:2,marginTop:4},
  profile:{width:42,height:42,borderRadius:21,borderWidth:1,borderColor:'#4A4438',alignItems:'center',justifyContent:'center'},
  profileText:{color:'#D8BD83',fontSize:24},
  hero:{backgroundColor:'#17181D',borderColor:'#38332A',borderWidth:1,borderRadius:20,padding:20,marginBottom:30},
  eyebrow:{color:'#C9A45C',fontSize:10,fontWeight:'800',letterSpacing:2,marginBottom:12},
  heroTitle:{color:'#F4F1E9',fontSize:27,fontWeight:'800',lineHeight:33,maxWidth:280},
  muted:{color:'#AAA9A5',fontSize:13,lineHeight:20,marginTop:10},
  primary:{backgroundColor:'#C9A45C',padding:14,borderRadius:12,alignItems:'center',marginTop:20},
  primaryText:{color:'#17130C',fontWeight:'800',fontSize:14},
  sectionHeader:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:13},
  sectionTitle:{color:'#F4F1E9',fontSize:19,fontWeight:'800'},mutedSmall:{color:'#888782',fontSize:11},
  card:{flexDirection:'row',alignItems:'center',backgroundColor:'#15161A',borderWidth:1,borderColor:'#292A2E',borderRadius:15,padding:12,marginBottom:10},
  poster:{width:58,height:64,borderRadius:10,backgroundColor:'#29251E',alignItems:'center',justifyContent:'center'},
  posterSymbol:{fontSize:28,color:'#D0AD6C'},cardInfo:{flex:1,marginLeft:13},
  cardTitle:{color:'#F4F1E9',fontSize:15,fontWeight:'800',marginBottom:4},
  cardDetail:{color:'#C9A45C',fontSize:11,marginTop:7},chevron:{color:'#8F8B82',fontSize:27,paddingHorizontal:6},
  footer:{color:'#66656A',fontSize:10,textAlign:'center',marginTop:22}
});
