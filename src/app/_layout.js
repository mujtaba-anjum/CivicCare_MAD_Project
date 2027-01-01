import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ReportsProvider } from '../context/ReportsContext';
import { SessionProvider } from '../context/SessionContext';
import { colors } from '../theme/theme';

export default function RootLayout() {
  return (
    <SessionProvider>
      <ReportsProvider>
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: colors.surface },
            headerTintColor: colors.primaryText,
            headerShadowVisible: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        >
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="register" options={{ title: 'Create Account' }} />
          <Stack.Screen name="my-reports" options={{ headerShown: false }} />
          <Stack.Screen name="all-reports" options={{ headerShown: false }} />
          <Stack.Screen name="residents" options={{ title: 'Residents' }} />
          <Stack.Screen name="new-report" options={{ title: 'New Report' }} />
          <Stack.Screen name="report/[id]" options={{ title: 'Report Details' }} />
        </Stack>
        <StatusBar style="dark" />
      </ReportsProvider>
    </SessionProvider>
  );
}
