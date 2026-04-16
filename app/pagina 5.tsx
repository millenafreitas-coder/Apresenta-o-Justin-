import {Link} from "expo-router";
import { Text, View, Image, StyleSheet} from "react-native"
export default function Beleza (){

   return (
    <View style={Styles.container}>
    <Text style={Styles.title}>Paternidade</Text>
    <Text style={Styles.title}> Aos 30 anos Justin teve seu{"\n"}
     primeiro filho,{"\n"}
    Jack Blues, com Hailey. {"\n"}
    Até então, ele é seu único.</Text>
    <Image source={require("../assets/images/patern.jpg")}></Image>
    <Link href="/pagina 5"><Text>fim!</Text></Link>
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
title: {fontSize:39,
color: "black",
 fontFamily: "screen",
},

SUBTITLE:{
  fontSize:32,
}
})