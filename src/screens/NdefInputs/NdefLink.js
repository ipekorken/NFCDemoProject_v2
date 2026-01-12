import {CustomButton, CustomInput, Wrapper} from '@/components';
import {theme} from '@/config';
import {calculateByteSize} from '@/utils';
import {useNavigation} from '@react-navigation/native';
import {View, Text, HStack, Box, Pressable} from 'native-base';
import React, {useState} from 'react';
import {Keyboard} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import NfcManager, {Ndef, NfcTech} from 'react-native-nfc-manager';

const NdefLink = () => {
  const navigation = useNavigation();
  const colors = theme?.colors?.app;
  const linkTypes = ['https://', 'http://', 'None'];
  const [link, setLink] = useState('');
  const [selectedLinkType, setSelectedLinkType] = useState(linkTypes[0]);
  const [writing, setWriting] = useState(false);
  const [size, setSize] = useState(0);

  function handleLinkType(type) {
    setSelectedLinkType(type);
  }

  async function handleWriteLink() {
    Keyboard.dismiss();
    setWriting(true);
    let result = false;
    setSize(
      calculateByteSize(
        selectedLinkType == 'None' ? link : `${selectedLinkType}${link}`,
      ),
    );
    try {
      await NfcManager.requestTechnology(NfcTech.Ndef);
      const bytes = Ndef.encodeMessage([
        Ndef.uriRecord(
          selectedLinkType == 'None' ? link : `${selectedLinkType}${link}`,
        ),
      ]);

      if (bytes) {
        await NfcManager.ndefHandler.writeNdefMessage(bytes);
        result = true;
        navigation.navigate('NdefTypes');
      }
    } catch (error) {
      console.log('handleWriteLink error: ', error);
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
      title={'LINK'}>
      <Box
        mt={4}
        flexWrap={'wrap'}
        flexDirection={'row'}
        justifyContent={'space-between'}>
        {linkTypes?.map((i, k) => {
          return (
            <Pressable
              py={1}
              px={7}
              borderRadius={'sm'}
              _pressed={{opacity: 0.8}}
              onPress={() => handleLinkType(i)}
              key={k}
              borderWidth={1}
              borderColor={
                selectedLinkType == i ? colors?.secondary : colors?.frame
              }>
              <Text bold fontSize={'sm'} color={colors?.text}>
                {i}
              </Text>
            </Pressable>
          );
        })}
      </Box>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        style={{marginTop: 8}}>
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
            borderRadius={'sm'}
            px={5}>
            <Text fontSize={'md'} color={colors?.white}>
              {selectedLinkType}
            </Text>
          </View>
          <View w={64}>
            <CustomInput
              mt={4}
              value={link}
              placeholder={'Link'}
              setChangeTxt={setLink}
            />
          </View>
        </HStack>
      </KeyboardAwareScrollView>
      {writing && <CustomButton onPress={handleCancelScan} btnTxt={'CANCEL'} />}
      <CustomButton
        writing={writing}
        onPress={handleWriteLink}
        btnTxt={writing ? 'Scan Your NFC' : 'WRITE'}
        size={size}
      />
    </Wrapper>
  );
};

export default NdefLink;
