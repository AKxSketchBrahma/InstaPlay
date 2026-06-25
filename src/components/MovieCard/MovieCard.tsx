import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Pressable
} from "react-native";
import { IMAGE_BASE_URL } from "../../constants";
import { useNavigation } from "@react-navigation/native";

const MovieCard = ({ movie }: any) => {
  const navigation = useNavigation();

  return (
    <Pressable onPress={() => {
      navigation.navigate('MovieDetails', { movieId: movie.id });
    }}>
      <View style={styles.card}>
        <Image
          source={{
            uri: `${IMAGE_BASE_URL}${movie.poster_path}`,
          }}
          style={styles.poster}
          resizeMode="cover"
        />

        <View style={styles.bottomSection}>
          <View>
            <Text numberOfLines={1} style={styles.title}>
              {movie.title}
            </Text>

            <View style={styles.ratingRow}>
              <Image source={require('../../assets/Star1.png')} style={{ width: 18, height: 18 }} />
              <Text style={styles.rating}>
                {(movie.vote_average / 2).toFixed(1)} / 5
              </Text>
            </View>
          </View>

          <TouchableOpacity style={styles.playBtn}>
            <Image source={require('../../assets/MoviePlay.png')} style={{ width: 50, height: 50 }} />
          </TouchableOpacity>
        </View>
      </View>
    </Pressable>
  );
};

export default MovieCard;

const styles = StyleSheet.create({
  card: {
    marginBottom: 20,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#132B53",
  },

  poster: {
    width: "100%",
    height: 220,
  },

  bottomSection: {
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "600",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  rating: {
    color: "#fff",
    marginLeft: 8,
    fontSize: 16,
  },

  playBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    // backgroundColor: "#FF6B6B",
    justifyContent: "center",
    alignItems: "center",
  },
});