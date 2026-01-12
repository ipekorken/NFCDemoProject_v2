import {CustomButton, CustomInput, Wrapper} from '@/components';
import {calculateByteSize} from '@/utils';
import {useNavigation} from '@react-navigation/native';
import React, {useState} from 'react';
import {Keyboard} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import NfcManager, {Ndef, NfcTech} from 'react-native-nfc-manager';

const NdefFacebook = () => {
  const navigation = useNavigation();
  const [facebook, setFacebook] = useState('');
  const [writing, setWriting] = useState(false);
  const [size, setSize] = useState(0);

  async function handleWriteFacebook() {
    Keyboard.dismiss();
    setWriting(true);
    let result = false;
    setSize(calculateByteSize(`https://www.facebook.com/${facebook}`));
    try {
      await NfcManager.requestTechnology(NfcTech.Ndef);
      const bytes = Ndef.encodeMessage([
        Ndef.uriRecord(`https://www.facebook.com/${facebook}`),
      ]);

      if (bytes) {
        await NfcManager.ndefHandler.writeNdefMessage(bytes);
        result = true;
        navigation.navigate('NdefTypes');
      }
    } catch (error) {
      console.log('handleWriteFacebook error: ', error);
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
      leftPress={() => navigation.navigate('NdefSocialInputs')}
      title={'Facebook Account'}>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        style={{marginTop: 8}}>
        <CustomInput
          value={facebook}
          placeholder={'Username'}
          setChangeTxt={setFacebook}
        />
      </KeyboardAwareScrollView>
      {writing && <CustomButton onPress={handleCancelScan} btnTxt={'CANCEL'} />}
      <CustomButton
        onPress={handleWriteFacebook}
        btnTxt={writing ? 'Scan Your NFC' : 'WRITE'}
        writing={writing}
        size={size}
      />
    </Wrapper>
  );
};

export default NdefFacebook;
