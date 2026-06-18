import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { ContentProvider } from './src/context/ContentContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <ContentProvider>
          <StatusBar style="light" />
          <RootNavigator />
        </ContentProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
