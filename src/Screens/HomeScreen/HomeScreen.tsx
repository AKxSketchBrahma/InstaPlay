import React, {
    useState,
    useEffect,
    useCallback,
} from "react";

import {
    View,
    Text,
    FlatList,
    ActivityIndicator,
    StyleSheet,
    Image,
    RefreshControl,
} from "react-native";

import MovieCard from "../../components/MovieCard/MovieCard";
import { IMAGE_BASE_URL, MOVIE_DB_API_KEY } from "../../constants";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

const HomeScreen = () => {
    const [movies, setMovies] = useState<any[]>([]);
    const [page, setPage] = useState(1);

    const [loading, setLoading] = useState(false);

    const [loadingMore, setLoadingMore] =
        useState(false);

    const [refreshing, setRefreshing] =
        useState(false);

    const [hasMore, setHasMore] = useState(true);

    const fetchMovies = async (
        pageNumber = 1,
        isPagination = false
    ) => {
        if (loading || loadingMore) return;

        try {
            if (isPagination) {
                setLoadingMore(true);
            } else {
                setLoading(true);
            }

            const response = await fetch(
                `https://api.themoviedb.org/3/trending/movie/day?api_key=${MOVIE_DB_API_KEY}&page=${pageNumber}`
            );

            const data = await response.json();

            if (!data.results?.length) {
                setHasMore(false);
                return;
            }

            if (pageNumber === 1) {
                setMovies(data.results);
            } else {
                setMovies((prev) => {
                    const merged = [
                        ...prev,
                        ...data.results,
                    ];

                    // remove duplicates
                    return merged.filter(
                        (movie, index, self) =>
                            index ===
                            self.findIndex(
                                (m) => m.id === movie.id
                            )
                    );
                });
            }

            setPage(pageNumber);

            if (
                pageNumber >= data.total_pages
            ) {
                setHasMore(false);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
            setLoadingMore(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchMovies(1);
    }, []);

    const loadMore = () => {
        if (
            loadingMore ||
            loading ||
            !hasMore
        )
            return;

        fetchMovies(page + 1, true);
    };

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        setHasMore(true);
        fetchMovies(1);
    }, []);

    const renderFooter = () => {
        if (!loadingMore) return null;

        return (
            <ActivityIndicator
                color="#fff"
                size="large"
                style={{
                    marginVertical: 20,
                }}
            />
        );
    };

    if (loading && movies?.length === 0) {
        return (
            <View style={styles.container}>
                <ActivityIndicator
                    color="#fff"
                    size="large"
                    style={{
                        marginVertical: 20,
                    }}
                />
            </View>
        );
    }

    const heroMovie = movies[0];

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={movies}
                keyExtractor={(item) =>
                    item.id.toString()
                }
                renderItem={({ item }) => (
                    <MovieCard movie={item} />
                )}
                contentContainerStyle={{
                    paddingHorizontal: 20,
                    paddingBottom: 100,
                }}
                ListHeaderComponent={
                    <>
                        {heroMovie && (
                            <Image
                                source={{
                                    uri: `${IMAGE_BASE_URL}${heroMovie.backdrop_path}`,
                                }}
                                style={styles.heroBanner}
                            />
                        )}

                        <Text style={styles.heading}>
                            Trending
                        </Text>
                    </>
                }
                ListFooterComponent={
                    renderFooter
                }
                onEndReached={loadMore}
                onEndReachedThreshold={0.4}
                removeClippedSubviews
                initialNumToRender={8}
                maxToRenderPerBatch={10}
                windowSize={10}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                    />
                }
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#07111F",
    },

    heroBanner: {
        width: "100%",
        height: 220,
        borderRadius: 20,
        marginTop: 20,
        marginBottom: 30,
    },

    heading: {
        color: "#fff",
        fontSize: 30,
        fontWeight: "700",
        marginBottom: 20,
    },
});

export default HomeScreen;