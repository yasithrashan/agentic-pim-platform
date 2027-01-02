import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  EmailToCalendar,
  ILLUSTRATION_HEIGHT,
  ILLUSTRATION_WIDTH,
} from '@/components/welcome/email-to-calendar';
import { InterFonts, WelcomeColors } from '@/components/welcome/palette';

const HERO_BOTTOM_GAP = 52;
const HERO_TOP_GAP = 16;
const TITLE_WIDTH = 290;

/** First screen of the app, shown before the user signs in. */
export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  // Measured rather than read from the window: the web server render has no window size.
  const [hero, setHero] = useState<{ width: number; height: number } | null>(null);

  // Shrink the illustration and title on small phones; never enlarge them.
  const scale = hero
    ? Math.max(
        0.4,
        Math.min(
          1,
          (hero.width - 48) / ILLUSTRATION_WIDTH,
          (hero.height - insets.top - HERO_TOP_GAP) / (ILLUSTRATION_HEIGHT + HERO_BOTTOM_GAP)
        )
      )
    : 1;
  const titleScale = hero ? Math.min(1, (hero.width - 48) / TITLE_WIDTH) : 1;

  const isShortScreen = hero !== null && hero.height < 320;

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />

      <View
        onLayout={({ nativeEvent }) => {
          const { width, height } = nativeEvent.layout;
          setHero({ width, height });
        }}
        style={[styles.hero, { paddingBottom: HERO_BOTTOM_GAP * scale }]}>
        <EmailToCalendar scale={scale} />
      </View>

      <View
        style={[
          styles.content,
          { paddingTop: isShortScreen ? 20 : 34, paddingBottom: Math.max(insets.bottom + 6, 24) },
        ]}>
        <View>
          <Text
            role="heading"
            maxFontSizeMultiplier={1.2}
            style={[
              styles.title,
              {
                fontSize: 34 * titleScale,
                lineHeight: 38 * titleScale,
                letterSpacing: -1 * titleScale,
              },
            ]}>
            {'Never miss a date\nin your email.'}
          </Text>
          <Text maxFontSizeMultiplier={1.3} style={styles.body}>
            Agentic PIM reads your inbox, finds what matters and helps you add it to your calendar.
          </Text>
        </View>

        {/* TODO: send this to the sign-in screen once it exists. */}
        <Pressable
          role="button"
          onPress={() => router.push('/home')}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
          <Text maxFontSizeMultiplier={1.3} style={styles.buttonText}>
            Get started
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: WelcomeColors.surface,
  },
  // The illustration area takes a little over half of the screen.
  hero: {
    flexGrow: 54.5,
    flexShrink: 1,
    flexBasis: 0,
    alignItems: 'center',
    justifyContent: 'flex-end',
    backgroundColor: WelcomeColors.heroBackground,
  },
  content: {
    flexGrow: 45.5,
    flexShrink: 1,
    flexBasis: 0,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  title: {
    fontFamily: InterFonts.bold,
    color: WelcomeColors.text,
  },
  body: {
    marginTop: 14,
    maxWidth: 260,
    fontFamily: InterFonts.regular,
    fontSize: 17,
    lineHeight: 24.5,
    color: WelcomeColors.textSecondary,
  },
  button: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: WelcomeColors.accent,
  },
  buttonPressed: {
    backgroundColor: WelcomeColors.accentPressed,
  },
  buttonText: {
    fontFamily: InterFonts.semiBold,
    fontSize: 17,
    lineHeight: 22,
    color: '#FFFFFF',
  },
});
