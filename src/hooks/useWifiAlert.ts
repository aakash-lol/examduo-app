import { useEffect, useRef } from 'react';
import { Alert } from 'react-native';
import NetInfo from '@react-native-community/netinfo';

export function useWifiAlert() {
  const prev = useRef<boolean | null>(null);

  useEffect(() => {
    const unsub = NetInfo.addEventListener((state) => {
      const onWifi = state.type === 'wifi' && !!state.isConnected;
      if (prev.current !== null && prev.current !== onWifi) {
        Alert.alert(onWifi ? 'Connected to Wi-Fi Network' : 'Not Connected to Wi-Fi Network');
      }
      prev.current = onWifi;
    });
    return unsub;
  }, []);
}
