import React, { useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, font } from '../theme';
import { courses, filters, toppers, years } from '../data/courses';
import CourseCard from '../components/CourseCard';

export default function HomeScreen({ onEnroll }: { onEnroll: () => void }) {
  const [filter, setFilter] = useState('All');
  const [exam, setExam] = useState<'JEE Main' | 'JEE Advanced'>('JEE Main');
  const [year, setYear] = useState('2026');

  const list = filter === 'All' ? courses : courses.filter((c) => c.exam === filter);

  return (
    <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
      <View style={s.header}>
        {/* <Image source={require('../../assets/avatar.png')} style={s.avatar} /> */}
        <View style={s.avatarRing}>
  <Image source={require('../../assets/avatar.png')} style={s.avatar} />
</View>
        <View style={{ marginLeft: 12, flex: 1 }}>
          <Text style={s.hi}>Hi, Harsh</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={s.target}>JEE Main · Target 2027</Text>
            <Ionicons name="chevron-down" size={14} color={colors.primary} style={{ marginLeft: 4 }} />
          </View>
        </View>
        {/* <Ionicons name="cart-outline" size={24} color={colors.text} style={{ marginRight: 20 }} />
        <Ionicons name="notifications-outline" size={22} color={colors.text} /> */}
        <Pressable
  onPress={() => Alert.alert('Cart', 'Your cart is empty')}
  hitSlop={12}
  style={({ pressed }) => ({ marginRight: 20, opacity: pressed ? 0.5 : 1 })}
>
  <Ionicons name="cart-outline" size={24} color={colors.text} />
</Pressable>
<Pressable
  onPress={() => Alert.alert('Notifications', 'No new notifications')}
  hitSlop={12}
  style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}
>
  <Ionicons name="notifications-outline" size={22} color={colors.text} />
</Pressable>
      </View>

      <View style={s.search}>
        <Ionicons name="search-outline" size={18} color={colors.muted} />
        <TextInput placeholder="Search courses, test series" placeholderTextColor={colors.muted} style={s.searchInput} />
      </View>

      <LinearGradient colors={['#2D7CC4', '#4A9BE0']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.banner}>
        <Image source={require('../../assets/banner-kid.png')} style={s.bannerKid} resizeMode="contain" />
        <Text style={s.bannerTag}>TEST SERIES  ·  Target JEE Main 2027</Text>
        <Text style={s.bannerTitle}>UTS-I Ultimate Test Series</Text>
        <Text style={s.bannerPrice}>Starting at ₹999</Text>
        <Text style={s.bannerStarts}>Starts Nov 1st 2026</Text>
        <Pressable style={s.bannerBtn} onPress={onEnroll}>
          <Text style={s.bannerBtnText}>Enroll</Text>
        </Pressable>
      </LinearGradient>
      <View style={s.dots}>
        <View style={[s.dot, { width: 18, backgroundColor: colors.primary }]} />
        <View style={s.dot} />
        <View style={s.dot} />
      </View>

      <Text style={s.section}>Recommended for you</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14 }}>
        {filters.map((f) => {
          const on = f === filter;
          return (
            <Pressable key={f} onPress={() => setFilter(f)} style={[s.chip, on && s.chipOn]}>
              <Text style={[s.chipText, on && { color: colors.primary }]}>{f}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
      {list.map((c) => (
        <CourseCard key={c.id} course={c} onEnroll={onEnroll} />
      ))}

      <Text style={[s.section, { marginTop: 18 }]}>Our selections</Text>
      <View style={s.selCard}>
        <View style={s.toggle}>
          {(['JEE Main', 'JEE Advanced'] as const).map((e) => (
            <Pressable key={e} onPress={() => setExam(e)} style={[s.toggleItem, exam === e && s.toggleOn]}>
              <Text style={[s.toggleText, exam === e && { color: colors.primary }]}>{e}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={s.big}>2004</Text>
        <Text style={s.bigSub}>selections in 2026</Text>
        <Text style={s.bigNote}>All ranks under AIR 25,000</Text>
        <View style={s.years}>
          {years.map((y) => (
            <Pressable key={y} onPress={() => setYear(y)} style={[s.year, year === y && s.chipOn]}>
              <Text style={[s.yearText, year === y && { color: colors.primary }]}>{y}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 14 }}>
        {toppers.map((t) => (
          <View key={t.id} style={s.topper}>
            {t.photo ? (
              <Image source={t.photo} style={s.topperImg} />
            ) : (
              <View style={[s.topperImg, s.initials]}>
                <Text style={s.initialsText}>{t.name.split(' ').map((w) => w[0]).join('')}</Text>
              </View>
            )}
            <View style={{ marginLeft: 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={s.topperName}>{t.name}</Text>
                <View style={s.rank}><Text style={s.rankText}>{t.rank}</Text></View>
              </View>
              <Text style={s.topperExam}>{t.exam}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </ScrollView>
  );
}

const s = StyleSheet.create({
avatarRing: { width: 44, height: 44, borderRadius: 22, borderWidth: 1.5, borderColor: '#DADADA', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
avatar: { width: 44, height: 44 },
  content: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },

  hi: { fontFamily: font.extra, fontSize: 16, color: colors.text },
  target: { fontFamily: font.extra, fontSize: 13, color: colors.primary },
  search: { flexDirection: 'row', alignItems: 'center', height: 42, borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, paddingHorizontal: 12, marginBottom: 18 },
  searchInput: { flex: 1, marginLeft: 8, fontFamily: font.regular, fontSize: 14, color: colors.text, padding: 0 },
  banner: { height: 214, borderRadius: 14, padding: 18, overflow: 'hidden' },
  bannerKid: { position: 'absolute', right: 0, bottom: 0, width: 150, height: 150 },
  bannerTag: { fontFamily: font.semi, fontSize: 12, color: colors.white },
  bannerTitle: { fontFamily: font.black, fontSize: 20, color: colors.white, marginTop: 8 },
  bannerPrice: { fontFamily: font.extra, fontSize: 19, color: colors.white, marginTop: 18 },
  bannerStarts: { fontFamily: font.regular, fontSize: 11, color: colors.white },
  bannerBtn: { position: 'absolute', left: 18, bottom: 16, backgroundColor: colors.white, borderRadius: 20, paddingHorizontal: 20, paddingVertical: 8 },
  bannerBtnText: { fontFamily: font.extra, fontSize: 14, color: colors.primary },
  dots: { flexDirection: 'row', justifyContent: 'center', marginTop: 10, marginBottom: 22 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#D5D5D5', marginHorizontal: 3 },
  section: { fontFamily: font.extra, fontSize: 18, color: colors.text, marginBottom: 12 },
  chip: { borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 9, marginRight: 8 },
  chipOn: { backgroundColor: colors.primaryLight, borderColor: colors.primary },
  chipText: { fontFamily: font.bold, fontSize: 13, color: colors.text },
  selCard: { borderWidth: 1, borderColor: colors.border, borderRadius: 16, padding: 14, alignItems: 'center' },
  toggle: { flexDirection: 'row', backgroundColor: '#EDEDED', borderRadius: 10, padding: 2, alignSelf: 'stretch' },
  toggleItem: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 8 },
  toggleOn: { backgroundColor: '#DCEEFB' },
  toggleText: { fontFamily: font.extra, fontSize: 14, color: '#555' },
  big: { fontFamily: font.black, fontSize: 52, color: colors.text, marginTop: 10 },
  bigSub: { fontFamily: font.extra, fontSize: 16, color: colors.text, marginTop: -4 },
  bigNote: { fontFamily: font.regular, fontSize: 12, color: colors.muted, marginTop: 4 },
  years: { flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'stretch', marginTop: 14 },
  year: { borderWidth: 1, borderColor: colors.border, borderRadius: 8, paddingHorizontal: 9, paddingVertical: 7 },
  yearText: { fontFamily: font.bold, fontSize: 12, color: colors.text },
  topper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5FAFE', borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 10, marginRight: 10 },
  topperImg: { width: 38, height: 38, borderRadius: 8 },
  initials: { backgroundColor: '#DCEEFB', alignItems: 'center', justifyContent: 'center' },
  initialsText: { fontFamily: font.extra, color: colors.primary },
  topperName: { fontFamily: font.extra, fontSize: 12, color: colors.text },
  topperExam: { fontFamily: font.regular, fontSize: 11, color: colors.muted, marginTop: 2 },
  rank: { backgroundColor: '#DCEEFB', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, marginLeft: 12 },
  rankText: { fontFamily: font.extra, fontSize: 11, color: colors.primary },
});
