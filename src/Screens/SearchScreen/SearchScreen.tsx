import React, { useEffect, useState, useRef } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  Image,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Keyboard,
} from "react-native";
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MOVIE_DB_API_KEY } from "../../constants";


interface Movie {
  id: number;
  title: string;
  backdrop_path: string | null;
  poster_path: string | null;
  vote_average: number;
}


const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w300";
const DEBOUNCE_MS = 500;


const SearchScreen = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const trimmed = query.trim();

    if (!trimmed) {
      setResults([]);
      setHasSearched(false);
      setLoading(false);
      return;
    }

    setLoading(true);

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${MOVIE_DB_API_KEY}&language=en-US&query=${encodeURIComponent(trimmed)}&page=1&include_adult=false`
        );
        if (!res.ok) throw new Error("Network response was not ok");
        const data = await res.json();
        setResults(data?.results ?? []);
      } catch (err) {
        console.error("Movie search error:", err);
        setResults([]);
      } finally {
        setLoading(false);
        setHasSearched(true);
      }
    }, DEBOUNCE_MS);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  const isEmptyQuery = query.trim().length === 0;
  const noResults = !isEmptyQuery && hasSearched && !loading && results.length === 0;
  const showResults = !isEmptyQuery && results.length > 0 && !loading;


  const renderMovieItem = ({ item }: { item: Movie }) => {
    const imageUri = item.backdrop_path
      ? `${TMDB_IMAGE_BASE}${item.backdrop_path}`
      : item.poster_path
      ? `${TMDB_IMAGE_BASE}${item.poster_path}`
      : null;

    const rating = ((item.vote_average ?? 0) / 2).toFixed(1);

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.75}
        onPress={() => navigation?.navigate("MovieDetails", { movieId: item.id })}
      >
        <View style={styles.cardThumb}>
          {imageUri ? (
            <Image
              source={{ uri: imageUri }}
              style={styles.cardImage}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.cardImage, styles.cardImagePlaceholder]}>
              <Ionicons name="film-outline" size={28} color="#4F6492" />
            </View>
          )}
        </View>

        <View style={styles.cardInfo}>
          <Text style={styles.cardTitle} numberOfLines={2}>
            {item.title}
          </Text>
          <View style={styles.cardRatingRow}>
            <Text style={styles.cardStar}>★</Text>
            <Text style={styles.cardRating}>{rating} / 5</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };


  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.searchBar}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search"
          placeholderTextColor="#4F6492"
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
          onSubmitEditing={Keyboard.dismiss}
        />
        {loading ? (
          <ActivityIndicator size="small" color="#4F6492" style={styles.searchIcon} />
        ) : (
          <Ionicons name="search" size={20} color="#4F6492" style={styles.searchIcon} />
        )}
      </View>

      {isEmptyQuery && (
        <View style={styles.centeredState}>
          <Image
            source={require("../../assets/SearchPageImage1.png")}
            style={styles.stateImage}
            resizeMode="contain"
          />
          <Text style={styles.stateText}>Search for movies</Text>
        </View>
      )}

      {noResults && (
        <View style={styles.centeredState}>
          <Image
            source={require("../../assets/SearchPageImage2.png")}
            style={styles.stateImage}
            resizeMode="contain"
          />
          <Text style={styles.stateText}>No Search found</Text>
        </View>
      )}

      {showResults && (
        <FlatList
          data={results}
          keyExtractor={item => String(item.id)}
          renderItem={renderMovieItem}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0C111B",
  },

  // ── Search bar ──
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 12,
    marginTop: 12,
    marginBottom: 6,
    backgroundColor: "#182135",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  searchInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "400",
    padding: 0, // remove default Android padding
  },
  searchIcon: {
    marginLeft: 8,
  },

  // ── Centered empty / no-results states ──
  centeredState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 60, // offset visually above the tab bar
  },
  stateImage: {
    width: 180,
    height: 180,
  },
  stateText: {
    marginTop: 16,
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
  },

  // ── Results ──
  listContent: {
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 24,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0C111B",
    marginBottom: 12,
    borderRadius: 8,
    overflow: "hidden",
  },
  cardThumb: {
    width: 140,
    height: 80,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#182135",
  },
  cardImage: {
    width: "100%",
    height: "100%",
  },
  cardImagePlaceholder: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#182135",
  },
  cardInfo: {
    flex: 1,
    paddingHorizontal: 14,
    justifyContent: "center",
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 6,
    lineHeight: 20,
  },
  cardRatingRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardStar: {
    color: "#F5C518",
    fontSize: 14,
    marginRight: 4,
  },
  cardRating: {
    color: "#CCC",
    fontSize: 13,
    fontWeight: "500",
  },
});

export default SearchScreen;