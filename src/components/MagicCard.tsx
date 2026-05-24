import { View, Text, StyleSheet } from 'react-native';

export default function MagicCard({ title, children }: any) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1E0B36', // Roxo bem escuro
    padding: 16,
    borderRadius: 20,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#7B2CBF', // Borda neon roxa
    shadowColor: '#7B2CBF',
    shadowOpacity: 0.3,
    elevation: 5,
  },
  title: {
    color: '#E0AAFF',
    fontWeight: 'bold',
    marginBottom: 10,
    fontSize: 18,
    textTransform: 'uppercase'
  },
});