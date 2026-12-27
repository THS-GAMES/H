import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function AccountScreen() {
  const router = useRouter();
  return <View style={s.screen}>
    <Pressable onPress={()=>router.back()}><Text style={s.back}>‹  Voltar</Text></Pressable>
    <Text style={s.title}>Sua conta</Text>
    <Text style={s.muted}>Entre ou crie uma conta para manter suas produções sincronizadas entre dispositivos.</Text>
    <View style={s.panel}><Text style={s.panelTitle}>Conta e sincronização</Text><Text style={s.muted}>Login, recuperação de conta e salvamento na nuvem serão conectados em uma próxima etapa.</Text></View>
    <Text style={s.warning}>Não coloque senhas, códigos privados ou chaves de API no aplicativo ou no GitHub.</Text>
  </View>;
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:'#090A0D',padding:22,paddingTop:58},back:{color:'#C9A45C',marginBottom:25},title:{color:'#F4F1E9',fontSize:29,fontWeight:'900'},muted:{color:'#AAA9A5',fontSize:13,lineHeight:20,marginTop:10},panel:{backgroundColor:'#17181D',borderWidth:1,borderColor:'#33343A',borderRadius:15,padding:17,marginTop:25},panelTitle:{color:'#F4F1E9',fontWeight:'800',fontSize:16},warning:{color:'#C9A45C',fontSize:12,lineHeight:18,marginTop:24}});
