import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { Image, StyleSheet, Text } from 'react-native';

export default function HomeModal() {
  const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/Home_Eventos');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <LinearGradient
      colors={['#FF6B8BFF', '#2D9CDBFF']}
      start={{x:0, y:0}}
       end={{x:1, y:1}}
       style={styles.container}
     >
      <Image
        source={require('../../assets/images/icon_Modal_Principal.png')}
        style={styles.icon}
      />
      <Text style={styles.text}>Sua conexão com eventos inesquecíveis</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  icon: {
    width: 100,  // Ajuste o tamanho do seu ícone
    height: 100,  // Ajuste o tamanho do seu ícone
    marginBottom: 20,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#FFFFFF',
  },
});