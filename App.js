import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { EntregasProvider } from './src/context/EntregasContext.js';
import ListaEntregasScreen from './src/screens/ListaEntregasScreen.js';
import NovaEntregaScreen from './src/screens/NovaEntregaScreen.js';
import DetalhesEntregaScreen from './src/screens/DetalhesEntregaScreen.js';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <EntregasProvider>
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#1e3a5f' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: '600' }
          }}
        >
          <Stack.Screen
            name="Entregas"
            component={ListaEntregasScreen}
            options={{ title: '🚚 RotaFácil' }}
          />
          <Stack.Screen
            name="Nova"
            component={NovaEntregaScreen}
            options={{ title: 'Nova entrega' }}
          />
          <Stack.Screen
            name="Detalhes"
            component={DetalhesEntregaScreen}
            options={{ title: 'Detalhes da entrega' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </EntregasProvider>
  );
}
