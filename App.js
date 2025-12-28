import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Calculate from './components/calculate';
import Calculate2 from './components/calculate2';

export default function App() {
  return (
    <View style={styles.container}>

      <Text style={styles.text}>Sayaç-1</Text>
      <Calculate></Calculate> 
      <Text style={styles.text}>Sayaç-2</Text>
      <Calculate2></Calculate2>
     
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({

  text: {
      fontSize:30,
      bacgroundColor:"#DDBEA9",
      color:'#6B705C', 
      fontWeight: 'bold',
      textalign:"center",
  },
  container: {
    flex: 1,
    backgroundColor: '#fefae0',
    alignItems: 'center',
    justifyContent: 'center',
    
  },
});
