import { View, Text } from 'react-native';
import React, { FC } from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';

type AppScreenRouteProp = RouteProp<
  { AppScreen: { sort: string } },
  'AppScreen'
>;

const AppScreen: FC = () => {
  const routes = useRoute<AppScreenRouteProp>();
  console.log(routes?.params?.sort);
  return (
    <View>
      <Text>AppScreen : {routes?.params?.sort}</Text>
    </View>
  );
};

export default AppScreen;
