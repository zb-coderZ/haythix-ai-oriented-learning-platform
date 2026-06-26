import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
export default function SignUp() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const HandleSignIn = () => {
        if (!email || !password || !firstName || !lastName || !confirmPassword) {
            alert("Please fill the required Field");
        }
        else if (!email.includes('@')) {
            alert("Fill the email Correctly")
        }
        else if (password.length < 8) {
            alert("Password must be 8 characters")
        }
        else if (password !== confirmPassword) {
            alert("Password does not match")
        }
        else {
            alert("Sign In Successfully");
            router.push('/Home');
        }
    }

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingVertical: 40, backgroundColor: '#F8F9FF' }}>
            <View>
                <Text style={styles.title}>
                    Sign Up
                    <Text style={{ color: '#EC4899' }}>.</Text>
                </Text>

                <Text style={{ color: '#64748B', fontSize: 16, paddingLeft: 20, paddingRight: 20, textAlign: 'center', marginTop: 20 }}>
                    Sign up to access personalized courses and continue learning with Haythix.
                </Text>

                <View style={styles.container}>
                    <Text style={{ fontSize: 16, color: '#1E293B', fontWeight: 'bold' }}>First Name</Text>
                    <TextInput style={styles.input01}
                        placeholder="Enter First Name Here"
                        placeholderTextColor="#94A3B8"
                        value={firstName}
                        onChangeText={setFirstName}
                    >
                    </TextInput>
                    <Text style={{ fontSize: 16, color: '#1E293B', fontWeight: 'bold' }}>Last Name</Text>
                    <TextInput style={styles.input01}
                        placeholder="Enter Last Name Here"
                        placeholderTextColor="#94A3B8"
                        value={lastName}
                        onChangeText={setLastName}
                    >
                    </TextInput>
                    <Text style={{ fontSize: 16, color: '#1E293B', fontWeight: 'bold' }}>Email Here</Text>
                    <TextInput style={styles.input01}
                        placeholder="Enter your email"
                        placeholderTextColor="#94A3B8"
                        value={email}
                        onChangeText={setEmail}
                    ></TextInput>

                    <Text style={{ fontSize: 16, color: '#1E293B', fontWeight: 'bold' }}>Password</Text>
                    <TextInput style={styles.input01}
                        placeholder="Enter your Password"
                        placeholderTextColor="#94A3B8"
                        value={password}
                        onChangeText={setPassword}
                    ></TextInput>

                    <Text style={{ fontSize: 16, color: '#1E293B', fontWeight: 'bold' }}>Confirm Password</Text>
                    <TextInput style={styles.input01}
                        placeholder="Confirm Your Password"
                        placeholderTextColor="#94A3B8"
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                    ></TextInput>
                </View>
                <TouchableOpacity style={styles.button} onPress={HandleSignIn}
                >
                    <Text style={{
                        backgroundColor: '#6366F1',
                        padding: 15, color: 'white', width: '100%', textAlign: 'center', borderRadius: 15,
                        fontWeight: '600',
                        fontSize: 16,
                        shadowColor: '#6366F1',
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.3,
                        shadowRadius: 8,
                        elevation: 8,
                    }}
                    >
                        Sign Up
                    </Text>
                </TouchableOpacity>
                <View style={styles.container01}>
                    <Text style={{
                        color: '#64748B',
                    }}>
                        Have an account?
                    </Text>

                    <Text style={{
                        color: '#6366F1',
                        fontWeight: '700',
                    }}
                        onPress={() => router.push('/SignIn')}
                    >
                        Sign In
                    </Text>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container01: {
        display: 'flex', flexDirection: 'row',
        gap: 5,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
    },
    button: {
        color: 'white',
        paddingLeft: 20,
        paddingRight: 20,
        marginTop: 50,
        alignItems: 'center',

    },
    input01: {
        height: 50,
        width: '100%',
        backgroundColor: 'white',
        borderWidth: 2,
        borderRadius: 12,
        borderColor: '#E2E8F0',
        paddingLeft: 15,
        color: '#1E293B',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    container: {
        marginTop: 50,
        paddingLeft: 20,
        paddingRight: 20,
        gap: 10,

    },
    title: {
        color: '#1E293B',
        fontSize: 28,
        fontWeight: 'bold',
        paddingLeft: 20,
        paddingRight: 20,
        textAlign: 'center',
        marginTop: 30,
    }
});