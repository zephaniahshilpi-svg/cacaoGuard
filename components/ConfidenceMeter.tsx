import React, { useEffect, useRef } from 'react';
import { View, Animated } from 'react-native';

interface ConfidenceMeterProps {
  confidence: number;
  color: string;
}

export const ConfidenceMeter: React.FC<ConfidenceMeterProps> = ({ confidence, color }) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: confidence,
      duration: 400,
      useNativeDriver: false,
    }).start();
  }, [confidence]);

  const rotation = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View className="items-center justify-center" style={{ width: 120, height: 120 }}>
      <View 
        className="absolute rounded-full border-8"
        style={{ 
          width: 120, 
          height: 120,
          borderColor: '#E5D5C3',
        }}
      />
      <Animated.View
        className="absolute rounded-full border-8"
        style={{
          width: 120,
          height: 120,
          borderColor: color,
          borderTopColor: 'transparent',
          borderRightColor: 'transparent',
          transform: [{ rotate: rotation }],
        }}
      />
      <View className="absolute items-center justify-center">
        <Animated.Text 
          className="font-bricolage text-3xl"
          style={{ color }}
        >
          {animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: ['0%', `${Math.round(confidence * 100)}%`],
          })}
        </Animated.Text>
      </View>
    </View>
  );
};
