import {Link} from "expo-router";
import { Text, View, Image, StyleSheet} from "react-native"
export default function Musicas(){

   return (
    <View style={Styles.container}>
    <Text style={Styles.title}>Principais E Melhores Musicas</Text>
    <Text style={Styles.title}>Justin Bieber</Text>
    <Text style={Styles.title}>-Sorry{"\n"}
    -Flatline{"\n"}
    -Beauty and A Beat{"\n"}
    -2 Much{"\n"}
    -Swag{"\n"}
    -I`m the One</Text>
    <Image source={require("../assets/images/justin3.jpg")}></Image>
    <Link href="/pagina 4"><Text>Próx</Text></Link>
   </View>
  );

}

const Styles = StyleSheet.create({
container: {
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#610bc6"
},
title: {fontSize:40,
color: "black"
}
})