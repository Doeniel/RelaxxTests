import { router } from 'expo-router';
import { Button, View } from 'react-native';

export default function HomeScreen() {
  const navigateToHello = () => {
    router.push('/hello' as any);
  };

  const navigateToVideo = () => {
    router.push('/video' as any);
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', gap: 20, padding: 20 }}>
      <Button title="Button 1" onPress={() => alert('Button 1')} />
      <Button title="Button 2" onPress={() => alert('Button 2')} />
      <Button title="Hello World" onPress={navigateToHello} />
      <Button title="Play Video" onPress={navigateToVideo} />
    </View>
  );
}
