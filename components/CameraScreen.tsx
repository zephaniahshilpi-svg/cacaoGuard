import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { X, Zap } from 'lucide-react-native';
import { CameraOverlay } from '@/components/CameraOverlay';
import * as Haptics from 'expo-haptics';

interface CameraScreenProps {
  onCapture: (uri: string) => void;
  onBack: () => void;
}

export const CameraScreen: React.FC<CameraScreenProps> = ({ onCapture, onBack }) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [flash, setFlash] = useState<'off' | 'on'>('off');
  const cameraRef = useRef<CameraView>(null);
  const { width, height } = Dimensions.get('window');

  if (!permission) {
    return (
      <View className="flex-1 bg-parchment items-center justify-center">
        <Text className="text-soil-brown font-manrope">Loading camera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View className="flex-1 bg-parchment items-center justify-center px-8">
        <Text className="text-cacao-green font-bricolage text-2xl text-center mb-4">
          Camera Access Required
        </Text>
        <Text className="text-soil-brown font-manrope text-base text-center mb-8">
          CacaoGuard needs camera access to scan your cacao pods for disease detection.
        </Text>
        <TouchableOpacity
          onPress={requestPermission}
          className="bg-cacao-green rounded-xl px-8 py-4"
        >
          <Text className="text-parchment font-bricolage text-lg">
            Grant Permission
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleCapture = async () => {
    if (!cameraRef.current) return;

    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
      });
      if (photo?.uri) {
        onCapture(photo.uri);
      }
    } catch (error) {
      console.error('Error taking picture:', error);
    }
  };

  const toggleFlash = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setFlash(flash === 'off' ? 'on' : 'off');
  };

  return (
    <View className="flex-1 bg-black">
      <CameraView
        ref={cameraRef}
        style={{ width, height }}
        facing="back"
        flash={flash}
      >
        <CameraOverlay />

        {/* Top Controls */}
        <View className="absolute top-0 left-0 right-0 pt-16 px-6 flex-row justify-between items-center">
          <TouchableOpacity
            onPress={onBack}
            className="w-12 h-12 rounded-full bg-charcoal/60 items-center justify-center"
          >
            <X size={24} color="#F5E6D3" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={toggleFlash}
            className="w-12 h-12 rounded-full items-center justify-center"
            style={{ backgroundColor: flash === 'on' ? '#2D5016' : 'rgba(26, 26, 26, 0.6)' }}
          >
            <Zap size={24} color="#F5E6D3" fill={flash === 'on' ? '#F5E6D3' : 'none'} />
          </TouchableOpacity>
        </View>

        {/* Instructions */}
        <View className="absolute top-32 left-0 right-0 items-center px-8">
          <View className="bg-charcoal/80 rounded-xl px-6 py-3">
            <Text className="text-parchment font-manrope-semibold text-base text-center">
              Position pod within the frame
            </Text>
          </View>
        </View>

        {/* Capture Button */}
        <View className="absolute bottom-0 left-0 right-0 pb-12 items-center">
          <TouchableOpacity
            onPress={handleCapture}
            activeOpacity={0.95}
            className="w-20 h-20 rounded-full bg-parchment items-center justify-center"
            style={{
              shadowColor: '#F5E6D3',
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.5,
              shadowRadius: 10,
              elevation: 8,
            }}
          >
            <View className="w-16 h-16 rounded-full bg-cacao-green" />
          </TouchableOpacity>
          <Text className="text-parchment font-manrope-semibold text-base mt-4">
            Tap to Capture
          </Text>
        </View>
      </CameraView>
    </View>
  );
};
