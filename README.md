# RotaFácil — App de Gestão de Entregas (React Native)

App mobile para entregadores/motoboys organizarem as entregas do dia: cadastro,
acompanhamento de status (pendente → em rota → entregue), abertura direta no mapa,
ligação para o cliente com um toque, e resumo do dia.

Inspirado na experiência real do desenvolvedor como Operador Logístico — pensado para
resolver um problema que ele já viveu na prática: organizar entregas sem depender de
papel ou planilha.

**Stack:** React Native + Expo, React Navigation (Native Stack), Context API,
AsyncStorage (persistência local no dispositivo — funciona 100% offline).

---

## Como rodar (celular físico, sem precisar de emulador)

### Pré-requisitos
- Node.js 18+ instalado no PC
- App **Expo Go** instalado no seu celular (Play Store / App Store) — gratuito
- PC e celular na mesma rede Wi-Fi

### Passo a passo
1. Abra o cmd dentro da pasta `rota-facil`
2. Rode: `npm install`
3. Rode: `npx expo start`
4. Vai aparecer um **QR Code** no terminal
5. Abra o app **Expo Go** no celular e escaneie o QR Code
6. O app abre direto no seu celular, ao vivo — qualquer alteração no código atualiza na hora

Não precisa de Android Studio nem Xcode para testar assim.

## Se quiser rodar num emulador (opcional, mais avançado)
- Android: instale o Android Studio, crie um emulador, rode `npx expo start` e aperte `a`
- iOS (só em Mac): rode `npx expo start` e aperte `i`

## Funcionalidades
- Cadastro de entregas (cliente, endereço, telefone, prazo, observações)
- Mudança de status com um toque (pendente, em rota, entregue, cancelada)
- Botão para abrir o endereço direto no Google Maps
- Botão para ligar direto para o cliente
- Filtros por status e resumo do dia (total, entregues, pendentes)
- Dados salvos no próprio celular (AsyncStorage) — funciona sem internet

## Erros comuns
| Erro | Solução |
|---|---|
| QR Code não conecta | Confirme que o PC e o celular estão na mesma rede Wi-Fi |
| `Cannot find module` | Rode `npm install` antes de `npx expo start` |
| Tela branca no Expo Go | Feche e abra o app de novo, ou dê refresh puxando a tela pra baixo |
