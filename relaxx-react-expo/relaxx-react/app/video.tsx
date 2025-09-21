import { VideoView, useVideoPlayer } from 'expo-video';
import { Dimensions, StyleSheet, View } from 'react-native';

export default function VideoScreen() {
  const { width } = Dimensions.get('window');
  
  const player = useVideoPlayer(require('../assets/video.mp4'), player => {
    player.loop = true;
  });

  return (
    <View style={styles.container}>
      <VideoView
        style={[styles.video, { width: width - 40 }]}
        player={player}
        allowsFullscreen
        allowsPictureInPicture
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
    padding: 20,
  },
  video: {
    height: 300,
    borderRadius: 8,
  },
});
