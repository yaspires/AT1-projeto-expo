import { useColorScheme as useDeviceColorScheme } from 'react-native';

export function useColorScheme(): 'light' | 'dark' | null {
  return useDeviceColorScheme();
}


