import {Wrapper} from '@/components';
import {theme} from '@/config';
import {useNavigation} from '@react-navigation/native';
import {View, Text, Pressable, HStack, VStack, ScrollView} from 'native-base';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const NdefSocialInputs = () => {
  const navigation = useNavigation();
  const colors = theme?.colors?.app;

  const typeList = [
    {
      id: 1,
      title: 'FACEBOOK',
      desc: 'Write Facebook username.',
      iconName: 'facebook',
      onPress: () => navigation.navigate('NdefFacebook'),
    },
    {
      id: 2,
      title: 'INSTAGRAM',
      desc: 'Write Instagram username.',
      iconName: 'instagram',
      onPress: () => navigation.navigate('NdefInstagram'),
    },
    {
      id: 3,
      title: 'GITHUB',
      desc: 'Write Github username.',
      iconName: 'github',
      onPress: () => navigation.navigate('NdefGithub'),
    },
    {
      id: 4,
      title: 'LINKEDIN',
      desc: 'Write Linkedin username.',
      iconName: 'linkedin',
      onPress: () => navigation.navigate('NdefLinkedin'),
    },
  ];

  return (
    <Wrapper
      left={'back'}
      title={'Social Networks'}
      leftPress={() => navigation.navigate('NdefTypes')}>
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

export default NdefSocialInputs;
