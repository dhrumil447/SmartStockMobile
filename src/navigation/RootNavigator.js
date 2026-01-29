import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthContext } from '../context/AuthContext';

import CompanyCodeScreen from '../screens/CompanyCodeScreen';
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { auth } = useContext(AuthContext);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!auth ? (
          <>
            <Stack.Screen
              name="CompanyCode"
              component={CompanyCodeScreen}
              options={{ title: 'Company Code' }}
            />
            <Stack.Screen
              name="Login"
              component={LoginScreen}
              options={{ title: 'Login' }}
            />
          </>
        ) : (
          <Stack.Screen
            name="Dashboard"
            component={DashboardScreen}
            options={{ headerShown: false }}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
