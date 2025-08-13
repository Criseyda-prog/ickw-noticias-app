import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function NoticiaCard({ titulo, imagen, fecha }) {
  return (
    <View style={styles.card}>
      {imagen ? <Image source={{ uri: imagen }} style={styles.imagen} /> : null}
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.fecha}>{fecha}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFD54F',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2
  },
  imagen: {
    width: '100%',
    height: 150,
    borderRadius: 8
  },
  titulo: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 8,
    color: '#3b2a2a'
  },
  fecha: {
    fontSize: 13,
    color: '#333',
    marginTop: 6
  }
});
