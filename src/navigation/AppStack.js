import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  Home,
  NdefEmail,
  NdefFacebook,
  NdefGithub,
  NdefInstagram,
  NdefLink,
  NdefLinkedin,
  NdefLocation,
  NdefPhone,
  NdefSms,
  NdefSocialInputs,
  NdefText,
  NdefTypes,
  NdefVcard,
  NdefWifi,
  ViewTag,
} from '@/screens';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}>
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="ViewTag" component={ViewTag} />
      <Stack.Screen name="NdefTypes" component={NdefTypes} />
      <Stack.Screen name="NdefEmail" component={NdefEmail} />
      <Stack.Screen name="NdefLink" component={NdefLink} />
      <Stack.Screen name="NdefPhone" component={NdefPhone} />
      <Stack.Screen name="NdefSms" component={NdefSms} />
      <Stack.Screen name="NdefText" component={NdefText} />
      <Stack.Screen name="NdefVcard" component={NdefVcard} />
      <Stack.Screen name="NdefWifi" component={NdefWifi} />
      <Stack.Screen name="NdefSocialInputs" component={NdefSocialInputs} />
      <Stack.Screen name="NdefFacebook" component={NdefFacebook} />
      <Stack.Screen name="NdefInstagram" component={NdefInstagram} />
      <Stack.Screen name="NdefGithub" component={NdefGithub} />
      <Stack.Screen name="NdefLinkedin" component={NdefLinkedin} />
      <Stack.Screen name="NdefLocation" component={NdefLocation} />
    </Stack.Navigator>
  );
}
