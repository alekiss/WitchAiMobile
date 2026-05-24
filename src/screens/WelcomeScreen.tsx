import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

export default function WelcomeScreen({ navigation }: any) {
  
  const startRitual = async () => {
    // Vibração ao clicar para dar sensação de poder
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    navigation.replace('MainTabs'); // 'Replace' impede que o usuário volte para a tela de início
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.content}>
        {/* Ícone Místico Central */}
        <View style={styles.logoContainer}>
          <View style={styles.glow} />
          <Ionicons name="moon" size={100} color="#7B2CBF" />
        </View>

        <Text style={styles.title}>Witch<Text style={{color: '#7B2CBF'}}>AI</Text></Text>
        
        <Text style={styles.description}>
          Seu grimaldo digital de 2026. Conecte-se com o além através da 
          inteligência artificial e decifre as névoas do destino.
        </Text>

        <View style={styles.features}>
          <View style={styles.featureItem}>
            <Ionicons name="chatbubble-ellipses-outline" size={20} color="#E0AAFF" />
            <Text style={styles.featureText}>Oráculo de Texto</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="eye-outline" size={20} color="#E0AAFF" />
            <Text style={styles.featureText}>Visão Multimodal</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.button} onPress={startRitual}>
          <Text style={styles.buttonText}>INICIAR RITUAL</Text>
          <Ionicons name="sparkles" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>© 2026 WitchAI Industries</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0014', justifyContent: 'center', alignItems: 'center', padding: 30 },
  content: { alignItems: 'center', width: '100%' },
  logoContainer: { marginBottom: 30, position: 'relative', justifyContent: 'center', alignItems: 'center' },
  glow: { 
    position: 'absolute', width: 150, height: 150, borderRadius: 75, 
    backgroundColor: '#7B2CBF', opacity: 0.2, shadowColor: '#7B2CBF', 
    shadowRadius: 50, shadowOpacity: 1, elevation: 20 
  },
  title: { fontSize: 50, fontWeight: 'bold', color: '#fff', marginBottom: 15, letterSpacing: 2 },
  description: { 
    color: '#b8a0c9', textAlign: 'center', fontSize: 16, 
    lineHeight: 24, marginBottom: 40, paddingHorizontal: 10 
  },
  features: { flexDirection: 'row', gap: 20, marginBottom: 50 },
  featureItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  featureText: { color: '#E0AAFF', fontSize: 14, fontWeight: '500' },
  button: { 
    backgroundColor: '#7B2CBF', flexDirection: 'row', paddingVertical: 20, 
    paddingHorizontal: 40, borderRadius: 50, alignItems: 'center', gap: 12,
    shadowColor: '#7B2CBF', shadowOpacity: 0.6, shadowRadius: 20, elevation: 10
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 18, letterSpacing: 2 },
  footer: { position: 'absolute', bottom: 30, color: '#3c1361', fontSize: 12, letterSpacing: 1 }
});