import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert, Linking } from 'react-native';
import { useEntregas } from '../context/EntregasContext.js';

const opcoesStatus = [
  { chave: 'pendente', label: 'Pendente', cor: '#f59e0b' },
  { chave: 'em_rota', label: 'Em rota', cor: '#3b82f6' },
  { chave: 'entregue', label: 'Entregue', cor: '#16a34a' },
  { chave: 'cancelada', label: 'Cancelada', cor: '#ef4444' }
];

function DetalhesEntregaScreen({ route, navigation }) {
  const { id } = route.params;
  const { entregas, atualizarStatus, removerEntrega } = useEntregas();
  const entrega = entregas.find((e) => e.id === id);

  if (!entrega) {
    return (
      <View style={styles.container}>
        <Text>Entrega não encontrada.</Text>
      </View>
    );
  }

  const abrirNoMapa = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(entrega.endereco)}`;
    Linking.openURL(url);
  };

  const ligar = () => {
    if (entrega.telefone) Linking.openURL(`tel:${entrega.telefone}`);
  };

  const confirmarExclusao = () => {
    Alert.alert('Excluir entrega', 'Tem certeza que deseja excluir esta entrega?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => { removerEntrega(id); navigation.goBack(); } }
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.cliente}>{entrega.cliente}</Text>
      <Text style={styles.endereco}>📍 {entrega.endereco}</Text>
      {entrega.telefone ? <Text style={styles.info}>📞 {entrega.telefone}</Text> : null}
      {entrega.prazo ? <Text style={styles.info}>⏱ Prazo: {entrega.prazo}</Text> : null}
      {entrega.observacoes ? <Text style={styles.info}>📝 {entrega.observacoes}</Text> : null}

      <View style={styles.botoesAcao}>
        <TouchableOpacity style={styles.botaoSecundario} onPress={abrirNoMapa}>
          <Text style={styles.botaoSecundarioTexto}>Abrir no mapa</Text>
        </TouchableOpacity>
        {entrega.telefone ? (
          <TouchableOpacity style={styles.botaoSecundario} onPress={ligar}>
            <Text style={styles.botaoSecundarioTexto}>Ligar</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      <Text style={styles.label}>Status da entrega</Text>
      <View style={styles.opcoesStatus}>
        {opcoesStatus.map((opcao) => (
          <TouchableOpacity
            key={opcao.chave}
            style={[
              styles.opcaoStatus,
              { borderColor: opcao.cor },
              entrega.status === opcao.chave && { backgroundColor: opcao.cor }
            ]}
            onPress={() => atualizarStatus(id, opcao.chave)}
          >
            <Text style={[styles.opcaoStatusTexto, entrega.status === opcao.chave && { color: 'white' }]}>
              {opcao.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.botaoExcluir} onPress={confirmarExclusao}>
        <Text style={styles.botaoExcluirTexto}>Excluir entrega</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  cliente: { fontSize: 20, fontWeight: 'bold', color: '#1e293b', marginBottom: 8 },
  endereco: { fontSize: 15, color: '#334155', marginBottom: 4 },
  info: { fontSize: 14, color: '#64748b', marginBottom: 4 },
  botoesAcao: { flexDirection: 'row', gap: 10, marginTop: 14, marginBottom: 20 },
  botaoSecundario: { flex: 1, backgroundColor: 'white', borderWidth: 1, borderColor: '#cbd5e1', padding: 10, borderRadius: 8, alignItems: 'center' },
  botaoSecundarioTexto: { color: '#334155', fontSize: 13, fontWeight: '600' },
  label: { fontSize: 13, color: '#475569', fontWeight: '600', marginBottom: 8 },
  opcoesStatus: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 24 },
  opcaoStatus: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5 },
  opcaoStatusTexto: { fontSize: 13, fontWeight: '600', color: '#334155' },
  botaoExcluir: { padding: 14, alignItems: 'center' },
  botaoExcluirTexto: { color: '#ef4444', fontWeight: '600' }
});

export default DetalhesEntregaScreen;
