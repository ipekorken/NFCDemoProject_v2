import {theme} from '@/config';
import {View, Text, VStack, Pressable, HStack, Image} from 'native-base';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const CustomHeader = ({left, leftPress, title}) => {
  const colors = theme?.colors?.app;
  //left => 'logo' || 'back'
  //left press => back navigation
  //title => current screen title
  //middle => true || false (show title - hide title)

  const Logo = () => {
    return (
      <Image
        alignSelf={'flex-start'}
        w={40}
        h={24}
        alt="logo"
        resizeMode="contain"
        source={require('../../../logo.png')}
      />
    );
  };

  const Left = () => {
    return (
      <Pressable onPress={leftPress}>
        <Icon color={colors?.text} size={24} name="keyboard-backspace" />
      </Pressable>
    );
  };

  const Title = () => {
    return (
      <Text bold fontSize={20} color={colors?.text} ml={left && 3}>
        {title}
      </Text>
    );
  };

  return (
    <HStack
      borderBottomWidth={1}
      borderBottomColor={colors?.frame}
      alignItems={'center'}
      bg={colors?.background}
      h={24}
      px={2.5}
      w={'full'}>
      {left == 'logo' && <Logo />}
      {left == 'back' && <Left />}
      {title && <Title />}
    </HStack>
  );
};

export default CustomHeader;
