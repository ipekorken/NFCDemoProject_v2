import {createSlice} from '@reduxjs/toolkit';

const appReducer = createSlice({
  name: 'app',
  initialState: {
    records: [],
  },
  reducers: {
    setRecords: (state, action) => {
      state.records = action.payload;
    },
  },
});

export const {setRecords} = appReducer.actions;
export default appReducer.reducer;
