import { Text, View, Image, StyleSheet } from "react-native";
import {Link} from "expo-router"
export default function Index() {
  return (
    <View style={styles.container}>
    <Text style={styles.title}>Apresentação do maior astro
     pop da Terra{"\n"} (Justin Bieber)</Text>
    <Link href="/pagina 2"><Text>próximo</Text></Link>
    <Image source={require("../assets/images/justin 2.avif")}></Image>
   </View>
  );
}
const styles = StyleSheet.create({
  container: {
    fontSize:9,
    justifyContent:"center",
    alignItems: "center",
    backgroundColor: "#610bc6",
    flex:1,
    whidth:'100%'

  
  },
title: {fontSize:40,
  color: "black",
  fontFamily: "screen",
  },
  SUBTITLE:{
    fontSize:22,
  }
  })