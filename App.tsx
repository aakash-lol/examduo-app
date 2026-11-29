import React, { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Nunito_400Regular, Nunito_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold, Nunito_900Black } from '@expo-google-fonts/nunito';
import { useWifiAlert } from './src/hooks/useWifiAlert';
import HomeScreen from './src/screens/HomeScreen';
import WebViewScreen from './src/screens/WebViewScreen';
import Placeholder from './src/screens/Placeholder';
import BottomTabBar, { TabKey } from './src/components/BottomTabBar';

export default function App() {
  const [loaded] = useFonts({ Nunito_400Regular, Nunito_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold, Nunito_900Black });
  useWifiAlert();
  const [tab, setTab] = useState<TabKey>('Home');
  const [showWeb, setShowWeb] = useState(false);

  if (!loaded) return null;

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {showWeb ? (
        <WebViewScreen onBack={() => setShowWeb(false)} />
      ) : (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
          <View style={{ flex: 1 }}>
            {tab === 'Home' ? <HomeScreen onEnroll={() => setShowWeb(true)} /> : <Placeholder title={tab} />}
          </View>
          <BottomTabBar active={tab} onChange={setTab} />
        </SafeAreaView>
      )}
    </SafeAreaProvider>
  );
}
