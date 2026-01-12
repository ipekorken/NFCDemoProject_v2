import React, {useEffect, useState} from 'react';
import {Box, NativeBaseProvider, Spinner, Text, View} from 'native-base';
import {NavigationContainer} from '@react-navigation/native';
import {theme} from '@/config';
import {AppStack} from '@/navigation';
import {AppContextProvider} from '@/context';
import {LogBox, Platform} from 'react-native';
import NfcManager from 'react-native-nfc-manager';
import {CustomHeader} from '@/components';
import {Provider} from 'react-redux';
import store from '@/redux/store';
import SplashScreen from 'react-native-splash-screen';
import mobileAds, {
  BannerAd,
  BannerAdSize,
} from 'react-native-google-mobile-ads';

const App = () => {
  const [isNFCSupported, setIsNFCSupported] = useState(null);
  const adUnitID =
    Platform.OS == 'android'
      ? 'ca-app-pub-8597025980213666/4216891651'
      : 'ca-app-pub-8597025980213666/4764574618';

  useEffect(() => {
    mobileAds().initialize();
    LogBox.ignoreAllLogs();
    SplashScreen.hide();
    const checkIsSupported = async () => {
      const deviceIsSupported = await NfcManager.isSupported();
      setTimeout(() => {
        setIsNFCSupported(deviceIsSupported);
      }, 500);
    };

    checkIsSupported();
  }, []);

  const Unsupported = () => {
    return (
      <>
        <Box bg={theme?.colors?.app?.background} safeAreaTop>
          <CustomHeader left={'logo'} />
        </Box>
        <View
          p={2.5}
          flex={1}
          bg={theme?.colors?.app?.background}
          justifyContent={'center'}
          alignItems={'center'}>
          {isNFCSupported == null ? (
            <Spinner size={'lg'} color={theme?.colors?.app?.primary} />
          ) : (
            <Text fontSize={'xl'} bold color={theme?.colors?.app?.text}>
              NFC technology is not supported by your device.
            </Text>
          )}
        </View>
      </>
    );
  };

  return (
    <AppContextProvider>
      <NavigationContainer>
        <NativeBaseProvider theme={theme}>
          <Provider store={store}>
            {!isNFCSupported ? <Unsupported /> : <AppStack />}
          </Provider>
          <BannerAd
            unitId={adUnitID}
            size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
          />
        </NativeBaseProvider>
      </NavigationContainer>
    </AppContextProvider>
  );
};

export default App;
