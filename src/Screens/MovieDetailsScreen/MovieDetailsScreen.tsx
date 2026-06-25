import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  useWindowDimensions,
  StatusBar,
  Alert,
  Pressable,
  Button
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { BASE_URL, IMAGE_BASE_URL, MOVIE_DB_API_KEY } from '../../constants';
import YoutubePlayer from 'react-native-youtube-iframe';

const BackIcon = () => (
  <Text style={styles.iconText}>{'←'}</Text>
);

const PlayIcon = () => (
  <View style={styles.playButtonInner}>
    <Text style={styles.playArrow}>{'▶'}</Text>
  </View>
);

const VolumeIcon = () => (
  <Text style={[styles.iconText, styles.iconSmall]}>{'🔊'}</Text>
);

const FullscreenIcon = () => (
  <Text style={[styles.iconText, styles.iconSmall]}>{'⛶'}</Text>
);

const MovieDetailsScreen = ({ route, navigation }: any) => {
  const { movieId } = route.params;
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const playerRef = useRef(null);

  const isLandscape = width > height;

  const [movie, setMovie] = useState(null);
  const [movieKey, setMovieKey] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);


  const onStateChange = useCallback((state) => {
    if (state === "ended") {
      setPlaying(false);
      Alert.alert("video has finished playing!");
    }
  }, []);

  const togglePlaying = useCallback(() => {
    setPlaying((prev) => !prev);
  }, []);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${movieId}?api_key=${MOVIE_DB_API_KEY}&language=en-US`
        );
        if (!res.ok) throw new Error('Failed to fetch movie details');
        const data = await res.json();
        setMovie(data);
      } catch (e: any) {
        setError(e.message ?? 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [movieId]);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${MOVIE_DB_API_KEY}&language=en-US`
        );
        if (!res.ok) throw new Error('Failed to fetch movie details');
        const data = await res.json();
        setMovieKey(data?.results?.[0]?.key);
      } catch (e: any) {
        setError(e.message ?? 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [movieId]);

  console.log("Movie key", movieKey);

  const heroHeight = isLandscape ? height : Math.round(height * 0.42);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#FF6B35" />
      </View>
    );
  }

  if (error || !movie) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error ?? 'Something went wrong.'}</Text>
      </View>
    );
  }

  const backdropUri = `${IMAGE_BASE_URL}${movie.backdrop_path}`;
  const releaseYear = movie.release_date?.split('-')[0] ?? '—';
  const rating = (movie.vote_average / 2).toFixed(2);
  const languages = movie.spoken_languages
    .map(l => l.english_name)
    .join(', ');

  console.log("Movie", movie?.key)

  return (
    <View style={styles.root}>
      <SafeAreaView>
        <View style={styles.playerWrapper}>
          <YoutubePlayer
            height={220}
            play={playing}
            videoId={movieKey}
            onChangeState={onStateChange}
          />
        </View>
        {!isLandscape && (
          <View style={styles.content}>
            <Text style={styles.title}>{movie.title}</Text>

            <View style={styles.ratingRow}>
              <Text style={styles.ratingLabel}>Rating: </Text>
              <Text style={styles.ratingValue}>{rating}/5</Text>
            </View>

            <Text style={styles.overview}>{movie.overview}</Text>

            <View style={styles.divider} />

            <View style={styles.metaRow}>
              <Text style={styles.metaLabel}>Release Date</Text>
              <Text style={styles.metaValue}>{releaseYear}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.metaRow}>
              <Text style={styles.metaLabel}>Original Language</Text>
              <Text style={styles.metaValue}>{languages}</Text>
            </View>
          </View>
        )}
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0d1b2a',
  },
  playerWrapper: {
    width: '100%',
  },
  centered: {
    flex: 1,
    backgroundColor: '#0d1b2a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#FF6B35',
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 24,
  },

  heroContainer: {
    width: '100%',
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: 'transparent',
  },
  backButton: {
    position: 'absolute',
    left: 16,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.9)',
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButtonInner: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 4,
  },
  playArrow: {
    color: '#fff',
    fontSize: 26,
    lineHeight: 30,
  },
  heroControls: {
    position: 'absolute',
    bottom: 14,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  controlBtn: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    color: '#fff',
    fontSize: 22,
  },
  iconSmall: {
    fontSize: 20,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  title: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: 0.2,
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  ratingLabel: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '400',
  },
  ratingValue: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
  overview: {
    color: '#c8d4e0',
    fontSize: 15,
    lineHeight: 24,
    fontWeight: '400',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#2a3d56',
    marginVertical: 16,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  metaLabel: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    width: 148,
  },
  metaValue: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '400',
    flex: 1,
  },
});


export default MovieDetailsScreen;