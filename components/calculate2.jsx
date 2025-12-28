import React, { useState } from "react";
import { TouchableOpacity } from "react-native";
import { View, Text, Button } from "react-native";
import { StyleSheet } from "react-native";
import Butonn from "./butonn";

const Calculate2 = () => {
  const [count, setCount] = useState(0);

  return (
    <View >
      <View style={styles.sayac}>
        <Text style={styles.counter}>{count}</Text>
        <Butonn  title="Arttır 2" onPress={() => setCount(count + 2)} />
        <Butonn title="Azalt 2" onPress={() => setCount(count - 2)} />
        <Butonn title=" Sıfırla" onPress={() => setCount(0)} ></Butonn>
      </View>
    </View>
  );
};

export default Calculate2;

const styles = StyleSheet.create({
  counter:{
   fontSize:50,
   color: "#414833",
   textAlign: "center",
   padding:15,
  },
  sayac:{
    backgroundColor: "#C5979A",
    width: 400, height: 300,
    marginBottom:50,
    marginTop:10,
    borderRadius:10,
    alignItems:"center"
  },
    
  
});