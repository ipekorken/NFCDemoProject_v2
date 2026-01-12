import {combineReducers, configureStore} from '@reduxjs/toolkit';
import app from './reducers/appReducer';

const rootReducer = combineReducers({
  app: app,
});

export const store = configureStore({
  reducer: rootReducer,
});
export default store;
