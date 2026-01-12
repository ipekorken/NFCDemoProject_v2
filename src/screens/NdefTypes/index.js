import {Wrapper} from '@/components';
import {theme} from '@/config';
import {useNavigation} from '@react-navigation/native';
import {View, Text, Pressable, HStack, VStack, ScrollView} from 'native-base';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const NdefTypes = () => {
  const navigation = useNavigation();
  const colors = theme?.colors?.app;

  const typeList = [
    {
      id: 1,
      title: 'TEXT',
      desc: 'Write text into NFC.',
      iconName: 'sticker-text-outline',
      onPress: () => navigation.navigate('NdefText'),
    },
    {
      id: 2,
      title: 'LINK',
      desc: 'Write web link or uri into NFC.',
      iconName: 'link-box-variant-outline',
      onPress: () => navigation.navigate('NdefLink'),
    },
    {
      id: 3,
      title: 'TEL',
      desc: 'Write number into NFC to make phone call.',
      iconName: 'phone',
      onPress: () => navigation.navigate('NdefPhone'),
    },
    {
      id: 4,
      title: 'SMS',
      desc: 'Write number into NFC to send SMS.',
      iconName: 'tooltip-text-outline',
      onPress: () => navigation.navigate('NdefSms'),
    },
    {
      id: 5,
      title: 'EMAIL',
      desc: 'Write email into NFC.',
      iconName: 'email',
      onPress: () => navigation.navigate('NdefEmail'),
    },
    {
      id: 6,
      title: 'WI-FI',
      desc: 'Write your Wi-Fi informations.',
      iconName: 'wifi',
      onPress: () => navigation.navigate('NdefWifi'),
    },
    {
      id: 7,
      title: 'VCARD',
      desc: 'Write your contact informations.',
      iconName: 'card-account-details-outline',
      onPress: () => navigation.navigate('NdefVcard'),
    },
    {
      id: 8,
      title: 'SOCIAL NETWORKS',
      desc: 'Write your social account informations.',
      iconName: 'account-box',
      onPress: () => navigation.navigate('NdefSocialInputs'),
    },
    {
      id: 9,
      title: 'LOCATION',
      desc: 'Write your location or custom location.',
      iconName: 'map-marker-radius-outline',
      onPress: () => navigation.navigate('NdefLocation'),
    },
  ];
  return (
    <Wrapper left={'logo'}>
      <ScrollView mt={8}>
        {typeList?.map((i, k) => {
          return (
            <Pressable onPress={i?.onPress} key={k} _pressed={{opacity: 0.8}}>
              <HStack mb={8}>
                <View
                  borderWidth={1}
                  borderColor={colors?.secondary}
                  p={2}
                  borderRadius={'full'}>
                  <Icon
                    name={i?.iconName}
                    color={colors?.secondary}
                    size={25}
                  />
                </View>
                <VStack ml={3}>
                  <Text fontSize={'md'} bold color={colors?.text}>
                    {i?.title}
                  </Text>
                  <Text fontSize={'xs'} color={colors?.border}>
                    {i?.desc}
                  </Text>
                </VStack>
              </HStack>
            </Pressable>
          );
        })}
      </ScrollView>
    </Wrapper>
  );
};

export default NdefTypes;
