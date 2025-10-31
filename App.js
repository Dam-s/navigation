import * as React from 'react';
import { getFocusedRouteNameFromRoute, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Accueil from './Ecrans/Accueil';
import Page1 from './Ecrans/page1';
import Page2 from './Ecrans/page2';
import APropos from './Ecrans/APropos';

import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

function App() {
  return (
    
      <NavigationContainer>
      
      <Tab.Navigator
        screenOptions={({route}) => ({
          tabBarIcon:({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Accueil') {
              iconName = focused ? 'home' : 'home';
              // On peut changer la taille et la couleur
              size = focused ? 35:20
              color = focused ? 'red' : 'black';
            } else if (route.name === 'APropos') {
              iconName = focused ? 'information' : 'information';
              size = focused ? 35:20
              color = focused ? 'pink' : 'black';
            }  else if (route.name === 'Page1') {
              iconName = focused ? 'document-outline' : 'document-outline';
              size = focused ? 35:20
              color = focused ? 'purple' : 'black';
            }else if (route.name === 'Page2') {
              iconName = focused ? 'document-text' : 'document-text';
              size = focused ? 35:20
              color = focused ? 'yellow' : 'black';
            } 
            return <Ionicons name={iconName} size={size} color={color} />
          },

          // Changer de couleur du text de navigation
          tabBarActiveTintColor: 'tomato',
          tabBarInactiveTintColor : 'gray',

          // Couleur différente selon  le nom du Tab
          tabBarActiveTintColor:
              route.name === 'Accueil'
              ? 'blue'
              :route.name === 'APropos'
              ? 'red'
              :route.name === 'Page1'
              ? 'green'
              : 'orange',

          tabBarInactiveTintColor: 'gray',

          tabBarLabelStyle: {
            fontSize: 13,
            fontWeight: '600',
          },
        })}  
      >
          
        <Tab.Screen name="Accueil" component={Accueil} options={{ title:'Accueil'}} />
        <Tab.Screen name="APropos" component={APropos} options={{ title:'A Propos'}}/>
        <Tab.Screen name="Page1" component={Page1} options={{ title:'Page 1'}}/>
        <Tab.Screen name="Page2" component={Page2}/>
      </Tab.Navigator>
    </NavigationContainer>

    
    
  );
}

export default App;