import React, { useState } from 'react';
import { View, Text, Switch, Button, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { estilos } from '../styleSheet/estilos';

let imgTubarao = require('../img/tubarao.jpg');

function Tela03() {
  const nav = useNavigation();
  const [mostrarHabitat, setMostrarHabitat] = useState(false);

  return (
    <View style={estilos.Tela_fundo}>
      <Text style={estilos.Tela_titulo}> Tubarão</Text>
      <Image source={imgTubarao} style={estilos.Tela_img} />
      <Text style={estilos.Tela_texto}>O tubarão é um dos predadores mais eficientes dos oceanos.</Text>
      <Text style={estilos.Tela_texto}>• Existem mais de 500 espécies de tubarões.</Text>
      <Text style={estilos.Tela_texto}>• Possuem dentes que se renovam constantemente.</Text>
      <Text style={estilos.Tela_texto}>• Detectam sangue a quilômetros de distância.</Text>
      <Text style={estilos.Tela_texto}>• São essenciais para o equilíbrio dos oceanos.</Text>

      <View style={estilos.Tela_switchContainer}>
        <Text style={estilos.Tela_switchLabel}>Mostrar habitat</Text>
        <Switch value={mostrarHabitat} onValueChange={setMostrarHabitat} />
      </View>
      {mostrarHabitat && (
        <Text style={estilos.Tela_habitat}>
          🌊 Habitat: Oceanos de todo o mundo, desde águas rasas até profundidades abissais.
        </Text>
      )}

      <View style={estilos.Tela_botoes}>
        <Button title="VOLTAR" onPress={() => nav.goBack()} color="#1565c0" />
      </View>
    </View>
  );
}

export default Tela03;
