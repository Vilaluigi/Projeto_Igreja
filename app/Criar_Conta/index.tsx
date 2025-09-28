import { router } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

 export default function CriarConta() {
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [passwordVisible, setPasswordVisible] = React.useState(false);
    const [passwordVisible2, setPasswordVisible2] = React.useState(false)
    const [ConfirmPassword,setConfirmPassword] = React.useState('')
    const [NomeComp,setNomeComp]= React.useState('')
    const [role, setRole] = React.useState('usuario')
    return (
        <ScrollView contentContainerStyle={{ backgroundColor:'#fff', alignItems: 'center', justifyContent: 'center' }}>
            <Image
                    source={require('../../assets/images/icon_Modal_Principal_Preta.png')} 
                    style={{ width: '90%', height: 200, resizeMode: 'contain', marginTop:40 }}
                    />
            <View >
                <Text style={styles.title}>Criar sua Conta</Text>   
            </View>
            <View >
                <Text style={styles.subTitle}>Registre-se para organizar ou participar de eventos incríveis.</Text>
            </View>
                {/*Parte de Cadastro */}
            <View>
                <Text style={styles.titleInput}>Nome</Text>
                <TextInput style={styles.inputSyle} value={NomeComp} onChangeText={setNomeComp} placeholder='Seu nome completo'></TextInput>

                <Text style={styles.titleInput}>E-mail</Text>
                <TextInput style={styles.inputSyle}  value={email} onChangeText={setEmail} placeholder="Seu@email.com"></TextInput>

                <Text style={styles.titleInput}>Senha</Text>
                <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
                <TextInput style={styles.inputSyle} value={password} onChangeText={setPassword} placeholder='**********' secureTextEntry={!passwordVisible}></TextInput>
                <Icon
                style={{ position: 'absolute', right: 30, top: 25 }}
                    name={passwordVisible ? 'eye' : 'eye-slash'}
                    size={20}
                    color="gray"
                />
                </TouchableOpacity>
                <Text style={styles.titleInput}>Confirmar Senha</Text>
                <TouchableOpacity onPress={() => setPasswordVisible2(!passwordVisible2)}>
                <TextInput style={styles.inputSyle} value={ConfirmPassword} onChangeText={setConfirmPassword} placeholder='**********' secureTextEntry={!passwordVisible2}></TextInput>
                <Icon
                style={{ position: 'absolute', right: 30, top: 25 }}
                    name={passwordVisible2 ? 'eye' : 'eye-slash'}
                    size={20}
                    color="gray"
                />
                </TouchableOpacity>
            </View>
            {/* parte de cargos */}
                <Text style={styles.titleRoles}>Função</Text>
            <View>
                <View style={styles.buttonGroup}>
                <TouchableOpacity
                style={[styles.buttonRoles, role === 'usuario' && styles.selected]}
                onPress={() => setRole('usuario')}
                >
                <Text style={[styles.buttonText, role === 'usuario' && styles.selectedText]} >
                <Icon name="user" size={16} color={role === 'usuario' ? '#fff' : '#565D6DFF'} /> Usuário</Text>
                </TouchableOpacity>

                <TouchableOpacity
                style={[styles.buttonRoles, role === 'organizador' && styles.selected]}
                onPress={() => setRole('organizador')}
                >
                <Text style={[styles.buttonText, role === 'organizador' && styles.selectedText]}>
                <Icon name="qrcode" size={16} color={role === 'organizador' ? '#fff' : '#565D6DFF'} /> Organizador</Text>
                </TouchableOpacity>
            </View>
            {/* parte do botão de confirmação */}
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
                        if (email.length === 0 || NomeComp.length === 0) {
                        alert('Por favor, insira seu email/nome para continuar.');
                        return;
                        }
                        if(ConfirmPassword.toString() !== password.toString())
                        {
                            alert('Senhas diferetes, por favor verifique.')
                            return
                        }    
                        router.push('/Home_Eventos/modal');
                    }}
                    >
                    <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>Criar Conta</Text>
                </TouchableOpacity>
                 <Text style={styles.forgotPassword}>Já tem uma conta? <Text style={{color:'#0a7ea4'}} onPress={()=>{router.push('/Login')}}>Entrar aqui</Text></Text>
            </View>
            <View>
                
            </View>
        </ScrollView>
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
    Subcontainer:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
       
    },
    subTitle: {
        width:360,
        textAlign: 'center',
        color: '#565D6DFF',
        fontSize:16,
        marginTop:8,
        marginBottom:20

    },
    titleInput:{
        marginLeft:14,
        color: '#333',
        fontWeight: 'bold',
        fontSize:15
    },
    titleRoles:{
        marginLeft:14,
        color: '#333',
        fontWeight: 'bold',
        fontSize:15,
        width:'89%'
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
    },
    buttonGroup: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8, 
    },
   selected: {
        backgroundColor: '#0a7ea4',
        borderColor: '#0a7ea4',
    },
   selectedText: {
     color: '#fff',
    },
   buttonText: {
        fontSize: 16,
        color: '#565D6DFF',
        fontWeight: '500',
        
    },
    buttonRoles:{
        marginTop:10,
        borderRadius:8,
        width: '45%',
        alignItems:'center',
        paddingVertical: 15,
        borderWidth:2,
        borderColor:'#DEE1E6FF'
    }
});
