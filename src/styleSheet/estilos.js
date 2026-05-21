import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  // ===================== PRINCIPAL =====================
  Principal_fundo: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  Principal_SubTit: {
    color: '#a0a0c0',
    fontSize: 14,
    marginBottom: 8,
  },
  Principal_Tit: {
    color: '#f0c040',
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 6,
    letterSpacing: 2,
  },
  Principal_subtitulo: {
    color: '#ffffff',
    fontSize: 16,
    marginBottom: 10,
    alignSelf: 'flex-start',
  },
  Principal_lista: {
    width: '100%',
    marginBottom: 20,
    maxHeight: 220,
  },
  Principal_item: {
    backgroundColor: '#16213e',
    borderRadius: 10,
    padding: 14,
    marginVertical: 5,
    borderLeftWidth: 4,
    borderLeftColor: '#f0c040',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  Principal_itemIcon: {
    width: 52,
    height: 52,
    borderRadius: 8,
  },
  Principal_itemNome: {
    color: '#f0c040',
    fontSize: 18,
    fontWeight: 'bold',
  },
  Principal_itemDesc: {
    color: '#c0c0d0',
    fontSize: 13,
    marginTop: 3,
  },
  Principal_SubTit2: {
    color: '#a0a0c0',
    fontSize: 12,
    marginTop: 16,
  },

  // ===================== TELAS =====================
  Tela_fundo: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    padding: 20,
    paddingTop: 30,
  },
  Tela_titulo: {
    color: '#f0c040',
    fontSize: 34,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 18,
  },
  Tela_texto: {
    color: '#e0e0e0',
    fontSize: 15,
    marginBottom: 8,
    lineHeight: 22,
  },
  Tela_img: {
    width: 220,
    height: 160,
    borderRadius: 12,
    alignSelf: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#f0c040',
  },
  Tela_switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#16213e',
    padding: 12,
    borderRadius: 10,
    marginTop: 14,
    marginBottom: 6,
  },
  Tela_switchLabel: {
    color: '#ffffff',
    fontSize: 16,
  },
  Tela_habitat: {
    color: '#80e0a0',
    fontSize: 14,
    fontStyle: 'italic',
    backgroundColor: '#0f3020',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  Tela_botoes: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
});
