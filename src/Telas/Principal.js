import React from 'react';
import { View, Text, FlatList, Button, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { estilos } from '../styleSheet/estilos';

const animais = [
  { id: '1', nome: 'Leão',    descricao: 'Rei da savana africana',  img: require('../img/icon_leao.png') },
  { id: '2', nome: 'Elefante', descricao: 'Maior animal terrestre', img: require('../img/icon_elefante.png') },
  { id: '3', nome: 'Tubarão', descricao: 'Predador dos oceanos',    img: require('../img/icon_tubarao.png') },
];

function Principal() {
  const nav = useNavigation();

  function iniciarExploracao() {
    nav.navigate('Tela01');
  }

  return (
    <View style={estilos.Principal_fundo}>
      <Text style={estilos.Principal_Tit}>MUNDO ANIMAL</Text>
      <Text style={estilos.Principal_subtitulo}>Animais para explorar:</Text>
      <FlatList
        data={animais}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={estilos.Principal_item}>
            <Image source={item.img} style={estilos.Principal_itemIcon} />
            <View>
              <Text style={estilos.Principal_itemNome}>{item.nome}</Text>
              <Text style={estilos.Principal_itemDesc}>{item.descricao}</Text>
            </View>
          </View>
        )}
        style={estilos.Principal_lista}
      />
      <Button title="Iniciar Exploração" onPress={iniciarExploracao} color="#2e7d32" />
    </View>
  );
}

export default Principal;
