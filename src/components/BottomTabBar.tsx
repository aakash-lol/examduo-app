import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, font } from '../theme';

export type TabKey = 'Home' | 'My Courses' | 'Scoreboard' | 'Community' | 'Profile';

const tabs: { key: TabKey; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'Home', icon: 'home-outline' },
  { key: 'My Courses', icon: 'document-text-outline' },
  { key: 'Scoreboard', icon: 'trophy-outline' },
  { key: 'Community', icon: 'people-outline' },
  { key: 'Profile', icon: 'person-outline' },
];

export default function BottomTabBar({ active, onChange }: { active: TabKey; onChange: (t: TabKey) => void }) {
  return (
    <View style={s.bar}>
      {tabs.map((t) => {
        const on = t.key === active;
        return (
          <Pressable key={t.key} style={s.item} onPress={() => onChange(t.key)}>
            <View style={[s.iconWrap, on && s.iconWrapOn]}>
              <Ionicons name={t.icon} size={22} color={on ? colors.primary : colors.text} />
            </View>
            <Text style={[s.label, on && { color: colors.primary, fontFamily: font.extra }]}>{t.key}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  bar: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 8, marginBottom: 8, paddingHorizontal: 8, paddingVertical: 8, borderWidth: 1, borderColor: colors.border, borderRadius: 18, backgroundColor: colors.white },
  item: { flex: 1, alignItems: 'center' },
  iconWrap: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  iconWrapOn: { backgroundColor: '#CFE6F8' },
  label: { fontFamily: font.semi, fontSize: 11, color: colors.text, marginTop: 4 },
});
