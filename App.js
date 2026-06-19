import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { useState, useEffect } from 'react';

export default function App() {
  // Sprint 1: Estado para armazenar as seleções
  const [selecoes, setSelecoes] = useState([]);

  // Sprint 1: useEffect para fazer fetch dos dados
  useEffect(() => {
    const fetchSelecoes = async () => {
      try {
        // Alterar para a URL Raw do seu GitHub db.json quando estiver pronto
        const response = await fetch('https://raw.githubusercontent.com/seu-usuario/seu-repo/main/db.json');
        const dados = await response.json();
        setSelecoes(dados);
        console.log('Dados carregados:', dados);
      } catch (erro) {
        console.error('Erro ao buscar dados:', erro);
      }
    };

    fetchSelecoes();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📊 Dashboard da Copa</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
});
