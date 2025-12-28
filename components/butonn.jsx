import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { TouchableOpacity } from "react-native";

const Butonn = (props) => {
  return (
    <View>
      <TouchableOpacity onPress={props.onPress} style={styles.butonstil}>
        <Text style={styles.butontext}>
          {props.title}
        </Text>
      </TouchableOpacity>
    </View>
);
};

export default Butonn;

const styles = StyleSheet.create({



  butonstil:{
    width:350,
    padding:5,
    backgroundColor: "#FAEDCD",
    borderRadius:20,
    margin:8
    },

  butontext:{ 
    color: "#6B705C",
    textAlign: "center", 
    fontSize: 28 }
  
});