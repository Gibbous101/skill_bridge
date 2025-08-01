// pages/CourseList.js
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Linking } from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { StyleSheet } from 'react-native';

export default function CourseList() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      const snapshot = await getDocs(collection(db, 'courses'));
      const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setCourses(list);
    };

    fetchCourses();
  }, []);

  return (
    <View style={styles.page}>
      <View style={styles.card}>
        <Text style={styles.title}>Available YouTube Courses</Text>
        <FlatList
          data={courses}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <View style={styles.courseItem}>
              <Text style={styles.courseTitle}>Course {index + 1}</Text>
              <TouchableOpacity onPress={() => Linking.openURL(item.link)}>
                <Text style={styles.link}>{item.link}</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#e5e7eb',
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  courseItem: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  link: {
    color: 'blue',
    fontSize: 14,
    marginTop: 4,
  },
});
