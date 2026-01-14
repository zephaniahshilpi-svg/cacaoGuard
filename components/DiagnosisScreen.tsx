import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Animated } from 'react-native';
import { X, ChevronDown, ChevronUp } from 'lucide-react-native';
import { DiagnosisResult } from '@/types/diagnosis';
import { diseaseColors, diseaseInterventions } from '@/utils/disease';
import { ConfidenceMeter } from '@/components/ConfidenceMeter';
import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';

interface DiagnosisScreenProps {
  result: DiagnosisResult;
  onClose: () => void;
}

export const DiagnosisScreen: React.FC<DiagnosisScreenProps> = ({ result, onClose }) => {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [interventionExpanded, setInterventionExpanded] = useState(false);
  
  const fadeAnim = new Animated.Value(0);
  const slideAnim = new Animated.Value(30);

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    
    // Staggered animation
    Animated.stagger(133, [
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const diseaseColor = diseaseColors[result.disease];

  const toggleBreakdown = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setShowBreakdown(!showBreakdown);
  };

  const toggleIntervention = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setInterventionExpanded(!interventionExpanded);
  };

  return (
    <View className="flex-1 bg-parchment">
      {/* Header */}
      <View className="pt-16 px-6 pb-4 flex-row justify-between items-center">
        <Text className="text-cacao-green font-bricolage text-2xl">
          Diagnosis Results
        </Text>
        <TouchableOpacity
          onPress={onClose}
          className="w-10 h-10 rounded-full bg-soil-brown/10 items-center justify-center"
        >
          <X size={24} color="#8B4513" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-6">
        {/* Image Preview */}
        <View className="mb-6">
          <Image
            source={{ uri: result.imageUri }}
            style={{
              width: '100%',
              height: 200,
              borderRadius: 12,
              borderWidth: 2,
              borderColor: diseaseColor,
            }}
            contentFit="cover"
          />
        </View>

        {/* Disease Name - Animated */}
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
          className="mb-6"
        >
          <View 
            className="rounded-xl p-6"
            style={{ 
              backgroundColor: diseaseColor + '15',
              borderWidth: 1,
              borderColor: diseaseColor,
            }}
          >
            <Text className="font-manrope text-sm mb-2" style={{ color: diseaseColor }}>
              DETECTED CONDITION
            </Text>
            <Text className="font-bricolage text-3xl" style={{ color: diseaseColor }}>
              {result.disease}
            </Text>
          </View>
        </Animated.View>

        {/* Confidence Score - Animated */}
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
          className="items-center mb-6"
        >
          <TouchableOpacity onPress={toggleBreakdown} activeOpacity={0.8}>
            <ConfidenceMeter confidence={result.confidence} color={diseaseColor} />
          </TouchableOpacity>
          <Text className="text-soil-brown font-manrope-semibold text-base mt-2">
            Confidence Score
          </Text>
          <Text className="text-soil-brown/70 font-manrope text-sm">
            Tap to see breakdown
          </Text>
        </Animated.View>

        {/* Confidence Breakdown */}
        {showBreakdown && (
          <View className="bg-white rounded-xl p-4 mb-6">
            <Text className="font-manrope-semibold text-base text-charcoal mb-3">
              Analysis Breakdown
            </Text>
            <View className="space-y-2">
              <View className="flex-row justify-between items-center py-2">
                <Text className="font-manrope text-sm text-slate-gray">Healthy</Text>
                <Text className="font-manrope-semibold text-sm text-charcoal">
                  {result.disease === 'Healthy' ? Math.round(result.confidence * 100) : Math.round((1 - result.confidence) * 33)}%
                </Text>
              </View>
              <View className="flex-row justify-between items-center py-2">
                <Text className="font-manrope text-sm text-slate-gray">Black Pod Rot</Text>
                <Text className="font-manrope-semibold text-sm text-charcoal">
                  {result.disease === 'Black Pod Rot' ? Math.round(result.confidence * 100) : Math.round((1 - result.confidence) * 33)}%
                </Text>
              </View>
              <View className="flex-row justify-between items-center py-2">
                <Text className="font-manrope text-sm text-slate-gray">Frosty Pod Rot</Text>
                <Text className="font-manrope-semibold text-sm text-charcoal">
                  {result.disease === 'Frosty Pod Rot' ? Math.round(result.confidence * 100) : Math.round((1 - result.confidence) * 34)}%
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Intervention Section - Animated */}
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
          className="mb-8"
        >
          <TouchableOpacity
            onPress={toggleIntervention}
            className="bg-white rounded-xl p-5"
            style={{
              shadowColor: '#2D5016',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.08,
              shadowRadius: 8,
              elevation: 3,
            }}
          >
            <View className="flex-row justify-between items-center">
              <Text className="text-cacao-green font-bricolage text-xl flex-1">
                Recommended Actions
              </Text>
              {interventionExpanded ? (
                <ChevronUp size={24} color="#2D5016" />
              ) : (
                <ChevronDown size={24} color="#2D5016" />
              )}
            </View>

            {interventionExpanded && (
              <View className="mt-4 pt-4 border-t border-soil-brown/10">
                <Text className="text-charcoal font-manrope text-base leading-6">
                  {diseaseInterventions[result.disease]}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </View>
  );
};
