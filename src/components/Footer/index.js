import {theme} from '@/config';
import {useAppContext} from '@/context';
import {useNavigation} from '@react-navigation/native';
import {View, Text, HStack, Pressable} from 'native-base';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const CustomFooter = () => {
  const {selectedFooterTabIndex, setSelectedFooterTabIndex, bottom_tab_enums} =
    useAppContext();
  const navigation = useNavigation();
  const colors = theme?.colors?.app;

  return (
    <HStack
      justifyContent={'space-around'}
      alignItems={'center'}
      borderTopWidth={1}
      borderTopColor={colors?.frame}
      bg={colors?.background}>
      <View w={'1/2'} alignItems={'center'}>
        <Pressable
          _pressed={{opacity: 0.8}}
          p={2}
          alignItems={'center'}
          onPress={() => {
            setSelectedFooterTabIndex(bottom_tab_enums?.scan_tag_tab_index);
            navigation.navigate('Home');
          }}>
          <Icon
            size={20}
            name={'nfc-search-variant'}
            color={
              selectedFooterTabIndex == bottom_tab_enums?.scan_tag_tab_index
                ? colors?.secondary
                : colors?.frame
            }
          />
          <Text
            color={
              selectedFooterTabIndex == bottom_tab_enums?.scan_tag_tab_index
                ? colors?.secondary
                : colors?.frame
            }>
            SCAN TAG
          </Text>
        </Pressable>
      </View>
      <View w={'1/2'} alignItems={'center'}>
        <Pressable
          _pressed={{opacity: 0.8}}
          p={2}
          alignItems={'center'}
          onPress={() => {
            setSelectedFooterTabIndex(bottom_tab_enums?.write_ndef_tab_index);
            navigation.navigate('NdefTypes');
          }}>
          <Icon
            size={20}
            name={'database-edit-outline'}
            color={
              selectedFooterTabIndex == bottom_tab_enums?.write_ndef_tab_index
                ? colors?.secondary
                : colors?.frame
            }
          />
          <Text
            color={
              selectedFooterTabIndex == bottom_tab_enums?.write_ndef_tab_index
                ? colors?.secondary
                : colors?.frame
            }>
            WRITE NDEF
          </Text>
        </Pressable>
      </View>
    </HStack>
  );
};

export default CustomFooter;
