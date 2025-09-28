import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

 export default function HomeEventos() {
    const [Pesquisa,setPesquisa]= React.useState('')

    return (
        <ScrollView contentContainerStyle={{ backgroundColor:'#fff', alignItems: 'center', justifyContent: 'center',marginTop:50 }}>
            <View style={styles.container}>
                <Image
                        source={require('../../assets/images/icon_Modal_Principal_Preta.png')} 
                        style={{ width: '10%', height: 70, resizeMode: 'contain', }}
                        />
                <Text style={styles.title}>Eventos</Text>
                <Icon name="bell" size={20} color="#000" />   
            </View>
            <TouchableOpacity >
             <TextInput style={styles.inputSyle}  placeholder="Pesquisar Eventos..." value={Pesquisa} onChangeText={setPesquisa}></TextInput>
            <Icon name="search" size={20} color="gray"  style={{ position: 'absolute', right: 30, top: 25}}/>
            </TouchableOpacity>
             
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        flexDirection:'row',
        gap:90,
        
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        width: 'auto',
        textAlign: 'center',
      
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
});
