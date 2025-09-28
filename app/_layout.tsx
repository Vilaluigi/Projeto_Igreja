import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';



export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="home/modal" options={{ presentation: 'modal', headerShown: false }} />
        <Stack.Screen name="home/index" options={{ headerShown: false }} />
        <Stack.Screen name="Login/index" options={{ headerShown: false }} />
        <Stack.Screen name='Criar_Conta/index' options={{ headerShown: false }} />
        <Stack.Screen name='Home_Eventos/modal' options={{ presentation: 'modal', headerShown: false }} />
        <Stack.Screen name='Home_Eventos/index' options={{ headerShown: false }} />

      </Stack>
    </ThemeProvider>
  );
}
