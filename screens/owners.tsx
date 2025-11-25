import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function ProprietariosScreens() {
  return (
    <View style={styles.container}>
      <Text>Owners</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d5d5d5ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
