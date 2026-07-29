import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { useEntregas } from '../context/EntregasContext.js';

function NovaEntregaScreen({ navigation }) {
  const { adicionarEntrega } = useEntregas();
  const [cliente, setCliente] = useState('');
  const [endereco, setEndereco] = useState('');
  const [telefone, setTelefone] = useState('');
  const [prazo, setPrazo] = useState('');
  const [observacoes, setObservacoes] = useState('');

  const salvar = () => {
    if (!cliente.trim() || !endereco.trim()) {
      Alert.alert('Atenção', 'Preencha ao menos o cliente e o endereço.');
      return;
    }
    adicionarEntrega({ cliente, endereco, telefone, prazo, observacoes });
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.label}>Cliente</Text>
      <TextInput style={styles.input} value={cliente} onChangeText={setCliente} placeholder="Nome do cliente" />

      <Text style={styles.label}>Endereço</Text>
      <TextInput style={styles.input} value={endereco} onChangeText={setEndereco} placeholder="Endereço de entrega" />

      <Text style={styles.label}>Telefone</Text>
      <TextInput style={styles.input} value={telefone} onChangeText={setTelefone} placeholder="(opcional)" keyboardType="phone-pad" />

      <Text style={styles.label}>Prazo</Text>
      <TextInput style={styles.input} value={prazo} onChangeText={setPrazo} placeholder="Ex: até 18h (opcional)" />

      <Text style={styles.label}>Observações</Text>
      <TextInput
        style={[styles.input, { height: 80 }]}
        value={observacoes}
        onChangeText={setObservacoes}
        placeholder="Ex: deixar na portaria (opcional)"
        multiline
      />

      <TouchableOpacity style={styles.botaoSalvar} onPress={salvar}>
        <Text style={styles.botaoTexto}>Salvar entrega</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  label: { fontSize: 13, color: '#475569', marginBottom: 4, marginTop: 10, fontWeight: '600' },
  input: { backgroundColor: 'white', borderRadius: 8, padding: 12, borderWidth: 1, borderColor: '#e2e8f0' },
  botaoSalvar: { backgroundColor: '#1e3a5f', padding: 16, borderRadius: 10, alignItems: 'center', marginTop: 24 },
  botaoTexto: { color: 'white', fontWeight: '600', fontSize: 15 }
});

export default NovaEntregaScreen;
