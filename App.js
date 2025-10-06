import { StatusBar } from 'expo-status-bar';
import { StyleSheet,TouchableOpacity, Text, View, TextInput, Picker } from 'react-native';
import { useState } from 'react';
import { Checkbox, RadioButton } from 'react-native-paper';

export default function App() {
  const [unidade, setUnidade] = useState('');
  const [nome, setNome] = useState('');
  const [numero, setNumero] = useState('');
  const [endereco, setEndereco] = useState('');
  const [mussarela, setMussarela] = useState(false);
  const [calabresa, setCalabresa] = useState(false);
  const [portuguesa, setPortuguesa] = useState(false);
  const [frango, setFrango] = useState(false);
  const [borda, setBorda] = useState('');
  const [observacao, setObservacao] = useState('');

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 40, marginBottom: 20 }}>Pedido de Pizza</Text>
      <Text>Nome do cliente</Text>
      <TextInput
        value={nome}
        onChangeText={(texto) => setNome(texto)}
        placeholder="Ex:João Silva"
        style={{ borderWidth: 1, borderColor: '#000', padding: 10, marginBottom: 20, width: 200 }}
      />
      <Text>Telefone</Text>
      <TextInput
        value={numero}
        onChangeText={(texto) => setNumero(texto)}
        placeholder="Ex:(11) 99999-9999"
        style={{ borderWidth: 1, borderColor: '#000', padding: 10, marginBottom: 20, width: 200 }}
      />
      <Text>Endereço</Text>
      <TextInput
        value={endereco}
        onChangeText={(texto) => setEndereco(texto)}
        placeholder="Rua, número, bairro, etc"
        style={{ borderWidth: 1, borderColor: '#000', padding: 10, marginBottom: 20, width: 200 }}
      />

<Text>Tamanho da pizza: </Text>
      <RadioButton.Group onValueChange={op => setUnidade(op)} value={unidade}>
        <RadioButton.Item label="Pequena" value='1001' />
        <RadioButton.Item label="Média" value='1002' />
        <RadioButton.Item label="Grande" value='1003' />
      </RadioButton.Group>

      <Text style={{ marginTop: 20 }}>
        Sabores:
      </Text>

      <Checkbox.Item
        label="Mussarela"
        status={mussarela ? 'checked' : 'unchecked'}
        position="leading"
        onPress={() => setMussarela(!mussarela)}
      />

      <Checkbox.Item
        label="Calabresa"
        status={calabresa ? 'checked' : 'unchecked'}
        position="leading"
        onPress={() => setCalabresa(!calabresa)}
      />

      <Checkbox.Item
        label="Portuguesa"
        status={portuguesa ? 'checked' : 'unchecked'}
        position="leading"
        onPress={() => setPortuguesa(!portuguesa)}
      />
      <Checkbox.Item
        label="Frango com catupiry"
        status={frango ? 'checked' : 'unchecked'}
        position="leading"
        onPress={() => setFrango(!frango)}
      />
      <Text>Escolha uma borda </Text>
      <Picker selectedValue={borda}
              onValueChange={(opEscolhida, itemIndex)=> setBorda(opEscolhida)}>
        <Picker.Item label="Selecione" value=""/>
        <Picker.Item label="Cheddar" value="CH"/>
        <Picker.Item label="Catupiry" value="CA"/>
      </Picker>

      <Text>Observações: </Text>
      <TextInput
        value={observacao}
        onChangeText={(texto) => setObservacao(texto)}
        placeholder="Ex:Sem cebola, borda extra, recheada"
        style={{ borderWidth: 1, borderColor: '#000', padding: 10, marginBottom: 20, width: 200 }}
      />

      <TouchableOpacity onPress={()=>{}} style={styles.button}>
        <Text style={{color: '#fff', fontWeight: 800}}>Enviar Pedido</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  button:{
    backgroundColor: '#ff2c2c',
    width: '30%',
    padding: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'flex-start',
    justifyContent: 'center',
    padding: 20,
  },
});
