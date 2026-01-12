import {createContext, useContext, useState} from 'react';

const AppContext = createContext({});

export const AppContextProvider = props => {
  const bottom_tab_enums = {
    scan_tag_tab_index: 0,
    write_ndef_tab_index: 1,
  };
  const [selectedFooterTabIndex, setSelectedFooterTabIndex] = useState(
    bottom_tab_enums?.scan_tag_tab_index,
  );

  return (
    <AppContext.Provider
      value={{
        selectedFooterTabIndex,
        setSelectedFooterTabIndex,
        bottom_tab_enums,
      }}>
      {props.children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  return context;
};
