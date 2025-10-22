import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import styles from './style';

export default function Inicial({ navigation }) {
  return (
    <View style={styles.container}>
    
      <Image
        source={require('../../../image/Group 8.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      
      <TouchableOpacity
        style={styles.buttonLogin}
        onPress={() => navigation.navigate('Logar')}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      
      <TouchableOpacity
        style={styles.buttonCadastro}
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={styles.buttonText}>Cadastrar</Text>
      </TouchableOpacity>
    </View>
  );
}
