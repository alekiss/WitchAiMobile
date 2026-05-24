import React, { useState } from 'react';
import { 
  View, Text, TouchableOpacity, Image, ScrollView, 
  StyleSheet, ActivityIndicator, Alert 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { askOracle } from '../services/aiService';
import MagicCard from '../components/MagicCard';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

export default function VisionScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVision = async (useCamera: boolean) => {
    const permission = useCamera 
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Acesso Negado", "A bruxa precisa de olhos para ver!");
      return;
    }

    const result = useCamera 
      ? await ImagePicker.launchCameraAsync({ base64: true, quality: 0.5 })
      : await ImagePicker.launchImageLibraryAsync({ base64: true, quality: 0.5 });

    if (!result.canceled) {
      const base64 = result.assets[0].base64;
      const uri = result.assets[0].uri;
      
      setImage(uri);
      setAnalysis('');
      setLoading(true);

      try {
        const prompt = "Analise este artefato místico na imagem e me diga quais energias ele emana e para que serve em um ritual. Responda em português de forma mística.";
        const response = await askOracle(prompt, base64!);
        
        const cleanResponse = response.replace(/[#*]/g, '').trim();
        
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setAnalysis(cleanResponse);
      } catch (error: any) {
        Alert.alert("Visão Turva", "As névoas impediram a leitura: " + error.message);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="eye" size={24} color="#7B2CBF" />
        <Text style={styles.subtitle}>O que o seu Terceiro Olho enxerga?</Text>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => handleVision(true)}>
          <Ionicons name="camera" size={28} color="#fff" />
          <Text style={styles.btnText}>CÂMERA</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconBtn} onPress={() => handleVision(false)}>
          <Ionicons name="images" size={28} color="#fff" />
          <Text style={styles.btnText}>GALERIA</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {image && (
          <View style={styles.imagePreviewContainer}>
            <Image source={{ uri: image }} style={styles.imagePreview} />
            {loading && (
              <View style={styles.overlayLoading}>
                <ActivityIndicator color="#E0AAFF" size="large" />
                <Text style={styles.loadingText}>DECIFRANDO AURA...</Text>
              </View>
            )}
          </View>
        )}

        {analysis ? (
          <MagicCard title="Percepção Espiritual">
            <Text style={styles.responseText}>{analysis}</Text>
          </MagicCard>
        ) : !loading && !image && (
          <View style={styles.emptyState}>
            <Ionicons name="aperture-outline" size={60} color="#3c1361" />
            <Text style={styles.emptyText}>Capture um objeto para análise...</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0014', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 25, gap: 10 },
  subtitle: { color: '#E0AAFF', fontSize: 16, fontStyle: 'italic' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  iconBtn: { 
    backgroundColor: '#7B2CBF', width: '48%', padding: 20, borderRadius: 15, 
    alignItems: 'center', gap: 8, elevation: 5 
  },
  btnText: { color: '#fff', fontSize: 12, fontWeight: 'bold', letterSpacing: 1 },
  scroll: { flex: 1 },
  imagePreviewContainer: { 
    width: '100%', height: 250, borderRadius: 20, overflow: 'hidden', 
    borderWidth: 2, borderColor: '#7B2CBF', marginBottom: 20, position: 'relative' 
  },
  imagePreview: { width: '100%', height: '100%', objectFit: 'cover' },
  overlayLoading: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 0, 20, 0.8)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  loadingText: { color: '#E0AAFF', marginTop: 10, fontWeight: 'bold', fontSize: 12 },
  responseText: { color: '#E0AAFF', fontSize: 16, lineHeight: 24 },
  emptyState: { alignItems: 'center', marginTop: 80, opacity: 0.4 },
  emptyText: { color: '#7B2CBF', marginTop: 10, fontSize: 14 }
});