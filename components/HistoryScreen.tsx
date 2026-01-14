import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { ArrowLeft, Trash2 } from 'lucide-react-native';
import { DiagnosisResult } from '@/types/diagnosis';
import { loadScans, deleteScan } from '@/utils/storage';
import { diseaseColors } from '@/utils/disease';
import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';

interface HistoryScreenProps {
  onBack: () => void;
  onViewDetails: (result: DiagnosisResult) => void;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({ onBack, onViewDetails }) => {
  const [scans, setScans] = useState<DiagnosisResult[]>([]);

  const loadHistory = async () => {
    const data = await loadScans();
    setScans(data);
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Scan',
      'Are you sure you want to delete this scan?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            await deleteScan(id);
            await loadHistory();
          },
        },
      ]
    );
  };

  return (
    <View className="flex-1 bg-parchment">
      {/* Header */}
      <View className="pt-16 px-6 pb-4 flex-row items-center">
        <TouchableOpacity
          onPress={onBack}
          className="w-10 h-10 rounded-full bg-soil-brown/10 items-center justify-center mr-4"
        >
          <ArrowLeft size={24} color="#8B4513" />
        </TouchableOpacity>
        <Text className="text-cacao-green font-bricolage text-2xl">
          Scan History
        </Text>
      </View>

      <ScrollView className="flex-1 px-6">
        {scans.length === 0 ? (
          <View className="mt-20 items-center px-8">
            <View className="w-20 h-20 rounded-full bg-soil-brown/10 items-center justify-center mb-4">
              <Trash2 size={32} color="#8B4513" />
            </View>
            <Text className="text-soil-brown font-bricolage text-xl text-center">
              No History Yet
            </Text>
            <Text className="text-soil-brown/70 font-manrope text-base text-center mt-2">
              Your scan history will appear here
            </Text>
          </View>
        ) : (
          <View className="space-y-4">
            {scans.map((scan) => {
              const diseaseColor = diseaseColors[scan.disease];
              return (
                <TouchableOpacity
                  key={scan.id}
                  onPress={() => onViewDetails(scan)}
                  activeOpacity={0.8}
                  className="bg-white rounded-xl overflow-hidden"
                  style={{
                    shadowColor: '#2D5016',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.08,
                    shadowRadius: 8,
                    elevation: 3,
                  }}
                >
                  <View className="flex-row">
                    {/* Thumbnail */}
                    <View
                      style={{
                        width: 100,
                        height: 120,
                        borderRightWidth: 2,
                        borderColor: diseaseColor,
                      }}
                    >
                      <Image
                        source={{ uri: scan.imageUri }}
                        style={{ width: '100%', height: '100%' }}
                        contentFit="cover"
                      />
                    </View>

                    {/* Details */}
                    <View className="flex-1 p-4 justify-between">
                      <View>
                        <View className="flex-row items-center justify-between mb-2">
                          <View
                            className="px-3 py-1 rounded-full"
                            style={{ backgroundColor: diseaseColor + '20' }}
                          >
                            <Text
                              className="font-manrope-semibold text-xs"
                              style={{ color: diseaseColor }}
                            >
                              {scan.disease}
                            </Text>
                          </View>
                          {!scan.synced && (
                            <View className="px-2 py-1 bg-soil-brown/20 rounded">
                              <Text className="text-soil-brown font-manrope text-xs">
                                Queued
                              </Text>
                            </View>
                          )}
                        </View>
                        <Text className="text-slate-gray font-manrope text-sm">
                          {new Date(scan.timestamp).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </Text>
                        <Text className="text-slate-gray/70 font-manrope text-xs">
                          {new Date(scan.timestamp).toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </Text>
                      </View>

                      <View className="flex-row items-center justify-between mt-2">
                        <Text className="text-charcoal font-manrope-semibold text-lg">
                          {Math.round(scan.confidence * 100)}% confident
                        </Text>
                        <TouchableOpacity
                          onPress={(e) => {
                            e.stopPropagation();
                            handleDelete(scan.id);
                          }}
                          className="w-8 h-8 items-center justify-center"
                        >
                          <Trash2 size={20} color="#8B4513" />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        <View className="h-8" />
      </ScrollView>
    </View>
  );
};
