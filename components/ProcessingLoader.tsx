import React, { useEffect } from 'react';
import { View, Text, Animated } from 'react-native';

export const ProcessingLoader: React.FC = () => {
  const opacity = new Animated.Value(0.5);

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.5,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, []);

  return (
    <View className="flex-1 bg-parchment items-center justify-center px-8">
      <Animated.View style={{ opacity }} className="items-center">
        <View className="mb-8">
          <View className="w-20 h-20 rounded-full bg-cacao-green/20 items-center justify-center">
            <View className="w-12 h-12 rounded-full bg-cacao-green/40 items-center justify-center">
              <View className="w-6 h-6 rounded-full bg-cacao-green" />
            </View>
          </View>
        </View>
        <Text className="text-cacao-green font-bricolage text-2xl text-center">
          Analyzing Pod...
        </Text>
        <Text className="text-soil-brown font-manrope text-base text-center mt-4">
          Our AI is examining your cacao pod for signs of disease
        </Text>
      </Animated.View>
    </View>
  );
};
