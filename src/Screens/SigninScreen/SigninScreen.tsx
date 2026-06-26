import { useState } from "react";
import { View, Text, StyleSheet, TextInput, Pressable, ActivityIndicator, Alert } from "react-native";
import { BASE_URL, MOVIE_DB_API_KEY } from "../../constants";
import { useNavigation } from "@react-navigation/native";
import { storage } from "../../../App";

const SigninScreen = () => {
    const navigate = useNavigation();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [focusedField, setFocusedField] = useState<"username" | "password" | null>(null);
    const [userDetails, setUserDetails] = useState({
        username: "",
        password: ""
    });

    const LoginClickHandler = async () => {
        if (userDetails.username.trim() === "" || userDetails.password.trim() === "") {
            Alert.alert("Please enter both username and password.");
            return;
        }
        setIsLoading(true);
        try {
            const response = await fetch(`https://api.themoviedb.org/3/authentication/token/validate_with_login?api_key=${MOVIE_DB_API_KEY}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ...userDetails,
                    request_token: storage.getString("request_token")
                })
            });
            const res = await response.json();
            if (res?.success === false && res?.status_code === 33 || 5) {
                const response = await fetch(`${BASE_URL}/new?api_key=${MOVIE_DB_API_KEY}`);
                const res = await response.json();
                if (res?.success) {
                    storage.set("request_token", res.request_token);
                    await fetch(`${BASE_URL}/validate_with_login?api_key=${MOVIE_DB_API_KEY}`, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            ...userDetails,
                            request_token: storage.getString("request_token")
                        })
                    });
                    storage.set("user", JSON.stringify(userDetails))
                    storage.set("login", true)
                    navigate.replace("MainTabs");
                    return;
                }
                storage.set("login", true)
                navigate.replace("MainTabs");
            }
        } catch (error) {
            console.log("Error in LoginClickHandler: ", error);
        } finally {
            setIsLoading(false);
            setUserDetails({
                username: "",
                password: ""
            });
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.headingContainer}>
                <View>
                    <Text style={styles.heading}>Sign in</Text>
                </View>
                <View>
                    <Text style={styles.subHeading}>Sign in to your Self Service Portal</Text>
                </View>
            </View>
            <View>
                <View>
                    <Text style={styles.inputHeading}>Name</Text>
                    <TextInput
                        placeholder="Username"
                        value={userDetails.username}
                        placeholderTextColor={"#4F6492"}
                        onChangeText={(text) => setUserDetails({ ...userDetails, username: text })}
                        style={[
                            styles.input,
                            focusedField === "username" && styles.inputFocused,
                        ]}
                        onFocus={() => setFocusedField("username")}
                        onBlur={() => setFocusedField(null)}
                    />
                </View>
                <View>
                    <Text style={styles.inputHeading}>Password</Text>
                    <TextInput
                        placeholder="Password"
                        secureTextEntry
                        value={userDetails.password}
                        placeholderTextColor={"#4F6492"}
                        onChangeText={(text) => setUserDetails({ ...userDetails, password: text })}
                        onFocus={() => setFocusedField("password")}
                        onBlur={() => setFocusedField(null)}
                        style={[
                            styles.input,
                            focusedField === "password" && styles.inputFocused,
                        ]}
                    />
                </View>
            </View>
            <Pressable onPress={() => { !isLoading && LoginClickHandler() }} style={styles.button}>
                {isLoading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.loginButtonText}>LOG IN</Text>}
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0C111B",
        justifyContent: "center",
        paddingHorizontal: 16,
    },
    heading: {
        color: "#FFFFFF",
        fontSize: 24,
        fontWeight: 500,
        marginBottom: 10,
    },
    subHeading: {
        color: "#E0E0E0",
        fontSize: 14,
        fontWeight: 400,
    },
    headingContainer: {
        marginBottom: 30,
    },
    inputHeading: {
        color: "#E0E0E0",
        fontSize: 14,
        fontWeight: 400,
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        backgroundColor: "#1A1F2C",
        color: "#E0E0E0",
        fontSize: 14,
        fontWeight: 400,
        marginBottom: 10,
        borderRadius: 8,
        paddingHorizontal: 10,
    },
    button: {
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 36,
        backgroundColor: "#FF7D65",
        height: 40,
        fontSize: 14,
        fontWeight: 400,
        marginTop: 30,
    },
    loginButtonText: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: 400,
    },
    inputFocused: {
        borderColor: "#164AB2",
    }
});

export default SigninScreen;