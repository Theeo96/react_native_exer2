import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

// 홈 화면
function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 홈</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('List')}
      >
        <Text style={styles.buttonText}>목록 보기</Text>
      </TouchableOpacity>
    </View>
  );
}

// 목록 화면
function ListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📋 목록</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Detail', {
          id: 1,
          title: '뉴스 제목',
          content: '뉴스 내용...'
        })}
      >
        <Text style={styles.buttonText}>상세 보기</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.homeButton]}
        onPress={() => navigation.popToTop()}
      >
        <Text style={styles.buttonText}>홈으로 바로 가기</Text>
      </TouchableOpacity>
    </View>
  );
}

// 상세 화면
function DetailScreen({ navigation, route }) {

  const { id, title, content } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📄 상세</Text>

      <TouchableOpacity
        style={[styles.button, styles.backButton]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>이전 화면</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.homeButton]}
        onPress={() => navigation.popToTop()}
      >
        <Text style={styles.buttonText}>홈으로 바로 가기</Text>
      </TouchableOpacity>
    </View>
  );
}

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#6200EE' },
          headerTintColor: '#fff',
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: '홈' }} />
        <Stack.Screen name="List" component={ListScreen} options={{ title: '목록' }} />
        <Stack.Screen name="Detail" component={DetailScreen}
          options={({route}) => ({ title: route.params.title })} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 15,
  },
  title: {
    fontSize: 32,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#6200EE',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    width: 200,
    alignItems: 'center',
  },
  backButton: {
    backgroundColor: '#757575',
  },
  homeButton: {
    backgroundColor: '#00897B',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});