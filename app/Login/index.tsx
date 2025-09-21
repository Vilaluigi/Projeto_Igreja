import { router } from 'expo-router';
import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

 export default function Login() {
    return (
        <View style={{ flex: 1 , backgroundColor:'#fff', alignItems: 'center', justifyContent: 'center' }}>
            {/* <Image
                    source={require('../../assets/images/Imagem_Principal.png')} 
                    style={{ width: '90%', height: 300, resizeMode: 'contain', backgroundColor: '#fff' }}
                    /> */}
            <View style={styles.container}>
                <Text style={styles.title}>Bem-vindo de Volta</Text>
                
            </View>
            <View style={styles.button}>
                <Button  title='Entrar' onPress={()=>{router.push('/home/modal')}} />
                 <Text style={styles.forgotPassword}>Esqueceu sua senha?</Text>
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
        marginBottom: '50%',
        backgroundColor: '#fff',
        width: '100%',
    },
    forgotPassword: {
        marginTop: 20,
        textAlign: 'center',
    }
});
