import React, { useState } from 'react';
import { ScrollView, View, Text, Pressable, TextInput, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

const types = ['Documentário e fatos reais','Série baseada em histórias reais','História fictícia','Filme original'];
const modes = ['Faz tudo automaticamente','Pesquisa e roteiro','Produção cinematográfica'];
const languages = ['Português (Brasil)','Português (Portugal)','Inglês','Espanhol'];
const durations = ['10 min','20 min','30 min','45 min','1 hora','2 horas','3 horas'];

export default function CreateScreen() {
  const router = useRouter();
  const [title,setTitle] = useState('');
  const [type,setType] = useState(types[0]);
  const [mode,setMode] = useState(modes[0]);
  const [language,setLanguage] = useState(languages[0]);
  const [duration,setDuration] = useState(durations[4]);
  const [idea,setIdea] = useState('');
  const [fictionFlow,setFictionFlow] = useState('A IA cria a história do zero');
  return (
    <ScrollView style={s.screen} contentContainerStyle={s.content}>
      <Pressable onPress={() => router.back()}><Text style={s.back}>‹  Voltar</Text></Pressable>
      <Text style={s.title}>Nova produção</Text>
      <Text style={s.subtitle}>Configure seu próximo projeto.</Text>
      <Text style={s.label}>NOME DA PRODUÇÃO</Text>
      <TextInput value={title} onChangeText={setTitle} placeholder="Digite o nome" placeholderTextColor="#777" style={s.input}/>
      <Text style={s.label}>TIPO DE PRODUÇÃO</Text>
      {types.map(x => <Choice key={x} label={x} selected={type===x} onPress={() => setType(x)}/>)}
      <Text style={s.label}>MODO DE CRIAÇÃO</Text>
      {modes.map(x => <Choice key={x} label={x} selected={mode===x} onPress={() => setMode(x)}/>)}
      {type==='História fictícia' && <>
        <Text style={s.label}>COMO DESEJA CRIAR?</Text>
        {['A IA cria a história do zero','Desenvolver uma ideia minha'].map(x => <Choice key={x} label={x} selected={fictionFlow===x} onPress={() => setFictionFlow(x)}/>)}
        <TextInput value={idea} onChangeText={setIdea} placeholder="Conte sua ideia (opcional)" placeholderTextColor="#777" multiline style={[s.input,{height:90,textAlignVertical:'top'}]}/>
      </>}
      <Text style={s.label}>IDIOMA</Text>
      {languages.map(x => <Choice key={x} label={x} selected={language===x} onPress={() => setLanguage(x)}/>)}
      <Text style={s.label}>DURAÇÃO DESEJADA</Text>
      <View style={s.wrap}>{durations.map(x => <Pressable key={x} onPress={() => setDuration(x)} style={[s.chip,duration===x&&s.chipOn]}><Text style={[s.chipText,duration===x&&s.chipTextOn]}>{x}</Text></Pressable>)}</View>
      <Pressable style={s.button} onPress={() => router.replace('/')}>
        <Text style={s.buttonText}>Salvar configuração do projeto</Text>
      </Pressable>
      <Text style={s.note}>Protótipo: a configuração ainda não é enviada a um serviço de geração. A integração de IA será adicionada em uma próxima etapa.</Text>
    </ScrollView>
  );
}
function Choice({label,selected,onPress}:{label:string;selected:boolean;onPress:()=>void}) {
  return <Pressable onPress={onPress} style={[s.choice,selected&&s.choiceOn]}><Text style={[s.choiceText,selected&&s.choiceTextOn]}>{selected?'●':'○'}  {label}</Text></Pressable>;
}
const s=StyleSheet.create({
 screen:{flex:1,backgroundColor:'#090A0D'},content:{padding:22,paddingTop:58,paddingBottom:45},
 back:{color:'#C9A45C',fontSize:15,marginBottom:22},title:{color:'#F4F1E9',fontSize:29,fontWeight:'900'},
 subtitle:{color:'#AAA9A5',marginTop:6,marginBottom:25},label:{color:'#C9A45C',fontSize:10,fontWeight:'800',letterSpacing:1.5,marginTop:22,marginBottom:10},
 input:{backgroundColor:'#17181D',borderColor:'#38393E',borderWidth:1,borderRadius:11,padding:14,color:'#F4F1E9'},
 choice:{padding:14,borderRadius:11,borderWidth:1,borderColor:'#303137',marginBottom:8,backgroundColor:'#141519'},
 choiceOn:{borderColor:'#C9A45C',backgroundColor:'#211E18'},choiceText:{color:'#B8B7B2',fontSize:13},choiceTextOn:{color:'#F2D49B'},
 wrap:{flexDirection:'row',flexWrap:'wrap',gap:8},chip:{paddingVertical:10,paddingHorizontal:13,borderRadius:20,backgroundColor:'#191A1F',borderWidth:1,borderColor:'#34353A'},
 chipOn:{backgroundColor:'#C9A45C',borderColor:'#C9A45C'},chipText:{color:'#C4C2BD',fontSize:12},chipTextOn:{color:'#17130C',fontWeight:'800'},
 button:{backgroundColor:'#C9A45C',padding:16,borderRadius:12,alignItems:'center',marginTop:28},buttonText:{color:'#17130C',fontWeight:'900'},
 note:{color:'#77767B',fontSize:11,lineHeight:17,marginTop:13}
});
