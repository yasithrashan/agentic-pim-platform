import { StyleSheet, Text, View } from 'react-native';

import { InterFonts, WelcomeColors } from './palette';

export const ILLUSTRATION_WIDTH = 318;
export const ILLUSTRATION_HEIGHT = 288;

/** Decorative: a date found in an email becomes a calendar entry. */
export function EmailToCalendar({ scale = 1 }: { scale?: number }) {
  return (
    <View
      aria-hidden
      style={{ width: ILLUSTRATION_WIDTH * scale, height: ILLUSTRATION_HEIGHT * scale }}>
      <View style={[styles.canvas, { transform: [{ scale }] }]}>
        <View style={styles.email}>
          <Text allowFontScaling={false} style={styles.sender}>
            Sports Council
          </Text>
          <View style={[styles.line, { top: 55, width: 230 }]} />
          <View style={[styles.line, { top: 74, width: 170 }]} />
          <View style={styles.highlight}>
            <Text allowFontScaling={false} style={styles.highlightText}>
              22nd January
            </Text>
          </View>
          <View style={[styles.line, { top: 133, width: 230 }]} />
          <View style={[styles.line, { top: 152, width: 106 }]} />
        </View>

        <View style={styles.calendar}>
          <Text allowFontScaling={false} style={styles.month}>
            January
          </Text>
          <Text allowFontScaling={false} style={styles.day}>
            22
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    width: ILLUSTRATION_WIDTH,
    height: ILLUSTRATION_HEIGHT,
    transformOrigin: 'top left',
  },
  email: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 270,
    height: 181,
    borderRadius: 22,
    backgroundColor: WelcomeColors.surface,
    boxShadow: '0px 8px 30px rgba(0, 0, 0, 0.08)',
  },
  sender: {
    position: 'absolute',
    top: 20,
    left: 20,
    fontFamily: InterFonts.semiBold,
    fontSize: 15,
    lineHeight: 20,
    color: WelcomeColors.text,
  },
  line: {
    position: 'absolute',
    left: 20,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: WelcomeColors.placeholder,
  },
  highlight: {
    position: 'absolute',
    top: 96,
    left: 13,
    height: 25,
    paddingHorizontal: 7,
    justifyContent: 'center',
    borderRadius: 6,
    backgroundColor: WelcomeColors.accentSoft,
  },
  highlightText: {
    fontFamily: InterFonts.semiBold,
    fontSize: 15,
    lineHeight: 20,
    color: WelcomeColors.accent,
  },
  calendar: {
    position: 'absolute',
    top: 132,
    left: 170,
    width: 148,
    height: 156,
    borderRadius: 30,
    alignItems: 'center',
    paddingTop: 20,
    backgroundColor: WelcomeColors.surface,
    boxShadow: '0px 12px 40px rgba(0, 0, 0, 0.14)',
  },
  month: {
    fontFamily: InterFonts.semiBold,
    fontSize: 16,
    lineHeight: 20,
    color: WelcomeColors.accent,
  },
  day: {
    fontFamily: InterFonts.semiBold,
    fontSize: 84,
    lineHeight: 88,
    letterSpacing: -3.5,
    color: WelcomeColors.text,
  },
});
