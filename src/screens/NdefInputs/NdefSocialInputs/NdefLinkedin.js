import {CustomButton, CustomInput, Wrapper} from '@/components';
import {calculateByteSize} from '@/utils';
import {useNavigation} from '@react-navigation/native';
import React, {useState} from 'react';
import {Keyboard} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import NfcManager, {Ndef, NfcTech} from 'react-native-nfc-manager';

const NdefLinkedin = () => {
  const navigation = useNavigation();
  const [linkedin, setLinkedin] = useState('');
  const [writing, setWriting] = useState(false);
  const [size, setSize] = useState(0);

  async function handleWriteLinkedin() {
    Keyboard.dismiss();
    setWriting(true);
    let result = false;
    setSize(calculateByteSize(`https://www.linkedin.com/in/${linkedin}`));
    try {
      await NfcManager.requestTechnology(NfcTech.Ndef);
      const bytes = Ndef.encodeMessage([
        Ndef.uriRecord(`https://www.linkedin.com/in/${linkedin}`),
      ]);

      if (bytes) {
        await NfcManager.ndefHandler.writeNdefMessage(bytes);
        result = true;
        navigation.navigate('NdefTypes');
      }
    } catch (error) {
      console.log('handleWriteLinkedin error: ', error);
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
      title={'Linkedin Account'}>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        style={{marginTop: 8}}>
        <CustomInput
          value={linkedin}
          placeholder={'Username'}
          setChangeTxt={setLinkedin}
        />
      </KeyboardAwareScrollView>
      {writing && <CustomButton onPress={handleCancelScan} btnTxt={'CANCEL'} />}
      <CustomButton
        onPress={handleWriteLinkedin}
        btnTxt={writing ? 'Scan Your NFC' : 'WRITE'}
        writing={writing}
        size={size}
      />
    </Wrapper>
  );
};

export default NdefLinkedin;
