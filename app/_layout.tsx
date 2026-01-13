import { SplashScreen, Stack } from "expo-router";

import * as Sentry from '@sentry/react-native';
import { useFonts } from "expo-font";
import { useEffect } from 'react';
import useAuthStore from "@/store/auth.store";

Sentry.init({
  dsn: 'https://580211f4e93a3fc02efb3eafd23c0926@o4510703113404416.ingest.us.sentry.io/4510703115042816',

  // Adds more context data to events (IP address, cookies, user, etc.)
  // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
  sendDefaultPii: true,

  // Enable Logs
  enableLogs: true,

  // Configure Session Replay
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1,
  integrations: [Sentry.mobileReplayIntegration(), Sentry.feedbackIntegration()],

  // uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: __DEV__,
});


export default Sentry.wrap(function RootLayout() {
    const {isLoading, fetchAuthenticatedUser, isAuthenticated} = useAuthStore();

    const [fontsLoaded, error] = useFonts({
        "Quicksand-Bold": require("../assets/fonts/Quicksand-Bold.ttf"),
        "Quicksand-Medium": require("../assets/fonts/Quicksand-Medium.ttf"),
        "Quicksand-Regular": require("../assets/fonts/Quicksand-Regular.ttf"),
        "Quicksand-SemiBold": require("../assets/fonts/Quicksand-SemiBold.ttf"),
        "Quicksand-Light": require("../assets/fonts/Quicksand-Light.ttf"),

    })


    useEffect(() => {
        if (error) throw error;

        if (fontsLoaded) SplashScreen.hideAsync()
    }, [fontsLoaded, error]);



    useEffect(() => {

        fetchAuthenticatedUser()
    }, []);

    if (!fontsLoaded || isLoading) return null;


    if (!isAuthenticated) {
        return (
            <Stack screenOptions={{headerShown: false}}>
                <Stack.Screen
                    name="(auth)"
                    options={{headerShown: false}}
                />
            </Stack>
        );
    }

    return (
        <Stack screenOptions={{headerShown: false}}>
            <Stack.Screen 
                name="(tabs)" 
                options={{headerShown: false}}
            />
        </Stack>
    );
});