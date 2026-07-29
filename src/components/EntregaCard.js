import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const statusConfig = {
  pendente: { cor: '#f59e0b', label: 'Pendente' },
  em_rota: { cor: '#3b82f6', label: 'Em rota' },
  entregue: { cor: '#16a34a', label: 'Entregue' },
  cancelada: { cor: '#ef4444', label: 'Cancelada' }
};

function EntregaCard({ entrega, onPress }) {
  const config = statusConfig[entrega.status] || statusConfig.pendente;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.linhaTopo}>
        <Text style={styles.cliente}>{entrega.cliente}</Text>
        <View style={[styles.badge, { backgroundColor: config.cor }]}>
          <Text style={styles.badgeTexto}>{config.label}</Text>
        </View>
      </View>
      <Text style={styles.endereco} numberOfLines={1}>📍 {entrega.endereco}</Text>
      {entrega.prazo ? <Text style={styles.prazo}>⏱ Prazo: {entrega.prazo}</Text> : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2
  },
  linhaTopo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  cliente: { fontSize: 16, fontWeight: '600', color: '#1e293b' },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 },
  badgeTexto: { color: 'white', fontSize: 11, fontWeight: '600' },
  endereco: { color: '#64748b', fontSize: 13, marginBottom: 4 },
  prazo: { color: '#64748b', fontSize: 12 }
});

export default EntregaCard;
