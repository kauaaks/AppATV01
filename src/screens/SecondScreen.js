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

const SecondScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={true}
      >
        {/* Cabeçalho com gradiente */}
        <View style={styles.gradientHeader}>
          <Text style={styles.headerTitle}>Segunda Página</Text>
          <Text style={styles.headerSubtitle}>Mais conteúdo incrível para você</Text>
        </View>

        {/* Lista de Recursos */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nossos Recursos</Text>
          {[
            { icon: 'star', title: 'Qualidade Premium', description: 'Conteúdo de alta qualidade selecionado cuidadosamente' },
            { icon: 'security', title: 'Segurança', description: 'Seus dados protegidos com as melhores práticas' },
            { icon: 'speed', title: 'Performance', description: 'Experiência rápida e responsiva em todos os dispositivos' },
            { icon: 'group', title: 'Suporte', description: 'Equipe dedicada para ajudar quando precisar' },
          ].map((item, index) => (
            <View key={index} style={styles.featureItem}>
              <View style={styles.iconContainer}>
                <Icon name={item.icon} size={24} color="#6a51af" />
              </View>
              <View style={styles.featureText}>
                <Text style={styles.featureTitle}>{item.title}</Text>
                <Text style={styles.featureDescription}>{item.description}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Galeria Expandida */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Galeria Expandida</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}
          >
            {[1, 2, 3, 4, 5].map((item) => (
              <View key={item} style={styles.horizontalImageCard}>
                <Image
                  source={{ uri: `https://picsum.photos/200/250?random=${item}` }}
                  style={styles.horizontalImage}
                />
                <Text style={styles.horizontalImageCaption}>Imagem {item}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Texto com Diferentes Formatações */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tipografia Avançada</Text>
          <View style={styles.typographyContainer}>
            <Text style={styles.largeText}>
              Texto em <Text style={styles.gradientText}>Gradiente</Text> e Estilos
            </Text>
            <Text style={styles.codeText}>
              {`// Código de exemplo\nfunction welcome() {\n  return "Bem-vindo!";\n}`}
            </Text>
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>99%</Text>
                <Text style={styles.statLabel}>Satisfação</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>24/7</Text>
                <Text style={styles.statLabel}>Disponível</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>10K+</Text>
                <Text style={styles.statLabel}>Usuários</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Botões de Navegação */}
        <View style={styles.navigationSection}>
          {/* Botão Voltar */}
<TouchableOpacity
  style={[styles.navButton, styles.backButton]}
  onPress={() => navigation.goBack()}
>
  <Icon name="arrow-back" size={20} color="#6a51af" />
  <Text style={styles.backButtonText}>Voltar</Text>
</TouchableOpacity>

{/* Botão Home */}
<TouchableOpacity
  style={[styles.navButton, styles.homeButton]}
  onPress={() => navigation.navigate('HomeTab')}
>
  <Text style={styles.homeButtonText}>Página Inicial</Text>
  <Icon name="home" size={20} color="#fff" />
</TouchableOpacity>
        </View>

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
  gradientHeader: {
    backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: 25,
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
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
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0ebff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  horizontalScroll: {
    marginHorizontal: -5,
  },
  horizontalImageCard: {
    width: 150,
    marginHorizontal: 5,
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  horizontalImage: {
    width: '100%',
    height: 120,
  },
  horizontalImageCaption: {
    padding: 8,
    textAlign: 'center',
    fontSize: 12,
    color: '#666',
  },
  typographyContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  largeText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  gradientText: {
    color: '#6a51af',
  },
  codeText: {
    fontFamily: 'monospace',
    backgroundColor: '#2d3748',
    color: '#e2e8f0',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 14,
    lineHeight: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6a51af',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textTransform: 'uppercase',
  },
  navigationSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginTop: 10,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 25,
    minWidth: 140,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  backButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#6a51af',
  },
  homeButton: {
    backgroundColor: '#6a51af',
  },
  backButtonText: {
    color: '#6a51af',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  homeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
  spacer: {
    height: 30,
  },
});

export default SecondScreen;