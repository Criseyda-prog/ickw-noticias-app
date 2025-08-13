import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, Image, ActivityIndicator, SafeAreaView } from 'react-native';
import NoticiaCard from './components/NoticiaCard';

export default function App() {
  const [noticias, setNoticias] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Cambia TU_IP por la IP de tu máquina o usa el dominio donde esté el backend
    const API = 'http://TU_IP:5000/api/noticias';
    fetch(API)
      .then(res => res.json())
      .then(data => setNoticias(data))
      .catch(err => {
        console.error('Error fetching:', err);
        // Si no hay backend, cargamos datos de ejemplo
        setNoticias([
          { titulo: 'Inauguración de la Expo Arduino', imagen: 'https://picsum.photos/600/400?random=1', fecha: '2025-08-19' },
          { titulo: 'Ganadores del Concurso de Robótica', imagen: 'https://picsum.photos/600/400?random=2', fecha: '2025-08-10' }
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Aplicación Móvil ICK</Text>
      <Image
        source={{ uri: 'https://photos.wikimapia.org/p/00/03/22/03/79_big.jpg' }}
        style={styles.logo}
      />

      {loading ? <ActivityIndicator size="large" /> : null}

      <FlatList
        data={noticias}
        keyExtractor={(item, idx) => idx.toString()}
        renderItem={({ item }) => (
          <NoticiaCard titulo={item.titulo} imagen={item.imagen} fecha={item.fecha} />
        )}
        contentContainerStyle={{ paddingBottom: 30 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6b0b1a', // mezcla vino
    padding: 12
  },
  titulo: {
    fontSize: 24,
    color: '#FFD54F', // amarillo
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10
  },
  logo: {
    width: 120,
    height: 120,
    alignSelf: 'center',
    marginBottom: 12,
    borderRadius: 8
  }
});
