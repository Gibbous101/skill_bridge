import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet, Linking, ScrollView } from 'react-native';
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';

export default function AdminHome() {
  const [youtubeLink, setYoutubeLink] = useState('');
  const [courses, setCourses] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
  const querySnapshot = await getDocs(collection(db, 'courses'));
  const list = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  setCourses(list.reverse()); // 🧠 newest first
};
  const handlePostCourse = async () => {
    if (!youtubeLink.trim()) return alert('Enter a valid link');

    if (editingId) {
      await updateDoc(doc(db, 'courses', editingId), { link: youtubeLink });
      alert('Course updated!');
      setEditingId(null);
    } else {
      await addDoc(collection(db, 'courses'), { link: youtubeLink });
      alert('Course posted!');
    }

    setYoutubeLink('');
    fetchCourses();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, 'courses', id));
    alert('Course deleted');
    fetchCourses();
  };

  const handleEdit = (item) => {
    setYoutubeLink(item.link);
    setEditingId(item.id);
  };

  return (
    <ScrollView style={styles.page} keyboardShouldPersistTaps="handled">
      <View style={styles.card}>
        <Text style={styles.title}>Admin Panel</Text>
        <Text style={styles.sub}>Manage your courses and content</Text>

        <Text style={styles.sectionTitle}>+ Add New Course</Text>
        <TextInput
          placeholder="https://youtube.com/watch?v=..."
          value={youtubeLink}
          onChangeText={setYoutubeLink}
          style={styles.input}
        />
        <View style={styles.buttonDark}>
          <Button title={editingId ? 'Update Course' : 'Post Course'} color="#000" onPress={handlePostCourse} />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Your Posted Courses</Text>
        <Text style={styles.sub}>Manage your existing course collection</Text>
        <FlatList
          data={courses}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <View style={styles.courseItem}>
              <Text style={styles.courseTitle}>Course {index + 1}</Text>
              <TouchableOpacity onPress={() => Linking.openURL(item.link)}>
                <Text style={styles.link}>{item.link}</Text>
              </TouchableOpacity>
              <View style={styles.actions}>
                <Button title="Edit" onPress={() => handleEdit(item)} />
                <Button title="Delete" onPress={() => handleDelete(item.id)} color="red" />
              </View>
            </View>
          )}
        />
      </View>
    </ScrollView>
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
    marginBottom: 20,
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
    marginBottom: 8,
  },
  sub: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 6,
    marginBottom: 12,
  },
  buttonDark: {
    backgroundColor: '#000',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 16,
  },
  courseItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  link: {
    fontSize: 14,
    color: 'blue',
    marginBottom: 8,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
});
