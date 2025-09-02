import React from 'react';
import { View, Text, Button, StyleSheet, Image, ScrollView } from 'react-native';

export default function HomeScreen({ navigation, route }) {
  const { username } = route.params || { username: 'Guest' };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Welcome, {username}!</Text>

      <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={styles.logo}
      />

      <Button title="Go Back to Login" onPress={() => navigation.navigate('Login')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: { fontSize: 22, marginBottom: 20 },
  logo: { width: 100, height: 100, marginBottom: 20 },
});
