import React, { useState } from "react";
import { TouchableOpacity } from "react-native";
import { View, Text, Button } from "react-native";
import { StyleSheet } from "react-native";
import Butonn from "./butonn";

const Calculate = () => {
  const [count, setCount] = useState(0);

  return (
    <View >
      <View style={styles.sayac}>
        <Text style={styles.counter}>{count}</Text>
        <Butonn  title="Arttır" onPress={() => setCount(count + 1)} />
        <Butonn title="Azalt" onPress={() => setCount(count - 1)} />
        <Butonn title=" Sıfırla" onPress={() => setCount(0)} ></Butonn>
      </View>
    </View>
  );
};

export default Calculate;

const styles = StyleSheet.create({
  counter:{
   fontSize:50,
   color: "#414833",
   textAlign: "center",
   padding:15,
  },
  sayac:{
    backgroundColor: "#CCD5AE",
    width: 400, height: 300,
    marginBottom:50,
    marginTop:10,
    borderRadius:10,
    alignItems:"center"
  },
    
  
});