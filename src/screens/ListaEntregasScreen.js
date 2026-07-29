import { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useEntregas } from '../context/EntregasContext.js';
import EntregaCard from '../components/EntregaCard.js';

const filtros = [
  { chave: 'todas', label: 'Todas' },
  { chave: 'pendente', label: 'Pendentes' },
  { chave: 'em_rota', label: 'Em rota' },
  { chave: 'entregue', label: 'Entregues' }
];

function ListaEntregasScreen({ navigation }) {
  const { entregas, carregando } = useEntregas();
  const [filtroAtivo, setFiltroAtivo] = useState('todas');

  const entregasFiltradas =
    filtroAtivo === 'todas' ? entregas : entregas.filter((e) => e.status === filtroAtivo);

  const total = entregas.length;
  const entregues = entregas.filter((e) => e.status === 'entregue').length;
  const pendentes = entregas.filter((e) => e.status === 'pendente').length;

  return (
    <View style={styles.container}>
      <View style={styles.resumo}>
        <View style={styles.cardResumo}>
          <Text style={styles.numeroResumo}>{total}</Text>
          <Text style={styles.labelResumo}>Total</Text>
        </View>
        <View style={styles.cardResumo}>
          <Text style={[styles.numeroResumo, { color: '#16a34a' }]}>{entregues}</Text>
          <Text style={styles.labelResumo}>Entregues</Text>
        </View>
        <View style={styles.cardResumo}>
          <Text style={[styles.numeroResumo, { color: '#f59e0b' }]}>{pendentes}</Text>
          <Text style={styles.labelResumo}>Pendentes</Text>
        </View>
      </View>

      <View style={styles.filtros}>
        {filtros.map((f) => (
          <TouchableOpacity
            key={f.chave}
            style={[styles.filtroBotao, filtroAtivo === f.chave && styles.filtroAtivo]}
            onPress={() => setFiltroAtivo(f.chave)}
          >
            <Text style={[styles.filtroTexto, filtroAtivo === f.chave && styles.filtroTextoAtivo]}>
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {carregando ? (
        <Text style={styles.mensagemVazia}>Carregando...</Text>
      ) : entregasFiltradas.length === 0 ? (
        <Text style={styles.mensagemVazia}>Nenhuma entrega por aqui.</Text>
      ) : (
        <FlatList
          data={entregasFiltradas}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <EntregaCard
              entrega={item}
              onPress={() => navigation.navigate('Detalhes', { id: item.id })}
            />
          )}
        />
      )}

      <TouchableOpacity style={styles.botaoFlutuante} onPress={() => navigation.navigate('Nova')}>
        <Text style={styles.botaoFlutuanteTexto}>+ Nova entrega</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9', padding: 16 },
  resumo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  cardResumo: { backgroundColor: 'white', flex: 1, marginHorizontal: 4, borderRadius: 10, padding: 12, alignItems: 'center' },
  numeroResumo: { fontSize: 22, fontWeight: 'bold', color: '#1e3a5f' },
  labelResumo: { fontSize: 12, color: '#64748b', marginTop: 2 },
  filtros: { flexDirection: 'row', marginBottom: 12, flexWrap: 'wrap', gap: 8 },
  filtroBotao: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: 'white', borderWidth: 1, borderColor: '#e2e8f0' },
  filtroAtivo: { backgroundColor: '#1e3a5f', borderColor: '#1e3a5f' },
  filtroTexto: { fontSize: 12, color: '#475569' },
  filtroTextoAtivo: { color: 'white' },
  mensagemVazia: { textAlign: 'center', color: '#94a3b8', marginTop: 40 },
  botaoFlutuante: { backgroundColor: '#1e3a5f', padding: 16, borderRadius: 10, alignItems: 'center', marginTop: 8 },
  botaoFlutuanteTexto: { color: 'white', fontWeight: '600' }
});

export default ListaEntregasScreen;
