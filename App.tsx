import React, { useEffect, useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import RootNavigation from './src/navigation/RootNavigation';
import { Provider } from 'react-redux';
import { store } from './src/store/Store';
import { ThemeProvider, useTheme } from './src/theme/ThemeProvider';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashAnimation from './src/screens/splash/SplashAnimation';
import RNBootSplash from "react-native-bootsplash";   // 👈 add this

function AppContent() {
  const { theme } = useTheme();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // 1) Hide native bootsplash immediately once JS is ready
    RNBootSplash.hide({ fade: true });  // 👈 important

    // 2) Show your custom animation for 7s
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 7000);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashAnimation />;
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} />
      <RootNavigation />
    </View>
  );
}

function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
