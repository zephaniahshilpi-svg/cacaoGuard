import AsyncStorage from '@react-native-async-storage/async-storage';
import { DiagnosisResult } from '@/types/diagnosis';

const STORAGE_KEY = '@cacaoguard_scans';
const QUEUE_KEY = '@cacaoguard_queue';

export const saveScans = async (scans: DiagnosisResult[]) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(scans));
  } catch (error) {
    console.error('Error saving scans:', error);
  }
};

export const loadScans = async (): Promise<DiagnosisResult[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading scans:', error);
    return [];
  }
};

export const addScan = async (scan: DiagnosisResult) => {
  const scans = await loadScans();
  scans.unshift(scan);
  await saveScans(scans);
};

export const deleteScan = async (id: string) => {
  const scans = await loadScans();
  const filtered = scans.filter(scan => scan.id !== id);
  await saveScans(filtered);
};

export const getQueuedScans = async (): Promise<DiagnosisResult[]> => {
  try {
    const data = await AsyncStorage.getItem(QUEUE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading queue:', error);
    return [];
  }
};

export const addToQueue = async (scan: DiagnosisResult) => {
  const queue = await getQueuedScans();
  queue.push(scan);
  try {
    await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
  } catch (error) {
    console.error('Error adding to queue:', error);
  }
};

export const clearQueue = async () => {
  try {
    await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify([]));
  } catch (error) {
    console.error('Error clearing queue:', error);
  }
};
