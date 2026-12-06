import { useEffect } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

/**
 * The final Unifesto release (6 Dec 2026). Unifesto has closed, so this is the
 * whole app: every launch sends people to Orbit. entry.js mounts it in place
 * of Expo Router, so none of the old screens or API calls run.
 */
const ORBIT = 'https://heyorbit.in';

function openOrbit() {
  Linking.openURL(ORBIT).catch(() => {});
}

export default function MovedToOrbit() {
  // Cold start only: opening again on every foreground would bounce people
  // straight back to the browser each time they come back. The button covers that.
  useEffect(() => {
    openOrbit();
  }, []);

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <Text style={styles.title} accessibilityRole="header">
        Unifesto is now Orbit
      </Text>
      <Text style={styles.body}>This app has closed. Find events and book tickets on Orbit.</Text>
      <Pressable
        accessibilityRole="link"
        onPress={openOrbit}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText}>Open heyorbit.in</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#111113', alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { color: '#e8e8ea', fontSize: 28, fontWeight: '700', textAlign: 'center' },
  body: { color: '#a1a1aa', fontSize: 16, lineHeight: 22, textAlign: 'center', marginTop: 12, maxWidth: 320 },
  button: { marginTop: 32, backgroundColor: '#e8e8ea', borderRadius: 999, paddingVertical: 14, paddingHorizontal: 28 },
  pressed: { opacity: 0.8 },
  buttonText: { color: '#111113', fontSize: 16, fontWeight: '600' },
});
