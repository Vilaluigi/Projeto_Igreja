import { router } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

 export default function HomeScreen() {
    return (
        <View style={{ flex: 1 , backgroundColor:'#fff', alignItems: 'center', justifyContent: 'center' }}>
            <Image
                    source={require('../../assets/images/Imagem_Principal.png')} 
                    style={{ width: '90%', height: 300, resizeMode: 'contain', backgroundColor: '#fff',marginTop:40 }}
                    />
            <View style={styles.container}>
                <Text style={styles.title}>Conecte-se a Eventos Incríveis</Text>
                <Text style={styles.subTitle}>Descubra uma variedade de eventos religiosos — workshops, retiros e festivais — reunidos em um só lugar. 
                    Nunca perca a chance de aprender, compartilhar e viver momentos inesquecíveis </Text>
            </View>
            <View style={styles.button}>
                    <TouchableOpacity
                                        style={{
                                            backgroundColor: '#0a7ea4',
                                            borderRadius: 8,
                                            paddingVertical: 12,
                                            alignItems: 'center',
                                            marginBottom: 2,
                                            width: 370,
                                        }}
                                        onPress={() => {
                                            router.replace('../Login');
                                        }}
                                        >
                                        <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>Começar</Text>
                                    </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 34,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
        width: 'auto',
        textAlign: 'center',
      
    },
    subTitle: {
        flex: 1,
        width: 350,
        fontFamily: 'Inter', /* Body */
        fontSize: 16,
        fontWeight: 400,
        color: '#565D6DFF'

    },
    button:{
        padding: 50,
        backgroundColor: '#fff',
       
    }
});
