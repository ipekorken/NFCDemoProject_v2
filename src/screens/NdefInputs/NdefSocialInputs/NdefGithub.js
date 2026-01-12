import {CustomButton, CustomInput, Wrapper} from '@/components';
import {calculateByteSize} from '@/utils';
import {useNavigation} from '@react-navigation/native';
import React, {useState} from 'react';
import {Keyboard} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import NfcManager, {Ndef, NfcTech} from 'react-native-nfc-manager';

const NdefGithub = () => {
  const navigation = useNavigation();
  const [github, setGithub] = useState('');
  const [writing, setWriting] = useState(false);
  const [size, setSize] = useState(0);

  async function handleWriteGithub() {
    Keyboard.dismiss();
    setWriting(true);
    let result = false;
    setSize(calculateByteSize(`https://www.github.com/${github}`));
    try {
      await NfcManager.requestTechnology(NfcTech.Ndef);
      const bytes = Ndef.encodeMessage([
        Ndef.uriRecord(`https://www.github.com/${github}`),
      ]);

      if (bytes) {
        await NfcManager.ndefHandler.writeNdefMessage(bytes);
        result = true;
        navigation.navigate('NdefTypes');
      }
    } catch (error) {
      console.log('handleWriteGithub error: ', error);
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
      title={'Github Account'}>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        style={{marginTop: 8}}>
        <CustomInput
          value={github}
          placeholder={'Username'}
          setChangeTxt={setGithub}
        />
      </KeyboardAwareScrollView>
      {writing && <CustomButton onPress={handleCancelScan} btnTxt={'CANCEL'} />}
      <CustomButton
        onPress={handleWriteGithub}
        btnTxt={writing ? 'Scan Your NFC' : 'WRITE'}
        writing={writing}
        size={size}
      />
    </Wrapper>
  );
};

export default NdefGithub;
