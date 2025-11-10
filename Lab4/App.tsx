/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider } from 'react-redux';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import Contacts from './src/Contact';
import FavoriteContacts from './src/FavouriteContacts';
import ContactDetail from './src/ContactDetail';
import store from './src/Store';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function ContactsTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen 
        name="AllContacts" 
        component={Contacts} 
        options={{ title: 'All Contacts' }}
      />
      <Tab.Screen 
        name="Favorites" 
        component={FavoriteContacts} 
        options={{ title: 'Favorites' }}
      />
    </Tab.Navigator>
  );
}

function App() {
  const isDarkMode = false;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Provider store={store}>
          <NavigationContainer>
            <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
            <Stack.Navigator>
              <Stack.Screen 
                name="Main" 
                component={ContactsTabs} 
                options={{ headerShown: false }}
              />
              <Stack.Screen 
                name="ContactDetail" 
                component={ContactDetail}
                options={{ title: 'Contact Details' }}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </Provider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
