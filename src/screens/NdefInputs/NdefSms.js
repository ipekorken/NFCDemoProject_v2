import {CustomButton, CustomInput, Wrapper} from '@/components';
import {calculateByteSize} from '@/utils';
import {useNavigation} from '@react-navigation/native';
import React, {useState} from 'react';
import {Keyboard} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import NfcManager, {Ndef, NfcTech} from 'react-native-nfc-manager';

const NdefSms = () => {
  const navigation = useNavigation();
  const [phone, setPhone] = useState('');
  const [writing, setWriting] = useState(false);
  const [size, setSize] = useState(0);

  async function handleWritePhone() {
    Keyboard.dismiss();
    setWriting(true);
    let result = false;
    setSize(calculateByteSize(`sms:${phone}`));

    try {
      await NfcManager.requestTechnology(NfcTech.Ndef);
      const bytes = Ndef.encodeMessage([Ndef.uriRecord(`sms:${phone}`)]);

      if (bytes) {
        await NfcManager.ndefHandler.writeNdefMessage(bytes);
        result = true;
        navigation.navigate('NdefTypes');
      }
    } catch (error) {
      console.log('handleWritePhone error: ', error);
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
      title={'SMS'}>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        style={{marginTop: 8}}>
        <CustomInput
          value={phone}
          placeholder={'Phone Number'}
          setChangeTxt={setPhone}
        />
      </KeyboardAwareScrollView>
      {writing && <CustomButton onPress={handleCancelScan} btnTxt={'CANCEL'} />}
      <CustomButton
        writing={writing}
        onPress={handleWritePhone}
        btnTxt={writing ? 'Scan Your NFC' : 'WRITE'}
        size={size}
      />
    </Wrapper>
  );
};

export default NdefSms;
