import React, { useEffect } from 'react';
import { ActivityIndicator, BackHandler, Pressable, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function WebViewScreen({ onBack }: { onBack: () => void }) {
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack();
      return true;
    });
    return () => sub.remove();
  }, [onBack]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 12 }}>
        <Pressable onPress={onBack} hitSlop={10} style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="arrow-back" size={24} color="#111" />
          <Text style={{ marginLeft: 8, fontSize: 16, fontWeight: '600' }}>Back</Text>
        </Pressable>
      </View>
      <WebView
        source={{ uri: 'https://examduo.ai/cat/practice' }}
        startInLoadingState
        renderLoading={() => <ActivityIndicator style={{ flex: 1 }} size="large" />}
      />
    </SafeAreaView>
  );
}
