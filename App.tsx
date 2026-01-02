import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/HomeScreen';
import AppScreen from './src/AppScreen';

const config = {
  screens: {
    AppScreen: 'appscreen/:sort',
    HomeScreen: 'homescreen',
  },
};

const linking = {
  prefixes: ['deeplink://'],
  config,
};

const App = () => {
  const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator>
        <Stack.Screen name="AppScreen" component={AppScreen} />
        <Stack.Screen name="HomeScreen" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
