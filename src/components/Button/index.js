import {theme} from '@/config';
import {Text, Pressable, Spinner} from 'native-base';
import React from 'react';

const CustomButton = ({btnTxt, onPress, writing, size}) => {
  const colors = theme?.colors?.app;
  return (
    <Pressable
      mb={4}
      onPress={onPress}
      flexDirection={'row'}
      _pressed={{opacity: 0.8}}
      alignItems={'center'}
      justifyContent={'center'}
      borderRadius={'sm'}
      h={12}
      width={'full'}
      bg={btnTxt == 'CANCEL' ? colors?.frame : colors?.primary}>
      <Text fontSize={'md'} color={colors?.text} bold>
        {btnTxt}{' '}
      </Text>
      <Text color={colors?.text} bold fontSize={'xs'}>
        {writing && `(Record size: ${size} Bytes)`}
      </Text>
      {writing && <Spinner ml={2} color={colors?.text} size={'sm'} />}
    </Pressable>
  );
};

export default CustomButton;
