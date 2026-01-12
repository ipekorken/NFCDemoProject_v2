import {extendTheme} from 'native-base';

const appColors = {
  app: {
    primary: '#28208C',
    secondary: '#7065EF',
    background: '#0A0A0A',
    text: '#FFFFFF',
    placeholder: '#e3e3e3',
    border: '#b5b5b5',
    frame: '#505050',
    field: '#1f1e1e',
    white: '#FFFFFF',
    black: '#000000',
  },
};

export const theme = extendTheme({
  colors: appColors,
});
