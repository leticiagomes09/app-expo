import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={style.estilotexto}>Letícia Gomes gata e linda 🍇</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d3a1f5',
    alignItems: 'center',
    justifyContent: 'center',
  },

 
estilotexto: {
  color: 'black',
  fontSize: 20,
  fontWeight: 'bold',

},

});