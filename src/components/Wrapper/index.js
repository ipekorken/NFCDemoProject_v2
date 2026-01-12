import {theme} from '@/config';
import {View, StatusBar, Box} from 'native-base';
import React from 'react';
import {CustomFooter, CustomHeader} from '@/components';

const Wrapper = ({children, left, leftPress, title}) => {
  const colors = theme?.colors?.app;

  return (
    <>
      <StatusBar
        backgroundColor={colors?.background}
        barStyle="light-content"
      />
      <Box bg={colors?.background} safeAreaTop>
        <CustomHeader left={left} leftPress={leftPress} title={title} />
      </Box>
      <View p={2.5} flex={1} bg={colors?.background}>
        {children}
      </View>
      <Box bg={colors?.background} safeAreaBottom>
        <CustomFooter />
      </Box>
    </>
  );
};

export default Wrapper;
