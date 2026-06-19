import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, Image, ScrollView } from 'react-native';
import { useState, useEffect } from 'react';

export default function App() {
  // Sprint 1: Estado para armazenar as seleções
  const [selecoes, setSelecoes] = useState([]);

  // Sprint 1: useEffect para fazer fetch dos dados
  useEffect(() => {
    const fetchSelecoes = async () => {
      try {
        const response = await fetch('https://raw.githubusercontent.com/arthurmorais0227/rec_edu/refs/heads/main/db.json');
        const dados = await response.json();
        setSelecoes(dados);
        console.log('Dados carregados:', dados);
      } catch (erro) {
        console.error('Erro ao buscar dados:', erro);
      }
    };

    fetchSelecoes();
  }, []);

  // Agrupar seleções por grupo
  const agruparPorGrupo = () => {
    const grupos = {};
    selecoes.forEach((selecao) => {
      if (!grupos[selecao.grupo]) {
        grupos[selecao.grupo] = [];
      }
      grupos[selecao.grupo].push(selecao);
    });
    return grupos;
  };

  // Renderizar um card individual
  const renderCard = (item) => (
    <View style={styles.quadrado} key={item.id}>
      <Image 
        source={{ uri: item.bandeira }}
        style={styles.bandeiraQuadrada}
      />
      <Text style={styles.selecaoQuadrada}>{item.selecao}</Text>
    </View>
  );

  // Renderizar seção de grupo
  const renderGrupo = (grupo, itens) => (
    <View key={grupo} style={styles.secaoGrupo}>
      <Text style={styles.tituloGrupo}>Grupo {grupo}</Text>
      <View style={styles.gridContainer}>
        {itens.map((item) => renderCard(item))}
      </View>
    </View>
  );

  const grupos = agruparPorGrupo();
  const gruposOrdenados = Object.keys(grupos).sort();

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#4873ff" />
      <ScrollView style={styles.container}>
        <Text style={styles.titulo}>📊 Dashboard da Copa</Text>
        
        {/* Renderizar cada grupo com seus quadrados */}
        <View style={styles.conteudo}>
          {gruposOrdenados.map((grupo) => renderGrupo(grupo, grupos[grupo]))}
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4873ff',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 75,
    marginBottom: 20,
    color: '#fff',
  },
  conteudo: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  secaoGrupo: {
    marginBottom: 30,
  },
  tituloGrupo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    paddingLeft: 5,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quadrado: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
  },
  bandeiraQuadrada: {
    width: 80,
    height: 50,
    borderRadius: 6,
    marginBottom: 10,
  },
  selecaoQuadrada: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
});
