import {Link} from "expo-router";
import { Text, View, Image, StyleSheet} from "react-native"

export default function Shows(){

   return (
    <View style={Styles.container}>
    <Text style={Styles.title}>Seu casamento</Text>
    <Link href="/pagina 5"><Text style={Styles.SUBTITLE}>
    Jusntin se casou aos 24 anos {"\n"}
    a modelo e influenciadora{"\n"}
    Hailey Baldwin em 2019 com{"\n"}
    uma comemoração mais intimista na Carolina do Sul {"\n"}
    {"\n"}
    {"\n"}
    Próx</Text>
    <Image source={require("../assets/images/casamento.webp")}></Image>
    </Link>
   </View>
  )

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
},
SUBTITLE:{
  fontSize:22,
}
})