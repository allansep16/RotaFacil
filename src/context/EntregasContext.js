import { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE_STORAGE = '@rota_facil_entregas';
const EntregasContext = createContext();

export function EntregasProvider({ children }) {
  const [entregas, setEntregas] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    carregarEntregas();
  }, []);

  const carregarEntregas = async () => {
    try {
      const salvo = await AsyncStorage.getItem(CHAVE_STORAGE);
      setEntregas(salvo ? JSON.parse(salvo) : []);
    } catch (erro) {
      console.error('Erro ao carregar entregas:', erro);
    } finally {
      setCarregando(false);
    }
  };

  const salvar = async (novasEntregas) => {
    setEntregas(novasEntregas);
    try {
      await AsyncStorage.setItem(CHAVE_STORAGE, JSON.stringify(novasEntregas));
    } catch (erro) {
      console.error('Erro ao salvar entregas:', erro);
    }
  };

  const adicionarEntrega = (entrega) => {
    const nova = {
      id: Date.now().toString(),
      status: 'pendente',
      criadoEm: new Date().toISOString(),
      ...entrega
    };
    salvar([nova, ...entregas]);
  };

  const atualizarStatus = (id, status) => {
    salvar(entregas.map((e) => (e.id === id ? { ...e, status } : e)));
  };

  const removerEntrega = (id) => {
    salvar(entregas.filter((e) => e.id !== id));
  };

  const limparEntreguesDoDia = () => {
    salvar(entregas.filter((e) => e.status !== 'entregue'));
  };

  return (
    <EntregasContext.Provider
      value={{ entregas, carregando, adicionarEntrega, atualizarStatus, removerEntrega, limparEntreguesDoDia }}
    >
      {children}
    </EntregasContext.Provider>
  );
}

export function useEntregas() {
  return useContext(EntregasContext);
}
