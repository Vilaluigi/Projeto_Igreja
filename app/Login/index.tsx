import { router } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

 export default function Login() {
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [passwordVisible, setPasswordVisible] = React.useState(false);
    return (
        <View style={{ flex: 1 , backgroundColor:'#fff', alignItems: 'center', justifyContent: 'center' }}>
            <Image
                    source={require('../../assets/images/icon_Modal_Principal_Preta.png')} 
                    style={{ width: '90%', height: 200, resizeMode: 'contain',marginTop:40 }}
                    />
            <View style={styles.container}>
                <Text style={styles.title}>Bem-vindo de Volta</Text>   
            </View>
            <View>
                <TextInput style={styles.inputSyle}  value={email} onChangeText={setEmail} placeholder="Seu email"></TextInput>
                
                <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
                <TextInput style={styles.inputSyle} value={password} onChangeText={setPassword} placeholder='Sua senha' secureTextEntry={!passwordVisible}></TextInput>
                <Icon
                style={{ position: 'absolute', right: 30, top: 25 }}
                    name={passwordVisible ? 'eye' : 'eye-slash'}
                    size={20}
                    color="gray"
                />
                </TouchableOpacity>
            </View>
            <View style={styles.button}>
                <TouchableOpacity
                    style={{
                        backgroundColor: '#0a7ea4',
                        borderRadius: 8,
                        paddingVertical: 15,
                        alignItems: 'center',
                        marginBottom: 2,
                        width: 350,
                    }}
                    onPress={() => {
                        if (email.length === 0 || password.length === 0) {
                        alert('Por favor, insira seu email/senha para continuar.');
                        return;
                        }
                        router.push('../Criar_Conta');
                    }}
                    >
                    <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>Entrar</Text>
                </TouchableOpacity>
                 <Text style={styles.forgotPassword}>Esqueceu sua senha?</Text>
            </View>
            <View>
                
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
        
    },
    forgotPassword: {
        marginTop: 20,
        textAlign: 'center',
        color: '#565D6DFF'
    },
    inputSyle:{
        height: 50,
        margin: 12,
        borderWidth: 1,
        padding: 10,
        width: 350,
        borderRadius: 8,
        //backgroundColor: '#DEE1E6FF',
        borderColor: '#DEE1E6FF',
        color: 'black',
    }
});
