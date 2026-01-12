import {CustomButton, CustomInput, Wrapper} from '@/components';
import {theme} from '@/config';
import {calculateByteSize} from '@/utils';
import Geolocation from '@react-native-community/geolocation';
import {useNavigation} from '@react-navigation/native';
import {HStack, Pressable, Text, View} from 'native-base';
import React, {useState} from 'react';
import {Keyboard, Platform} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import NfcManager, {Ndef, NfcTech} from 'react-native-nfc-manager';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const NdefLocation = () => {
  const navigation = useNavigation();
  const colors = theme?.colors?.app;
  const [writing, setWriting] = useState(false);
  const [lat, setLat] = useState('');
  const [long, setLong] = useState('');
  const [locationLabel, setLocationLabel] = useState('');
  const [size, setSize] = useState(0);

  function getCurrentLocation() {
    Geolocation.getCurrentPosition(position => {
      setLat(position?.coords?.latitude.toString());
      setLong(position?.coords?.longitude.toString());
    });
  }

  async function handleWriteLocation() {
    Keyboard.dismiss();
    setWriting(true);
    let result = false;
    const scheme = Platform.select({
      ios: 'maps://0,0?q=',
      android: 'geo:0,0?q=',
    });
    const latLng = `${lat},${long}`;
    setSize(
      calculateByteSize(
        Platform.select({
          ios: `${scheme}${locationLabel}@${latLng}`,
          android: `${scheme}${latLng}(${locationLabel})`,
        }),
      ),
    );
    try {
      await NfcManager.requestTechnology(NfcTech.Ndef);

      const bytes = Ndef.encodeMessage([
        Ndef.uriRecord(
          Platform.select({
            ios: `${scheme}${locationLabel}@${latLng}`,
            android: `${scheme}${latLng}(${locationLabel})`,
          }),
        ),
      ]);

      if (bytes) {
        await NfcManager.ndefHandler.writeNdefMessage(bytes);
        result = true;
        navigation.navigate('NdefTypes');
      }
    } catch (error) {
      console.log('handleWriteLocation error: ', error);
    } finally {
      NfcManager.cancelTechnologyRequest();
      setWriting(false);
    }

    return result;
  }

  function handleCancelScan() {
    NfcManager.cancelTechnologyRequest();
  }

  return (
    <Wrapper
      left={'back'}
      leftPress={() => navigation.navigate('NdefTypes')}
      title={'Location'}>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        style={{marginTop: 8}}>
        <HStack alignItems={'center'} justifyContent={'space-between'}>
          <View
            w={24}
            alignItems={'center'}
            justifyContent={'center'}
            h={12}
            borderColor={colors?.frame}
            color={colors?.text}
            placeholderTextColor={colors?.border}
            bg={colors?.field}
            borderWidth={1}
            borderRadius={'sm'}>
            <Text fontSize={'md'} color={colors?.white}>
              Label
            </Text>
          </View>
          <View w={64}>
            <CustomInput
              value={locationLabel}
              placeholder={'Location Label'}
              setChangeTxt={setLocationLabel}
            />
          </View>
        </HStack>
        <HStack alignItems={'center'} justifyContent={'space-between'}>
          <View
            w={24}
            mt={4}
            alignItems={'center'}
            justifyContent={'center'}
            h={12}
            borderColor={colors?.frame}
            color={colors?.text}
            placeholderTextColor={colors?.border}
            bg={colors?.field}
            borderWidth={1}
            borderRadius={'sm'}>
            <Text fontSize={'md'} color={colors?.white}>
              Latitude
            </Text>
          </View>
          <View w={64}>
            <CustomInput
              mt={4}
              value={lat}
              placeholder={'Latitude coordinate'}
              setChangeTxt={setLat}
            />
          </View>
        </HStack>
        <HStack alignItems={'center'} justifyContent={'space-between'}>
          <View
            w={24}
            mt={4}
            alignItems={'center'}
            justifyContent={'center'}
            h={12}
            borderColor={colors?.frame}
            color={colors?.text}
            placeholderTextColor={colors?.border}
            bg={colors?.field}
            borderWidth={1}
            borderRadius={'sm'}>
            <Text fontSize={'md'} color={colors?.white}>
              Longitude
            </Text>
          </View>
          <View w={64}>
            <CustomInput
              mt={4}
              value={long}
              placeholder={'Longitude coordinate'}
              setChangeTxt={setLong}
            />
          </View>
        </HStack>
        <Pressable
          onPress={getCurrentLocation}
          alignSelf={'flex-end'}
          h={12}
          flexDirection={'row'}
          alignItems={'center'}
          _pressed={{opacity: 0.8}}
          my={5}
          borderWidth={1}
          px={5}
          borderRadius={'sm'}
          borderColor={colors?.secondary}>
          <Icon name="adjust" color={colors?.secondary} size={30} />
          <Text ml={1} fontSize={'sm'} color={colors?.text}>
            Get Current Location
          </Text>
        </Pressable>
      </KeyboardAwareScrollView>

      {writing && <CustomButton onPress={handleCancelScan} btnTxt={'CANCEL'} />}
      <CustomButton
        onPress={handleWriteLocation}
        btnTxt={writing ? 'Scan Your NFC' : 'WRITE'}
        writing={writing}
        size={size}
      />
    </Wrapper>
  );
};

export default NdefLocation;
