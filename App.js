import React from 'react';
import { Text, View } from 'react-native';
import AppNavigation from './src/navigation/AppNavigation';
import { Provider } from 'react-redux';
import Store from './src/redux/Store';

const App = () => {
  return (
    <Provider store={Store}>
      <AppNavigation />
    </Provider>
  );
};

export default App;
