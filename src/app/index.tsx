import { StyleSheet, Text, View } from 'react-native';

type Ponto = {
  id: string;
  nome: string;
  endereco: string;
  horario: string;
  recebeDistribui: string;
};

const pontosMock: Ponto[] = [
  {
    id: '1',
    nome: 'Ponto Central',
    endereco: 'Rua das Flores, 120 - Centro',
    horario: 'Segunda a sexta, das 8h às 17h',
    recebeDistribui:
      'Recebe alimentos não perecíveis e roupas. Distribui cestas básicas e roupas.',
  },
  {
    id: '2',
    nome: 'Ponto Vila Esperança',
    endereco: 'Avenida Esperança, 450 - Vila Esperança',
    horario: 'Terças e quintas, das 9h às 16h',
    recebeDistribui:
      'Recebe alimentos, produtos de higiene e roupas infantis. Distribui alimentos e roupas para famílias cadastradas.',
  },
  {
    id: '3',
    nome: 'Ponto Jardim Novo',
    endereco: 'Rua das Acácias, 85 - Jardim Novo',
    horario: 'Sábados, das 8h às 13h',
    recebeDistribui:
      'Recebe alimentos frescos e roupas. Distribui alimentos e kits de roupas.',
  },
];

function PontoItem({ ponto }: { ponto: Ponto }) {
  return (
    <View style={styles.item}>
      <Text style={styles.nome}>{ponto.nome}</Text>
      <Text style={styles.endereco}>{ponto.endereco}</Text>
      <Text style={styles.horario}>{ponto.horario}</Text>
    </View>
  );
}

function DetalhePonto({ ponto }: { ponto: Ponto }) {
  return (
    <View style={styles.detalhe}>
      <Text style={styles.nomeDetalhe}>{ponto.nome}</Text>

      <Text style={styles.label}>Endereço</Text>
      <Text style={styles.texto}>{ponto.endereco}</Text>

      <Text style={styles.label}>Dias e horários</Text>
      <Text style={styles.texto}>{ponto.horario}</Text>

      <Text style={styles.label}>O que recebe/distribui</Text>
      <Text style={styles.texto}>{ponto.recebeDistribui}</Text>
    </View>
  );
}

export default function App() {
  const pontoSelecionado = pontosMock[0];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Instituto Mão Amiga</Text>

      <Text style={styles.subtitulo}>Pontos de coleta e distribuição</Text>

      {pontosMock.map((ponto) => (
        <PontoItem
          key={ponto.id}
          ponto={ponto}
        />
      ))}

      <DetalhePonto ponto={pontoSelecionado} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1B5E20',
    marginBottom: 6,
  },

  subtitulo: {
    fontSize: 16,
    color: '#555555',
    marginBottom: 20,
  },

  item: {
    padding: 14,
    marginBottom: 12,
    backgroundColor: '#F1F8E9',
    borderRadius: 8,
  },

  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B5E20',
  },

  endereco: {
    fontSize: 14,
    color: '#444444',
    marginTop: 5,
  },

  horario: {
    fontSize: 14,
    color: '#555555',
    marginTop: 4,
  },

  detalhe: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#E8F5E9',
    borderRadius: 8,
  },

  nomeDetalhe: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1B5E20',
    marginBottom: 16,
  },

  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 10,
    marginBottom: 4,
  },

  texto: {
    fontSize: 15,
    color: '#555555',
    lineHeight: 21,
  },
});