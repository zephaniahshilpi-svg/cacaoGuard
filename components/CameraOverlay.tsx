import React from 'react';
import { View } from 'react-native';

export const CameraOverlay: React.FC = () => {
  return (
    <View className="absolute inset-0 pointer-events-none">
      {/* Vertical lines */}
      <View className="absolute w-px bg-white/30" style={{ left: '33.33%', top: 0, bottom: 0 }} />
      <View className="absolute w-px bg-white/30" style={{ left: '66.66%', top: 0, bottom: 0 }} />
      
      {/* Horizontal lines */}
      <View className="absolute h-px bg-white/30" style={{ top: '33.33%', left: 0, right: 0 }} />
      <View className="absolute h-px bg-white/30" style={{ top: '66.66%', left: 0, right: 0 }} />
      
      {/* Corner guides */}
      <View className="absolute top-16 left-8">
        <View className="w-8 h-1 bg-cacao-green" />
        <View className="w-1 h-8 bg-cacao-green" />
      </View>
      <View className="absolute top-16 right-8">
        <View className="w-8 h-1 bg-cacao-green absolute right-0" />
        <View className="w-1 h-8 bg-cacao-green absolute right-0" />
      </View>
      <View className="absolute bottom-16 left-8">
        <View className="w-1 h-8 bg-cacao-green absolute bottom-0" />
        <View className="w-8 h-1 bg-cacao-green absolute bottom-0" />
      </View>
      <View className="absolute bottom-16 right-8">
        <View className="w-1 h-8 bg-cacao-green absolute bottom-0 right-0" />
        <View className="w-8 h-1 bg-cacao-green absolute bottom-0 right-0" />
      </View>
    </View>
  );
};
