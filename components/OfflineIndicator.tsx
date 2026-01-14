import React from 'react';
import { View, Text } from 'react-native';
import { Wifi, WifiOff } from 'lucide-react-native';

interface OfflineIndicatorProps {
  isOnline: boolean;
  queueCount: number;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ isOnline, queueCount }) => {
  if (isOnline && queueCount === 0) return null;

  return (
    <View className="bg-soil-brown px-4 py-3 flex-row items-center justify-between">
      <View className="flex-row items-center gap-2">
        {isOnline ? (
          <Wifi size={20} color="#F5E6D3" />
        ) : (
          <WifiOff size={20} color="#F5E6D3" />
        )}
        <Text className="text-parchment font-manrope-semibold text-base">
          {isOnline ? 'Syncing...' : 'Offline Mode'}
        </Text>
      </View>
      {queueCount > 0 && (
        <View className="bg-parchment rounded-full px-3 py-1">
          <Text className="text-soil-brown font-manrope-semibold text-sm">
            {queueCount} pending
          </Text>
        </View>
      )}
    </View>
  );
};
