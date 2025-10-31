import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Accueil from './Ecrans/Accueil';
import Page1 from './Ecrans/page1';
import Page2 from './Ecrans/page2';
import APropos from './Ecrans/APropos';

const Stack = createNativeStackNavigator();

export default function App() {
  return (

      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name='Accueil' component={Accueil} options={{ title: 'Accueil' }}/>
          <Stack.Screen name='APropos' component={APropos} options={{ title: 'A Propos' }}/>
          <Stack.Screen name='Page1' component={Page1} options={{ title: 'Page 1' }}/>
          <Stack.Screen name='Page2' component={Page2} options={{ title: 'Page 2' }}/>
        </Stack.Navigator>
      </NavigationContainer>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
