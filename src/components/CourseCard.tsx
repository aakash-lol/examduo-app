import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, font } from '../theme';
import { Course } from '../data/courses';

export default function CourseCard({ course, onEnroll }: { course: Course; onEnroll: () => void }) {
  return (
    <View style={s.card}>
      <Image source={require('../../assets/course-icon.png')} style={s.icon} />
      <View style={s.body}>
        <Text style={s.title} numberOfLines={1}>{course.title}</Text>
        <View style={s.dateRow}>
          <Ionicons name="calendar-outline" size={13} color={colors.muted} />
          <Text style={s.date}>{course.dates}</Text>
        </View>
        <View style={s.priceRow}>
          <Text style={s.price}>{course.price}</Text>
          <Text style={s.mrp}>{course.mrp}</Text>
          <View style={s.badge}><Text style={s.badgeText}>{course.discount}</Text></View>
          <Pressable style={s.btn} onPress={onEnroll}>
            <Text style={s.btnText}>Enroll</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 14, marginBottom: 12, backgroundColor: colors.white },
  icon: { width: 76, height: 76, borderRadius: 16 },
  body: { flex: 1, marginLeft: 12 },
  title: { fontFamily: font.extra, fontSize: 14, color: colors.text },
  dateRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  date: { fontFamily: font.semi, fontSize: 12, color: colors.muted, marginLeft: 4 },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  price: { fontFamily: font.extra, fontSize: 16, color: colors.text },
  mrp: { fontFamily: font.semi, fontSize: 11, color: colors.muted, textDecorationLine: 'line-through', marginLeft: 5 },
  badge: { backgroundColor: colors.discountBg, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 3, marginLeft: 6 },
  badgeText: { fontFamily: font.extra, fontSize: 10, color: colors.discountText },
  btn: { marginLeft: 'auto', backgroundColor: colors.primary, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 6, borderBottomWidth: 3, borderBottomColor: colors.primaryDark },
  btnText: { fontFamily: font.extra, fontSize: 12, color: colors.white },
});
