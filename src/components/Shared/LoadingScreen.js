import { View, Text } from 'react-native'
import {ActivityIndicator} from 'react-native'
import { StyleSheet } from 'react-native'

export const LoadingScreen = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={"large"} color="#3674B5"  />
      <Text style={styles.text}>Cargando</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3674B5',
    opacity: 0.7
  }

})

