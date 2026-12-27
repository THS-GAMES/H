import React from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function ProductionScreen() {
  const { id } = useLocalSearchParams<{id:string}>();
  const router = useRouter();
  const title = id === 'caminhada' ? 'A Caminhada' : id === 'reino' ? 'Reino Esquecido' : 'Roma Antiga';
  return (
    <ScrollView style={s.screen} contentContainerStyle={s.content}>
      <Pressable onPress={() => router.back()}><Text style={s.back}>‹  Produções feitas</Text></Pressable>
      <Text style={s.eyebrow}>ESPAÇO EXCLUSIVO DA PRODUÇÃO</Text>
      <Text style={s.title}>{title}</Text>
      <Text style={s.muted}>Personagens, episódios, referências e continuidade deste projeto ficam organizados aqui, separados das outras produções.</Text>
      <View style={s.panel}>
        <Text style={s.panelTitle}>Continuar produção</Text>
        <Text style={s.muted}>Adicione um novo episódio ou vídeo a esta série, mantendo o contexto e os personagens desta produção.</Text>
        <Pressable style={s.button} onPress={() => router.push({pathname:'/new-episode/[id]',params:{id}})}><Text style={s.buttonText}>＋  Criar novo episódio</Text></Pressable>
      </View>
      <View style={s.panel}>
        <Text style={s.panelTitle}>Personagens</Text>
        <Text style={s.muted}>Fichas permanentes, aparência, personalidade, voz, relações e evolução.</Text>
        <Pressable style={s.secondary} onPress={() => router.push({pathname:'/characters/[id]',params:{id}})}><Text style={s.secondaryText}>Ver fichas de personagens</Text></Pressable>
      </View>
      <View style={s.panel}>
        <Text style={s.panelTitle}>Episódios e vídeos</Text>
        <Text style={s.muted}>A lista de episódios será vinculada exclusivamente a esta produção.</Text>
      </View>
      <Text style={s.foot}>A memória persistente e o salvamento na nuvem serão conectados ao backend.</Text>
    </ScrollView>
  );
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:'#090A0D'},content:{padding:22,paddingTop:58,paddingBottom:40},back:{color:'#C9A45C',fontSize:14,marginBottom:28},eyebrow:{color:'#C9A45C',fontSize:10,letterSpacing:1.5,fontWeight:'800'},title:{color:'#F4F1E9',fontSize:30,fontWeight:'900',marginTop:8},muted:{color:'#AAA9A5',fontSize:13,lineHeight:20,marginTop:8},panel:{backgroundColor:'#17181D',borderColor:'#33343A',borderWidth:1,borderRadius:16,padding:17,marginTop:20},panelTitle:{color:'#F4F1E9',fontSize:17,fontWeight:'800'},button:{backgroundColor:'#C9A45C',padding:13,borderRadius:10,alignItems:'center',marginTop:16},buttonText:{color:'#17130C',fontWeight:'900'},secondary:{borderColor:'#C9A45C',borderWidth:1,padding:13,borderRadius:10,alignItems:'center',marginTop:16},secondaryText:{color:'#E6C98F',fontWeight:'700'},foot:{color:'#77767B',fontSize:11,lineHeight:17,marginTop:22}});
