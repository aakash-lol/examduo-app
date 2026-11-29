import React from 'react';
import { Text, View } from 'react-native';
import { colors, font } from '../theme';

export default function Placeholder({ title }: { title: string }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: font.extra, fontSize: 20, color: colors.text }}>{title}</Text>
      <Text style={{ fontFamily: font.regular, color: colors.muted, marginTop: 6 }}>Coming soon</Text>
    </View>
  );
}
