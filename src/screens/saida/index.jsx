import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { Picker } from "@react-native-picker/picker";
import styles from "./style";

export default function Saida({ navigation, route, vagas, setVagas }) {
  const [placaSelecionada, setPlacaSelecionada] = useState("");
  const vagaId = route.params?.vagaId; 

  const retirarVeiculo = () => {
    if (!placaSelecionada) return;

    const novasVagas = vagas.map((vaga) =>
      vaga.placa === placaSelecionada ? { ...vaga, placa: "", data: "", hora: "" } : vaga
    );

    setVagas(novasVagas);
    setPlacaSelecionada("");

    navigation.navigate("Lista");
  };

  const placasOcupadas = vagas.filter((v) => v.placa !== ""); 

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

      <View style={styles.dropdownContainer}>
        <Picker
          selectedValue={placaSelecionada}
          onValueChange={(v) => setPlacaSelecionada(v)}
          style={styles.dropdown}
        >
          <Picker.Item label="Selecione a placa" value="" />
          {placasOcupadas.map((vaga) => (
            <Picker.Item
              key={vaga.id}
              label={`Vaga ${vaga.id} - ${vaga.placa}`}
              value={vaga.placa}
            />
          ))}
        </Picker>
      </View>

      <TouchableOpacity style={styles.button} onPress={retirarVeiculo}>
        <Text style={styles.buttonText}>Confirmar</Text>
      </TouchableOpacity>
    </View>
  );
}
