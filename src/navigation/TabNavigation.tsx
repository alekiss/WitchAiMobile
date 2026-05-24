import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import OracleScreen from '../screens/OracleScreen';
import VisionScreen from '../screens/VisionScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigation() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: '#0F0014' },
        headerTintColor: '#7B2CBF',
        tabBarStyle: { backgroundColor: '#0F0014', borderTopColor: '#7B2CBF' },
        tabBarActiveTintColor: '#E0AAFF',
        tabBarIcon: ({ color, size }) => {
          let iconName: any = route.name === 'Oráculo' ? 'moon' : 'eye';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Oráculo" component={OracleScreen} />
      <Tab.Screen name="Visão" component={VisionScreen} />
    </Tab.Navigator>
  );
}