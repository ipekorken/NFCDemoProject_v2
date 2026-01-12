import {CustomButton, CustomInput, Wrapper} from '@/components';
import {theme} from '@/config';
import {calculateByteSize} from '@/utils';
import {useNavigation} from '@react-navigation/native';
import {Text, View} from 'native-base';
import React, {useState} from 'react';
import {Keyboard} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import NfcManager, {Ndef, NfcTech} from 'react-native-nfc-manager';

const NdefVcard = () => {
  const colors = theme?.colors?.app;
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [social, setSocial] = useState('');
  const [website, setWebsite] = useState('');
  const [writing, setWriting] = useState(false);
  const [size, setSize] = useState(0);

  async function handleWriteVcard() {
    Keyboard.dismiss();
    setWriting(true);
    let result = false;
    setSize(
      calculateByteSize(
        `BEGIN:VCARD\nVERSION:2.1\nN:${name}\nORG:${organization}\nTEL:${phone}\nEMAIL:${email}\nEND:VCARD`,
      ),
    );
    try {
      await NfcManager.requestTechnology(NfcTech.Ndef);
      //const vCardData = `BEGIN:VCARD\nVERSION:2.1\nN:${name}\nORG:${organization}\nADR:${address}\nTEL:${phone}\nEMAIL:${email}\nURL:${website}\nEND:VCARD`;
      const vCardData = `BEGIN:VCARD\nVERSION:2.1\nN:${name}\nORG:${organization}\nTEL:${phone}\nEMAIL:${email}\nEND:VCARD`;
      const bytes = Ndef.encodeMessage([
        Ndef.record(Ndef.TNF_MIME_MEDIA, 'text/vcard', [], vCardData),
      ]);

      if (bytes) {
        await NfcManager.ndefHandler.writeNdefMessage(bytes);
        result = true;
        navigation.navigate('NdefTypes');
      }
    } catch (error) {
      console.log('handleWriteVcard error: ', error);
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
      title={'VCARD'}>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        style={{marginTop: 8, marginBottom: 8}}>
        <CustomInput value={name} placeholder={'Name'} setChangeTxt={setName} />
        <CustomInput
          mt={4}
          value={organization}
          placeholder={'Organization'}
          setChangeTxt={setOrganization}
        />
        {/* <CustomInput
          mt={4}
          value={address}
          placeholder={'Address'}
          setChangeTxt={setAddress}
        /> */}
        <CustomInput
          mt={4}
          value={phone}
          placeholder={'Phone Number'}
          setChangeTxt={setPhone}
        />
        <CustomInput
          mt={4}
          value={email}
          placeholder={'Email'}
          setChangeTxt={setEmail}
        />
        {/* <CustomInput
          mt={4}
          value={website}
          placeholder={'Website'}
          setChangeTxt={setWebsite}
        /> */}
      </KeyboardAwareScrollView>
      {writing && <CustomButton onPress={handleCancelScan} btnTxt={'CANCEL'} />}
      <CustomButton
        onPress={handleWriteVcard}
        btnTxt={writing ? 'Scan Your NFC' : 'WRITE'}
        writing={writing}
        size={size}
      />
    </Wrapper>
  );
};

export default NdefVcard;
