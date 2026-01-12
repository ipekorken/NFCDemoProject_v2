import {CustomButton, CustomInput, Wrapper} from '@/components';
import {calculateByteSize} from '@/utils';
import {useNavigation} from '@react-navigation/native';
import {View, Text} from 'native-base';
import React, {useState} from 'react';
import {Keyboard} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import NfcManager, {Ndef, NfcTech} from 'react-native-nfc-manager';

const NdefWifi = () => {
  const navigation = useNavigation();
  const [ssid, setSsid] = useState('');
  const [networkKey, setNetworkKey] = useState('');
  const [writing, setWriting] = useState(false);
  const [size, setSize] = useState(0);

  async function handleWriteWifi() {
    Keyboard.dismiss();
    setWriting(true);
    let result = false;
    setSize(calculateByteSize(ssid + networkKey));
    try {
      await NfcManager.requestTechnology(NfcTech.Ndef);
      const bytes = Ndef.encodeMessage([
        Ndef.wifiSimpleRecord({ssid, networkKey}),
      ]);

      if (bytes) {
        await NfcManager.ndefHandler.writeNdefMessage(bytes);
        result = true;
        navigation.navigate('NdefTypes');
      }
    } catch (error) {
      console.log('handleWriteWifi error: ', error);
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
      title={'WI-FI'}>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        style={{marginTop: 8}}>
        <CustomInput value={ssid} placeholder={'SSID'} setChangeTxt={setSsid} />
        <CustomInput
          mt={4}
          value={networkKey}
          placeholder={'Network Key'}
          setChangeTxt={setNetworkKey}
        />
      </KeyboardAwareScrollView>
      {writing && <CustomButton onPress={handleCancelScan} btnTxt={'CANCEL'} />}
      <CustomButton
        onPress={handleWriteWifi}
        btnTxt={writing ? 'Scan Your NFC' : 'WRITE'}
        writing={writing}
        size={size}
      />
    </Wrapper>
  );
};

export default NdefWifi;
