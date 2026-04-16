import {Link} from "expo-router";
import { Text, View, Image, StyleSheet} from "react-native"
import { isatty } from "tty";

export default function Apresentacao(){
    return (
        <View style={Styles.container}>
        <Text style={Styles.title}>Sua infância e adolescência</Text>
        <Link href="/pagina 3"><Text style={Styles.SUBTITLE}>
         A infância de Justin Bieber foi simplese com{"\n"}
         dificuldades financeiras.{"\n"}
         Criado pela mãe, Pattie Mallette,{"\n"} 
         ele desde pequeno mostrou talento musical,{"\n"}
         aprendendo a tocar instrumentos sozinho.{"\n"}
         Seus vídeos cantando no YouTube chamaram{"\n"}
         atenção e levaram à sua descoberta por Scooter Braun,{"\n"}
         dando início à sua carreira.{"\n"}
         <Image source={require("../assets/images/justin.webp")}></Image>
        </Text></Link>
        
       </View>
      );
    
}

const Styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#610bc6",
      fontWeight: 'bold'
    },
  title: {fontSize:30,
    color: "black",
    fontFamily: "screen",
  },
  SUBTITLE:{
    fontSize:22,
  }
  })