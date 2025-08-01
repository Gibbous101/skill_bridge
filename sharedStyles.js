// sharedStyles.js
import { StyleSheet } from 'react-native';

export const authStyles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#e5e7eb', // Slightly darker gray background
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    width: '100%',
    maxWidth: 400,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  sub: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 12,
    borderRadius: 6,
  },
  label: {
    marginBottom: 4,
    fontWeight: '500',
  },
  picker: {
    height: 56, // Bigger height
    fontSize: 16,
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#000',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 16,
    color: '#000',
  },
  link: {
    textAlign: 'center',
    fontSize: 13,
    color: '#666',
  },
});
