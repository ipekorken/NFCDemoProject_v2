import {theme} from '@/config';
import {View, Text, Input, TextArea} from 'native-base';
import React from 'react';

const CustomInput = ({mt, h, value, placeholder, setChangeTxt}) => {
  const colors = theme?.colors?.app;

  return (
    <View w={'full'}>
      <TextArea
        autoCorrect={false}
        autoCapitalize="none"
        pt={3.5}
        _focus={{bg: colors?.field, borderColor: colors?.frame}}
        fontSize={'md'}
        mt={mt}
        h={h || 12}
        borderColor={colors?.frame}
        color={colors?.text}
        placeholderTextColor={colors?.border}
        bg={colors?.field}
        value={value}
        placeholder={placeholder}
        onChangeText={txt => setChangeTxt(txt)}
      />
    </View>
  );
};

export default CustomInput;
