import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ route, navigation }) {
  // Simulate user role (you can make it dynamic later)
  const role = route?.params?.role || 'user'; // 'admin' or 'user'

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome, {role === 'admin' ? 'Admin' : 'User'}!</Text>

      {role === 'admin' ? (
        <>
          <Button title="Post Course (YouTube)" onPress={() => alert('Post Course page')} />
          <View style={styles.space} />
          <Button title="Post Job" onPress={() => alert('Post Job page')} />
        </>
      ) : (
        <>
          <Button title="View Courses" onPress={() => navigation.navigate('CourseList')} />
          <View style={styles.space} />
          <Button title="Take Quiz" onPress={() => alert('Quiz screen')} />
          <View style={styles.space} />
          <Button title="My Rewards" onPress={() => alert('Rewards screen')} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, textAlign: 'center', marginBottom: 30 },
  space: { height: 20 },
});
