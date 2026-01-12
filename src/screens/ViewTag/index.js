import {Wrapper} from '@/components';
import {theme} from '@/config';
import {useNavigation} from '@react-navigation/native';
import {View, Text, Pressable, HStack, ScrollView, VStack} from 'native-base';
import React from 'react';
import {Linking, PermissionsAndroid, Platform} from 'react-native';
import {Ndef} from 'react-native-nfc-manager';
import Contacts from 'react-native-contacts';
import WifiManager from 'react-native-wifi-reborn';

const ViewTag = ({route}) => {
  const navigation = useNavigation();
  const params = route?.params;

  console.log(params);
  const colors = theme?.colors?.app;

  const RenderNFCData = () => {
    return params?.data?.type == 'wifi' ? (
      <RenderWifi />
    ) : params?.data?.type == 'text' ? (
      <RenderText />
    ) : params?.data?.type == 'vcard' ? (
      <RenderVCard />
    ) : params?.data?.type == 'uri' ? (
      Ndef.uri.decodePayload(params?.data?.payload)?.startsWith('mail') ? (
        <RenderEmail />
      ) : Ndef.uri.decodePayload(params?.data?.payload)?.startsWith('tel') ? (
        <RenderCall />
      ) : Ndef.uri.decodePayload(params?.data?.payload)?.startsWith('sms') ? (
        <RenderSms />
      ) : Ndef.uri
          .decodePayload(params?.data?.payload)
          ?.includes('linkedin') ? (
        <RenderSocialNetworks />
      ) : Ndef.uri.decodePayload(params?.data?.payload)?.startsWith('geo') ? (
        <RenderMap />
      ) : (
        <RenderUrl />
      )
    ) : (
      <Text color={colors?.text}>UNKNOWN</Text>
    );
  };

  const RenderWifi = () => {
    const {networkKey, ssid} = Ndef.wifiSimple.decodePayload(
      params?.data?.payload,
    );
    return (
      <HStack alignItems={'center'} justifyContent={'space-between'}>
        <VStack w={48}>
          <HStack alignItems={'center'}>
            <Text fontSize={'sm'} bold color={colors?.border}>
              SSID:
            </Text>
            <Text fontSize={'sm'} bold color={colors?.text} ml={2}>
              {ssid}
            </Text>
          </HStack>
          <HStack alignItems={'center'}>
            <Text fontSize={'sm'} bold color={colors?.border}>
              Network Key:
            </Text>
            <Text fontSize={'sm'} bold color={colors?.text} ml={2}>
              {networkKey}
            </Text>
          </HStack>
        </VStack>
        <Pressable
          _pressed={{opacity: 0.8}}
          onPress={() => connectNetwork(ssid, networkKey)}
          px={2.5}
          py={1}
          borderRadius={'sm'}
          bg={colors?.secondary}>
          <Text bold color={colors?.text}>
            Connect Network
          </Text>
        </Pressable>
      </HStack>
    );
  };

  const RenderText = () => {
    const text = Ndef.text.decodePayload(params?.data?.payload);
    return (
      <HStack w={48} alignItems={'center'}>
        <Text fontSize={'sm'} bold color={colors?.border}>
          TEXT:
        </Text>
        <Text fontSize={'sm'} bold color={colors?.text} ml={2}>
          {text}
        </Text>
      </HStack>
    );
  };

  const RenderVCard = () => {
    const vCard = Ndef.util.bytesToString(params?.data?.payload);
    return (
      <HStack alignItems={'center'} justifyContent={'space-between'}>
        <VStack w={48}>
          <Text fontSize={'sm'} bold color={colors?.border}>
            VCard:
          </Text>
          <Text fontSize={'sm'} bold color={colors?.text}>
            {vCard}
          </Text>
        </VStack>
        <Pressable
          _pressed={{opacity: 0.8}}
          onPress={() => {
            saveVCard(vCard);
          }}
          px={2.5}
          py={1}
          borderRadius={'sm'}
          bg={colors?.secondary}>
          <Text color={colors?.text} bold>
            Save VCard
          </Text>
        </Pressable>
      </HStack>
    );
  };

  const RenderMap = () => {
    const url = Ndef.uri.decodePayload(params?.data?.payload);
    return (
      <HStack alignItems={'center'} justifyContent={'space-between'}>
        <HStack w={48} alignItems={'center'}>
          <Text fontSize={'sm'} bold color={colors?.border}>
            URL:
          </Text>
          <Text fontSize={'sm'} bold color={colors?.text} ml={2}>
            {url}
          </Text>
        </HStack>
        <Pressable
          _pressed={{opacity: 0.8}}
          onPress={() => {
            console.log('url: ', url);
            Linking.openURL(url);
          }}
          px={2.5}
          py={1}
          borderRadius={'sm'}
          bg={colors?.secondary}>
          <Text color={colors?.text} bold>
            Open Map
          </Text>
        </Pressable>
      </HStack>
    );
  };

  const RenderUrl = () => {
    const url = Ndef.uri.decodePayload(params?.data?.payload);

    return (
      <HStack alignItems={'center'} justifyContent={'space-between'}>
        <HStack w={48} alignItems={'center'}>
          <Text fontSize={'sm'} bold color={colors?.border}>
            URL:
          </Text>
          <Text fontSize={'sm'} bold color={colors?.text} ml={2}>
            {url}
          </Text>
        </HStack>
        <Pressable
          _pressed={{opacity: 0.8}}
          onPress={() => {
            console.log('url: ', url);
            Linking.openURL(url);
          }}
          px={2.5}
          py={1}
          borderRadius={'sm'}
          bg={colors?.secondary}>
          <Text color={colors?.text} bold>
            Open Website
          </Text>
        </Pressable>
      </HStack>
    );
  };

  const RenderCall = () => {
    const call_phone = Ndef.uri.decodePayload(params?.data?.payload);
    return (
      <HStack alignItems={'center'} justifyContent={'space-between'}>
        <HStack w={48} alignItems={'center'}>
          <Text fontSize={'sm'} bold color={colors?.border}>
            TEL:
          </Text>
          <Text fontSize={'sm'} bold color={colors?.text} ml={2}>
            {call_phone?.split('tel:')[1]}
          </Text>
        </HStack>
        <Pressable
          _pressed={{opacity: 0.8}}
          onPress={() => {
            console.log('call_phone: ', call_phone);
            Linking.openURL(call_phone);
          }}
          px={2.5}
          py={1}
          borderRadius={'sm'}
          bg={colors?.secondary}>
          <Text bold color={colors?.text}>
            Call Number
          </Text>
        </Pressable>
      </HStack>
    );
  };

  const RenderSms = () => {
    const sms_phone = Ndef.uri.decodePayload(params?.data?.payload);
    return (
      <HStack alignItems={'center'} justifyContent={'space-between'}>
        <HStack w={48} alignItems={'center'}>
          <Text fontSize={'sm'} bold color={colors?.border}>
            TEL:
          </Text>
          <Text fontSize={'sm'} bold color={colors?.text} ml={2}>
            {sms_phone?.split('sms:')[1]}
          </Text>
        </HStack>
        <Pressable
          _pressed={{opacity: 0.8}}
          onPress={() => {
            console.log('sms_phone: ', sms_phone);
            Linking.openURL(sms_phone);
          }}
          px={2.5}
          py={1}
          borderRadius={'sm'}
          bg={colors?.secondary}>
          <Text color={colors?.text} bold>
            Send Sms
          </Text>
        </Pressable>
      </HStack>
    );
  };

  const RenderEmail = () => {
    const email = Ndef.uri.decodePayload(params?.data?.payload);
    return (
      <HStack alignItems={'center'} justifyContent={'space-between'}>
        <HStack w={48} alignItems={'center'}>
          <Text fontSize={'sm'} bold color={colors?.border}>
            EMAIL:
          </Text>
          <Text fontSize={'sm'} bold color={colors?.text} ml={2}>
            {email?.split('mailto:')[1]}
          </Text>
        </HStack>
        <Pressable
          _pressed={{opacity: 0.8}}
          onPress={() => {
            console.log('email: ', email);
            Linking.openURL(email);
          }}
          px={2.5}
          py={1}
          borderRadius={'sm'}
          bg={colors?.secondary}>
          <Text color={colors?.text} bold>
            Send Email
          </Text>
        </Pressable>
      </HStack>
    );
  };

  const RenderSocialNetworks = () => {
    const account = Ndef.uri.decodePayload(params?.data?.payload);
    console.log('account: ', account);
    return (
      <HStack alignItems={'center'} justifyContent={'space-between'}>
        <HStack w={48} alignItems={'center'}>
          <Text fontSize={'sm'} bold color={colors?.border}>
            URL:
          </Text>
          <Text fontSize={'sm'} bold color={colors?.text} ml={2}>
            {account}
          </Text>
        </HStack>
        <Pressable
          _pressed={{opacity: 0.8}}
          onPress={() => {
            console.log('account: ', account);
            Linking.openURL(account);
          }}
          px={2.5}
          py={1}
          borderRadius={'sm'}
          bg={colors?.secondary}>
          <Text color={colors?.text} bold>
            Open Account
          </Text>
        </Pressable>
      </HStack>
    );
  };

  async function connectNetwork(ssid, networkKey) {
    if (Platform.OS == 'android') {
      console.log('connect network start to run on Android');
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location permission is required for WiFi connections',
          message:
            'This app needs location permission as this is required  ' +
            'to scan for wifi networks.',
          buttonNegative: 'DENY',
          buttonPositive: 'ALLOW',
        },
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        try {
          await WifiManager.connectToProtectedSSID(
            ssid,
            networkKey,
            false,
            false,
          );
        } catch (error) {
          console.log('connectNetwork android error: ', error);
        }
      } else {
        console.log('PermissionsAndroid.RESULTS.GRANTED is not granted');
      }
    } else {
      console.log('connect network start to run on iOS');
      try {
        await WifiManager.connectToProtectedSSID(
          ssid,
          networkKey,
          false,
          false,
        );
      } catch (error) {
        console.log('connectNetwork ios error: ', error);
      }
    }
  }

  function parseVCard(vCard) {
    const lines = vCard?.split('\n');
    const contactInfo = {};

    for (const line of lines) {
      const [key, value] = line.split(':');
      if (key && value) {
        contactInfo[key] = value;
      }
    }

    let newPerson = {
      displayName: contactInfo?.N,
      company: contactInfo?.ORG,
      phoneNumbers: [
        {
          label: 'mobile',
          number: contactInfo?.TEL,
        },
      ],
      emailAddresses: [
        {
          label: 'work',
          email: contactInfo?.EMAIL,
        },
      ],
    };

    return newPerson;
  }

  async function saveVCard(vCard) {
    //console.log('vCard: ', vCard);
    const person = parseVCard(vCard);
    console.log('person: ', person);
    Contacts.openContactForm(person).then(contact => {
      console.log('contact: ', contact);
    });
  }

  return (
    <Wrapper
      left={'back'}
      title={'Tag Detail'}
      leftPress={() => navigation.pop()}>
      <ScrollView flex={1}>
        <HStack
          borderWidth={0.2}
          borderColor={colors?.secondary}
          px={2.5}
          py={2.5}
          borderRadius={'sm'}
          width={'full'}
          bg={colors?.field}
          alignItems={'center'}>
          <Text bold fontSize={'md'} color={colors?.secondary}>
            UID:
          </Text>
          <Text ml={2} bold fontSize={'md'} color={colors?.text}>
            {params?.data?.uid}
          </Text>
        </HStack>

        <VStack
          borderWidth={0.2}
          borderColor={colors?.secondary}
          mt={5}
          px={2.5}
          py={2.5}
          borderRadius={'sm'}
          width={'full'}
          bg={colors?.field}>
          <Text bold fontSize={'md'} color={colors?.secondary}>
            TECHNOLOGIES
          </Text>
          <View mt={1} flexWrap={'wrap'} flexDirection={'row'}>
            {params?.data?.technologies?.map((i, k) => {
              return (
                <View
                  mr={2}
                  borderColor={colors?.frame}
                  borderRadius={'sm'}
                  borderWidth={1}
                  py={2}
                  px={3}
                  key={k}>
                  <Text bold fontSize={'sm'} color={colors?.text}>
                    {i}
                  </Text>
                </View>
              );
            })}
          </View>
        </VStack>

        <HStack
          mt={5}
          borderWidth={0.2}
          borderColor={colors?.secondary}
          px={2.5}
          py={2.5}
          borderRadius={'sm'}
          width={'full'}
          bg={colors?.field}
          alignItems={'center'}>
          <Text bold fontSize={'md'} color={colors?.secondary}>
            canMakeReadOnly:
          </Text>
          <Text ml={2} bold fontSize={'md'} color={colors?.text}>
            {params?.data?.canMakeReadOnly ? 'true' : 'false'}
          </Text>
        </HStack>

        <HStack
          mt={5}
          borderWidth={0.2}
          borderColor={colors?.secondary}
          px={2.5}
          py={2.5}
          borderRadius={'sm'}
          width={'full'}
          bg={colors?.field}
          alignItems={'center'}>
          <Text bold fontSize={'md'} color={colors?.secondary}>
            isWritable:
          </Text>
          <Text ml={2} bold fontSize={'md'} color={colors?.text}>
            {params?.data?.isWritable ? 'true' : 'false'}
          </Text>
        </HStack>

        <HStack
          mt={5}
          borderWidth={0.2}
          borderColor={colors?.secondary}
          px={2.5}
          py={2.5}
          borderRadius={'sm'}
          width={'full'}
          bg={colors?.field}
          alignItems={'center'}>
          <Text bold fontSize={'md'} color={colors?.secondary}>
            maxSize:
          </Text>
          <Text ml={2} bold fontSize={'md'} color={colors?.text}>
            {params?.data?.maxSize} Bytes
          </Text>
        </HStack>

        <VStack
          mb={10}
          borderWidth={0.2}
          borderColor={colors?.secondary}
          mt={5}
          px={2.5}
          py={2.5}
          borderRadius={'sm'}
          width={'full'}
          bg={colors?.field}>
          <Text bold fontSize={'md'} color={colors?.secondary}>
            NDEF
          </Text>
          <HStack alignItems={'center'}>
            <Text bold fontSize={'sm'} color={colors?.border}>
              TNF:
            </Text>
            <Text ml={2} bold fontSize={'sm'} color={colors?.text}>
              {params?.data?.tnf == 2
                ? 'MIME_MEDIA'
                : params?.data?.tnf == 1
                ? 'WELL_KNOWN'
                : 'UNKNOWN'}
            </Text>
          </HStack>

          <RenderNFCData />
        </VStack>
      </ScrollView>
    </Wrapper>
  );
};

export default ViewTag;
