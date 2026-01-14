import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, RefreshControl } from 'react-native';
import { Camera, History as HistoryIcon, Leaf } from 'lucide-react-native';
import { OfflineIndicator } from '@/components/OfflineIndicator';
import { useNetworkStatus } from '@/utils/network';
import { loadScans, getQueuedScans, clearQueue, saveScans } from '@/utils/storage';
import { DiagnosisResult } from '@/types/diagnosis';
import * as Haptics from 'expo-haptics';

interface DashboardScreenProps {
  onNavigate: (screen: 'camera' | 'history') => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({ onNavigate }) => {
  const isOnline = useNetworkStatus();
  const [queueCount, setQueueCount] = useState(0);
  const [recentScans, setRecentScans] = useState<DiagnosisResult[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    const queue = await getQueuedScans();
    const scans = await loadScans();
    setQueueCount(queue.length);
    setRecentScans(scans.slice(0, 3));
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (isOnline && queueCount > 0) {
      // Simulate sync
      setTimeout(async () => {
        const queue = await getQueuedScans();
        const scans = await loadScans();
        const updatedScans = scans.map(scan => ({ ...scan, synced: true }));
        await saveScans(updatedScans);
        await clearQueue();
        await loadData();
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }, 2000);
    }
  }, [isOnline, queueCount]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    if (isOnline && queueCount > 0) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    setRefreshing(false);
  };

  const handleScanPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onNavigate('camera');
  };

  const handleHistoryPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onNavigate('history');
  };

  return (
    <View className="flex-1 bg-parchment">
      <OfflineIndicator isOnline={isOnline} queueCount={queueCount} />
      
      <ScrollView 
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View className="px-6 pt-16 pb-8">
          <View className="flex-row items-center mb-2">
            <Leaf size={32} color="#2D5016" />
            <Text className="text-cacao-green font-bricolage text-4xl ml-3">
              CacaoGuard
            </Text>
          </View>
          <Text className="text-soil-brown font-manrope text-base">
            Protecting your cacao harvest with AI
          </Text>
        </View>

        {/* Scan Button */}
        <View className="px-6 mb-8">
          <TouchableOpacity
            onPress={handleScanPress}
            activeOpacity={0.95}
            className="bg-cacao-green rounded-xl p-8 items-center shadow-lg"
            style={{
              shadowColor: '#2D5016',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.12,
              shadowRadius: 8,
              elevation: 4,
            }}
          >
            <Camera size={48} color="#F5E6D3" strokeWidth={2.5} />
            <Text className="text-parchment font-bricolage text-2xl mt-4">
              Scan Cacao Pod
            </Text>
            <Text className="text-parchment/80 font-manrope text-sm mt-2">
              Tap to capture and diagnose
            </Text>
          </TouchableOpacity>
        </View>

        {/* Recent Activity */}
        <View className="px-6">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-cacao-green font-bricolage text-xl">
              Recent Activity
            </Text>
            <TouchableOpacity onPress={handleHistoryPress}>
              <Text className="text-soil-brown font-manrope-semibold text-sm">
                View All
              </Text>
            </TouchableOpacity>
          </View>

          {recentScans.length === 0 ? (
            <View className="bg-white/50 rounded-xl p-8 items-center">
              <HistoryIcon size={40} color="#8B4513" />
              <Text className="text-soil-brown font-manrope-semibold text-base mt-4">
                No scans yet
              </Text>
              <Text className="text-soil-brown/70 font-manrope text-sm text-center mt-2">
                Start by scanning your first cacao pod
              </Text>
            </View>
          ) : (
            <View className="space-y-3">
              {recentScans.map((scan) => (
                <View
                  key={scan.id}
                  className="bg-white rounded-xl p-4 flex-row items-center"
                  style={{
                    shadowColor: '#2D5016',
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.08,
                    shadowRadius: 4,
                    elevation: 2,
                  }}
                >
                  <View 
                    className="w-12 h-12 rounded-lg mr-4"
                    style={{ backgroundColor: scan.synced ? '#1B4D3E' : '#8B4513' }}
                  />
                  <View className="flex-1">
                    <Text className="text-charcoal font-manrope-semibold text-base">
                      {scan.disease}
                    </Text>
                    <Text className="text-slate-gray font-manrope text-sm">
                      {new Date(scan.timestamp).toLocaleDateString()}
                    </Text>
                  </View>
                  <Text className="text-soil-brown font-manrope-semibold text-lg">
                    {Math.round(scan.confidence * 100)}%
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>

        <View className="h-8" />
      </ScrollView>
    </View>
  );
};
