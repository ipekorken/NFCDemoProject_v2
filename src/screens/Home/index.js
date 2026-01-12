import {CustomButton, Wrapper} from '@/components';
import {theme} from '@/config';
import {useNavigation} from '@react-navigation/native';
import {View, Text, Pressable, Spinner, HStack} from 'native-base';
import React, {useState} from 'react';
import {Animated, Easing} from 'react-native';
import NfcManager, {NfcTech} from 'react-native-nfc-manager';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const Home = () => {
  const navigation = useNavigation();
  const colors = theme?.colors?.app;
  const [animation] = useState(new Animated.Value(0));
  const [isPressedScan, setIsPressedScan] = useState(false);
  const [isScanComplete, setIsScanComplete] = useState(false);
  const [nfcData, setNfcData] = useState({
    uid: null,
    technologies: null,
    type: null,
    tnf: null,
    payload: null,
    canMakeReadOnly: null,
    isWritable: null,
    maxSize: null,
  });

  function runScanIconAnimation() {
    Animated.timing(animation, {
      toValue: 1,
      duration: 5000,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();
  }

  const interpolateColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [colors?.frame, colors?.secondary],
  });

  const animatedStyle = {
    backgroundColor: isPressedScan ? interpolateColor : colors?.frame,
  };

  async function handlePressScan() {
    setIsScanComplete(false);
    setIsPressedScan(true);
    runScanIconAnimation();
    try {
      await NfcManager.requestTechnology(NfcTech.Ndef);
      const NfcData = await NfcManager.getTag();
      const nfcId = NfcData?.id;
      const nfcTech = NfcData?.techTypes?.map((i, k) => {
        return i?.replace(/android\.nfc\.tech\./, '');
      });
      const nfcPayload = NfcData?.ndefMessage[0]?.payload;
      const nfcType = NfcData?.ndefMessage[0]?.type?.reduce(
        (acc, byte) => acc + String.fromCharCode(byte),
        '',
      );

      const selectedNfcType =
        nfcType == 'application/vnd.wfa.wsc'
          ? 'wifi'
          : nfcType == 'T'
          ? 'text'
          : nfcType == 'text/vcard'
          ? 'vcard'
          : nfcType == 'U'
          ? 'uri'
          : 'unknown';
      const nfcTnf = NfcData?.ndefMessage[0]?.tnf;

      setNfcData({
        uid: nfcId,
        technologies: nfcTech,
        type: selectedNfcType,
        tnf: nfcTnf,
        payload: nfcPayload,
        canMakeReadOnly: NfcData?.canMakeReadOnly,
        isWritable: NfcData?.isWritable,
        maxSize: NfcData?.maxSize,
      });

      setIsScanComplete(true);
    } catch (error) {
      console.log('handlePressScan errror: ', error);
    } finally {
      NfcManager.cancelTechnologyRequest();
      setIsPressedScan(false);
      Animated.timing(animation, {
        toValue: 0,
        duration: 0,
        useNativeDriver: false,
      }).start();
    }
  }

  function handleCancelScan() {
    NfcManager.cancelTechnologyRequest();
    setIsPressedScan(false);
    Animated.timing(animation, {
      toValue: 0,
      duration: 0,
      useNativeDriver: false,
    }).start();
  }

  function goNfcTagResult() {
    navigation.navigate('ViewTag', {data: nfcData});
  }

  return (
    <Wrapper left={'logo'}>
      <View flex={1} alignItems={'center'} justifyContent={'center'}>
        <Animated.View
          style={[animatedStyle, {borderRadius: 20, marginBottom: 15}]}>
          <Icon
            name="nfc"
            // color={isPressedScan ? colors?.secondary : colors?.frame}
            color={colors?.black}
            size={150}
          />
        </Animated.View>
        {isPressedScan ? (
          <HStack>
            <Text bold fontSize={'md'} color={colors?.text}>
              Scanning
            </Text>
            <Spinner ml={3} size={'sm'} color={colors?.text} />
          </HStack>
        ) : (
          <Text bold fontSize={'md'} color={colors?.text}>
            {isScanComplete ? 'Complete' : 'Ready to Scan'}
          </Text>
        )}
        {!isScanComplete && !isPressedScan && <View h={10} my={5}></View>}
        {isScanComplete && (
          <Pressable
            h={10}
            onPress={goNfcTagResult}
            flexDirection={'row'}
            alignItems={'center'}
            _pressed={{opacity: 0.8}}
            my={5}
            borderWidth={1}
            px={5}
            borderRadius={'sm'}
            borderColor={colors?.primary}>
            <Text mr={2} bold fontSize={'sm'} color={colors?.text}>
              Show NFC Tag Result
            </Text>
            <Icon name="arrow-right-box" color={colors?.text} size={20} />
          </Pressable>
        )}
        {!isScanComplete && isPressedScan && (
          <Pressable
            h={10}
            onPress={handleCancelScan}
            flexDirection={'row'}
            alignItems={'center'}
            _pressed={{opacity: 0.8}}
            my={5}
            borderWidth={1}
            px={5}
            borderRadius={'sm'}
            borderColor={colors?.primary}>
            <Text bold fontSize={'sm'} color={colors?.text}>
              Cancel
            </Text>
          </Pressable>
        )}
        <CustomButton onPress={handlePressScan} btnTxt={'SCAN NFC'} />
      </View>
    </Wrapper>
  );
};

export default Home;
