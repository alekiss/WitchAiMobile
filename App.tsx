import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigation from './src/navigation/TabNavigation';
import WelcomeScreen from './src/screens/WelcomeScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* A primeira tela aqui é a que abre primeiro */}
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        
        {/* A navegação por Tabs agora é uma rota dentro da Pilha */}
        <Stack.Screen name="MainTabs" component={TabNavigation} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}