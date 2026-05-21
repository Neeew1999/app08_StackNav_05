import React, { useState } from 'react';
import { View, Text, Switch, Button, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { estilos } from '../styleSheet/estilos';

let imgElefante = require('../img/elefante.jpg');

function Tela02() {
  const nav = useNavigation();
  const [mostrarHabitat, setMostrarHabitat] = useState(false);

  return (
    <View style={estilos.Tela_fundo}>
      <Text style={estilos.Tela_titulo}>Elefante</Text>
      <Image source={imgElefante} style={estilos.Tela_img} />
      <Text style={estilos.Tela_texto}>O elefante é o maior animal terrestre do mundo.</Text>
      <Text style={estilos.Tela_texto}>• Possui uma memória extraordinária.</Text>
      <Text style={estilos.Tela_texto}>• Pode pesar até 6 toneladas.</Text>
      <Text style={estilos.Tela_texto}>• Usa a tromba para pegar objetos e beber água.</Text>
      <Text style={estilos.Tela_texto}>• São altamente inteligentes e sociais.</Text>

      <View style={estilos.Tela_switchContainer}>
        <Text style={estilos.Tela_switchLabel}>Mostrar habitat</Text>
        <Switch value={mostrarHabitat} onValueChange={setMostrarHabitat} />
      </View>
      {mostrarHabitat && (
        <Text style={estilos.Tela_habitat}>
          🌍 Habitat: Savanas, florestas e pântanos da África e Ásia.
        </Text>
      )}

      <View style={estilos.Tela_botoes}>
        <Button title="VOLTAR" onPress={() => nav.goBack()} color="#1565c0" />
        <Button title="PRÓXIMO ANIMAL" onPress={() => nav.navigate('Tela03')} color="#1565c0" />
      </View>
    </View>
  );
}

export default Tela02;
