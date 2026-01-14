import React, { useState } from "react";
import { View, StatusBar } from "react-native";
import {
  useFonts,
  BricolageGrotesque_800ExtraBold,
} from "@expo-google-fonts/bricolage-grotesque";
import {
  Manrope_400Regular,
  Manrope_600SemiBold,
} from "@expo-google-fonts/manrope";
import { DashboardScreen } from "@/components/DashboardScreen";
import { CameraScreen } from "@/components/CameraScreen";
import { DiagnosisScreen } from "@/components/DiagnosisScreen";
import { HistoryScreen } from "@/components/HistoryScreen";
import { ProcessingLoader } from "@/components/ProcessingLoader";
import { DiagnosisResult } from "@/types/diagnosis";
import { mockAIAnalysis, diseaseInterventions } from "@/utils/disease";
import { addScan, addToQueue } from "@/utils/storage";
import { useNetworkStatus } from "@/utils/network";
import "@/global.css";

type Screen = "dashboard" | "camera" | "processing" | "diagnosis" | "history";

export default function HomeScreen() {
  const [fontsLoaded] = useFonts({
    BricolageGrotesque_800ExtraBold,
    Manrope_400Regular,
    Manrope_600SemiBold,
  });

  const [currentScreen, setCurrentScreen] = useState<Screen>("dashboard");
  const [currentResult, setCurrentResult] = useState<DiagnosisResult | null>(
    null,
  );
  const isOnline = useNetworkStatus();

  if (!fontsLoaded) {
    return null;
  }

  const handleCapture = async (uri: string) => {
    setCurrentScreen("processing");

    // Simulate AI processing delay
    setTimeout(async () => {
      const { disease, confidence } = mockAIAnalysis(uri);

      const result: DiagnosisResult = {
        id: Date.now().toString(),
        imageUri: uri,
        disease,
        confidence,
        timestamp: Date.now(),
        intervention: diseaseInterventions[disease],
        synced: isOnline,
      };

      await addScan(result);

      if (!isOnline) {
        await addToQueue(result);
      }

      setCurrentResult(result);
      setCurrentScreen("diagnosis");
    }, 2500);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "camera":
        return (
          <CameraScreen
            onCapture={handleCapture}
            onBack={() => setCurrentScreen("dashboard")}
          />
        );

      case "processing":
        return <ProcessingLoader />;

      case "diagnosis":
        return currentResult ? (
          <DiagnosisScreen
            result={currentResult}
            onClose={() => {
              setCurrentScreen("dashboard");
              setCurrentResult(null);
            }}
          />
        ) : null;

      case "history":
        return (
          <HistoryScreen
            onBack={() => setCurrentScreen("dashboard")}
            onViewDetails={(result) => {
              setCurrentResult(result);
              setCurrentScreen("diagnosis");
            }}
          />
        );

      default:
        return (
          <DashboardScreen onNavigate={(screen) => setCurrentScreen(screen)} />
        );
    }
  };

  return (
    <View className="flex-1">
      <StatusBar barStyle="dark-content" backgroundColor="#F5E6D3" />
      {renderScreen()}
      <View className="bg-white w-[80px] h-[80px]"></View>
    </View>
  );
}
