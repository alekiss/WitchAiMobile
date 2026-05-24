import React, { useState } from 'react';
import {
  View, TextInput, TouchableOpacity, Text,
  ScrollView, StyleSheet, ActivityIndicator, Keyboard, Alert
} from 'react-native';
import { askOracle } from '../services/aiService';
import MagicCard from '../components/MagicCard';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

export default function OracleScreen() {
  const [input, setInput] = useState('');
  const [res, setRes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleMagic = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setRes('');
    Keyboard.dismiss();

    try {
      const rawResponse = await askOracle(input);

      const cleanResponse = rawResponse
        .replace(/[#*]/g, '') 
        .replace(/\n\s*\n/g, '\n\n')
        .trim();

      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setRes(cleanResponse);
    } catch (error: any) {
      console.log('ERRO NO ORÁCULO:', error);
      Alert.alert("As névoas falharam", "Não foi possível conectar ao além: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="sparkles" size={24} color="#7B2CBF" />
        <Text style={styles.subtitle}>O que as sombras revelam hoje?</Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Sussurre sua pergunta aos astros..."
        placeholderTextColor="#666"
        onChangeText={setInput}
        value={input}
        multiline
      />

      <TouchableOpacity
        style={[styles.btn, loading && { opacity: 0.6 }]}
        onPress={handleMagic}
        disabled={loading}
      >
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator color="#E0AAFF" size="small" />
            <Text style={styles.btnText}> CANALIZANDO ENERGIA...</Text>
          </View>
        ) : (
          <Text style={styles.btnText}>CONSULTAR ORÁCULO</Text>
        )}
      </TouchableOpacity>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {res ? (
          <MagicCard title="Revelação">
            <Text style={styles.responseText}>{res}</Text>
          </MagicCard>
        ) : !loading && (
          <View style={styles.emptyState}>
            <Ionicons name="moon-outline" size={50} color="#3c1361" />
            <Text style={styles.emptyText}>O silêncio reina no submundo...</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

// Estilos mantidos exatamente como você gostou
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0014', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 20, gap: 10 },
  subtitle: { color: '#E0AAFF', fontSize: 16, fontStyle: 'italic' },
  input: {
    backgroundColor: '#1A0B2E', color: '#fff', padding: 18, borderRadius: 15,
    marginBottom: 15, borderWidth: 1, borderColor: '#3c1361', fontSize: 16,
    minHeight: 80, textAlignVertical: 'top'
  },
  btn: {
    backgroundColor: '#7B2CBF', padding: 18, borderRadius: 15, alignItems: 'center',
    shadowColor: '#7B2CBF', shadowOpacity: 0.5, shadowRadius: 10, elevation: 8
  },
  btnText: { color: '#fff', fontWeight: 'bold', letterSpacing: 1.5 },
  loadingContainer: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  scroll: { marginTop: 20 },
  responseText: { color: '#E0AAFF', fontSize: 16, lineHeight: 24 },
  emptyState: { alignItems: 'center', marginTop: 50, opacity: 0.5 },
  emptyText: { color: '#7B2CBF', marginTop: 10, fontSize: 14 }
});