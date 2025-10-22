import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Telas
import Inicial from "./src/screens/inicial";
import Logar from "./src/screens/logar";
import Cadastro from "./src/screens/cadastro";
import Lista from "./src/screens/lista";
import Entrada from "./src/screens/entrada";
import Saida from "./src/screens/saida";

const Stack = createNativeStackNavigator();

// Objeto home:home
const screens = {
  Inicial: Inicial,
  Logar: Logar,
  Cadastro: Cadastro,
  Lista: Lista,
  Entrada: Entrada,
  Saida: Saida,
};

export default function App() {
  const [vagas, setVagas] = useState([
    { id: 1, placa: "", data: "", hora: "" },
    { id: 2, placa: "", data: "", hora: "" },
    { id: 3, placa: "", data: "", hora: "" },
    { id: 4, placa: "", data: "", hora: "" },
    { id: 5, placa: "", data: "", hora: "" },
  ]);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicial" screenOptions={{ headerShown: false }}>

        {/* Telas que não precisam de props extras */}
        <Stack.Screen name="Inicial">
          {({ navigation, route }) => <screens.Inicial navigation={navigation} route={route} vagas={vagas} setVagas={setVagas} />}
        </Stack.Screen>

        <Stack.Screen name="Logar">
          {({ navigation, route }) => <screens.Logar navigation={navigation} route={route} vagas={vagas} setVagas={setVagas} />}
        </Stack.Screen>

        <Stack.Screen name="Cadastro">
          {({ navigation, route }) => <screens.Cadastro navigation={navigation} route={route} vagas={vagas} setVagas={setVagas} />}
        </Stack.Screen>

        {/* Telas que precisam de vagas e setVagas */}
        <Stack.Screen name="Lista">
          {({ navigation, route }) => <screens.Lista navigation={navigation} route={route} vagas={vagas} setVagas={setVagas} />}
        </Stack.Screen>

        <Stack.Screen name="Entrada">
          {({ navigation, route }) => <screens.Entrada navigation={navigation} route={route} vagas={vagas} setVagas={setVagas} />}
        </Stack.Screen>

        <Stack.Screen name="Saida">
          {({ navigation, route }) => <screens.Saida navigation={navigation} route={route} vagas={vagas} setVagas={setVagas} />}
        </Stack.Screen>

      </Stack.Navigator>
    </NavigationContainer>
  );
}
