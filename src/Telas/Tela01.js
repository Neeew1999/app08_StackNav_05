import React, { useState } from 'react';
import { View, Text, Switch, Button, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { estilos } from '../styleSheet/estilos';

let imgLeao = require('../img/leao.jpg');

function Tela01() {
  const nav = useNavigation();
  const [mostrarHabitat, setMostrarHabitat] = useState(false);

  return (
    <View style={estilos.Tela_fundo}>
      <Text style={estilos.Tela_titulo}>Leão</Text>
      <Image source={imgLeao} style={estilos.Tela_img} />
      <Text style={estilos.Tela_texto}>O leão é conhecido como o "Rei da Selva".</Text>
      <Text style={estilos.Tela_texto}>• É o segundo maior felino do mundo.</Text>
      <Text style={estilos.Tela_texto}>• Vive em grupos chamados "alcateias".</Text>
      <Text style={estilos.Tela_texto}>• Pode dormir até 20 horas por dia.</Text>
      <Text style={estilos.Tela_texto}>• O rugido pode ser ouvido a 8 km de distância.</Text>

      <View style={estilos.Tela_switchContainer}>
        <Text style={estilos.Tela_switchLabel}>Mostrar habitat</Text>
        <Switch value={mostrarHabitat} onValueChange={setMostrarHabitat} />
      </View>
      {mostrarHabitat && (
        <Text style={estilos.Tela_habitat}>
          🌍 Habitat: Savanas e pradarias da África Subsaariana.
        </Text>
      )}

      <View style={estilos.Tela_botoes}>
        <Button title="VOLTAR" onPress={() => nav.goBack()} color="#1565c0" />
        <Button title="PRÓXIMO ANIMAL" onPress={() => nav.navigate('Tela02')} color="#1565c0" />
      </View>
    </View>
  );
}

export default Tela01;
