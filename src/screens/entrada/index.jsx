import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, Alert } from "react-native";
import styles from "./style";
import axios from "axios";
import { API_URL } from "../../constants";

export default function Entrada({ navigation, route }) {
  const { vagas, setVagas, vagaId } = route.params;
  const [placa, setPlaca] = useState("");

  const liberarEntrada = async () => {
    if (!placa) {
      Alert.alert("Erro", "Digite a placa do veículo");
      return;
    }

    try {
      const response = await axios.post(`${API_URL}/api/veiculos/entrada`, {
        placa: placa,
      }, {
        headers: { "Content-Type": "application/json" }
      });

      const veiculoEntrando = response.data.veiculo;

      const novasVagas = vagas.map((vaga) =>
        vaga.id === vagaId
          ? {
              ...vaga,
              placa: veiculoEntrando.placa,
              data: veiculoEntrando.dataEntrada,
              hora: veiculoEntrando.horarioEntrada.split(".")[0], 
            }
          : vaga
      );

      setVagas(novasVagas);

      Alert.alert("Sucesso", response.data.mensagem);
      navigation.navigate("Lista");

    } catch (error) {
      console.log(error.response?.data || error.message);
      Alert.alert("Erro", "Não foi possível liberar a entrada do veículo");
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.navigate("Lista")} style={styles.logoTouchable}>
        <Image
          source={require("../../../image/Group 10.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <Text style={styles.title}>Entrada de Veículo</Text>

      <TextInput
        style={[styles.input, { marginTop: 50 }]}
        placeholder="Digite a placa do veículo"
        placeholderTextColor="#999999"
        value={placa}
        onChangeText={(text) => setPlaca(text)}
      />

      <TouchableOpacity style={styles.button} onPress={liberarEntrada}>
        <Text style={styles.buttonText}>Confirmar</Text>
      </TouchableOpacity>
    </View>
  );
}
