import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image, Alert } from "react-native";
import { Picker } from "@react-native-picker/picker";
import styles from "./style";
import axios from "axios";
import { API_URL } from "../../constants";

export default function Saida({ navigation, route }) {
 
  const { vagas = [], setVagas } = route.params || {};

  
  const placasOcupadas = vagas.filter((v) => v.placa !== "");

  
  const [placaSelecionada, setPlacaSelecionada] = useState(
    placasOcupadas[0]?.placa || ""
  );

  
  const retirarVeiculo = async () => {
    if (!placaSelecionada) return;

    try {
      
      const response = await axios.put(`${API_URL}/api/veiculos/saida`, {
        placa: placaSelecionada,
      }, {
        headers: { "Content-Type": "application/json" }
      });

    
      const veiculoSaindo = response.data.veiculo;
      const novasVagas = vagas.map((vaga) =>
        vaga.placa === veiculoSaindo.placa
          ? { ...vaga, placa: "", data: "", hora: "" }
          : vaga
      );
      setVagas(novasVagas);

      Alert.alert("Sucesso", response.data.mensagem);
      navigation.navigate("Lista");

    } catch (error) {
      console.log(error.response?.data || error.message);
      Alert.alert("Erro", "Não foi possível liberar a saída do veículo");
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

      <Text style={styles.title}>Retirada de Veículo</Text>

      {placasOcupadas.length > 0 ? (
        <View style={styles.dropdownContainer}>
          <Picker
            selectedValue={placaSelecionada}
            onValueChange={(v) => setPlacaSelecionada(v)}
            style={styles.dropdown}
          >
            {placasOcupadas.map((vaga) => (
              <Picker.Item
                key={vaga.id}
                label={`Vaga ${vaga.id} - ${vaga.placa}`}
                value={vaga.placa}
              />
            ))}
          </Picker>
        </View>
      ) : (
        <Text style={{ marginTop: 20 }}>Não há veículos para retirada</Text>
      )}

      <TouchableOpacity style={styles.button} onPress={retirarVeiculo}>
        <Text style={styles.buttonText}>Confirmar</Text>
      </TouchableOpacity>
    </View>
  );
}
