import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const HomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={true}
      >
        {/* Cabeçalho */}
        <View style={styles.header}>
          <Text style={styles.title}>Bem-vindo ao App Estiloso</Text>
          <Text style={styles.subtitle}>Explore nosso conteúdo incrível</Text>
        </View>

        {/* Seção de Imagens */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Galeria de Imagens</Text>
          <View style={styles.imageGrid}>
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: 'https://picsum.photos/300/200?random=1' }}
                style={styles.image}
              />
              <Text style={styles.imageCaption}>Paisagem Natural</Text>
            </View>
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: 'https://picsum.photos/300/200?random=2' }}
                style={styles.image}
              />
              <Text style={styles.imageCaption}>Arquitetura Moderna</Text>
            </View>
          </View>
        </View>

        {/* Seção de Texto Formatado */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Formatação de Texto</Text>
          <View style={styles.textContainer}>
            <Text style={styles.paragraph}>
              Este é um texto com <Text style={styles.bold}>destaque em negrito</Text> e também com{' '}
              <Text style={styles.italic}>ênfase em itálico</Text>.
            </Text>
            <Text style={styles.paragraph}>
              Aqui temos um <Text style={styles.highlight}>texto destacado</Text> que chama atenção.
            </Text>
            <Text style={[styles.paragraph, styles.quote]}>
              "A simplicidade é o último grau de sofisticação." - Leonardo da Vinci
            </Text>
          </View>
        </View>

        {/* Cards Informativos */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recursos do App</Text>
          <View style={styles.cardsContainer}>
            <View style={styles.card}>
              <Icon name="palette" size={30} color="#6a51af" />
              <Text style={styles.cardTitle}>Design Moderno</Text>
              <Text style={styles.cardText}>
                Interface limpa e contemporânea com cores vibrantes
              </Text>
            </View>
            <View style={styles.card}>
              <Icon name="navigation" size={30} color="#6a51af" />
              <Text style={styles.cardTitle}>Navegação Fluida</Text>
              <Text style={styles.cardText}>
                Transições suaves entre diferentes seções do app
              </Text>
            </View>
          </View>
        </View>

        {/* Botão de Navegação */}
       <TouchableOpacity
  style={styles.navigationButton}
  onPress={() => navigation.navigate('FeaturesTab')}
>
  <Text style={styles.buttonText}>Ir para Segunda Página</Text>
  <Icon name="arrow-forward" size={20} color="#fff" />
</TouchableOpacity>

        {/* Espaço extra no final */}
        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6a51af',
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#6a51af',
    paddingLeft: 10,
  },
  imageGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  imageContainer: {
    width: '48%',
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 120,
  },
  imageCaption: {
    padding: 8,
    textAlign: 'center',
    fontSize: 12,
    color: '#666',
  },
  textContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 12,
    color: '#333',
  },
  bold: {
    fontWeight: 'bold',
    color: '#6a51af',
  },
  italic: {
    fontStyle: 'italic',
    color: '#e91e63',
  },
  highlight: {
    backgroundColor: '#fff9c4',
    paddingHorizontal: 4,
    borderRadius: 3,
  },
  quote: {
    fontStyle: 'italic',
    color: '#666',
    borderLeftWidth: 3,
    borderLeftColor: '#6a51af',
    paddingLeft: 12,
    marginTop: 10,
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginVertical: 8,
    textAlign: 'center',
  },
  cardText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    lineHeight: 16,
  },
  navigationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6a51af',
    padding: 16,
    borderRadius: 25,
    marginHorizontal: 20,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
  spacer: {
    height: 30,
  },
});

export default HomeScreen;