import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { router } from 'expo-router';
const { width, height } = Dimensions.get('window');

export default function ProgrammingLanguage() {
    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 20, backgroundColor: '#F0F4FF' }}>
            <View style={styles.container}>

                {/* Header Section */}
                <View style={styles.headerSection}>
                    <Text style={styles.welcomeText}>Build your foundation in the world of software development</Text>
                </View>
                {/* Button Container */}
                <View style={styles.buttonPContainer}>
                    {/*  1st Row */}
                    <View style={styles.buttonChildContainer}>
                        <TouchableOpacity style={styles.button}>
                            <Text style={styles.buttonText}>C#</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button}
                         onPress={() => router.push("/cpp")}
                        >
                            <Text style={styles.buttonText}>C++</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button}>
                            <Text style={styles.buttonText}>Java</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button}>
                            <Text style={styles.buttonText}>Python</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button}>
                            <Text style={styles.buttonText}>Object-Oriented Programming (OOP)</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button}>
                            <Text style={styles.buttonText}>Data Structures & Algorithms (DSA)</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button}>
                            <Text style={styles.buttonText}>Database Fundamentals (SQL Basics)</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button}>
                            <Text style={styles.buttonText}>HTML</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button}>
                            <Text style={styles.buttonText}>CSS</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button}>
                            <Text style={styles.buttonText}>JavaScript</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button}>
                            <Text style={styles.buttonText}>TypeScript</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button}>
                            <Text style={styles.buttonText}>TypeScript</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button}>
                            <Text style={styles.buttonText}>Kotlin</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button}>
                            <Text style={styles.buttonText}>Swift</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button}>
                            <Text style={styles.buttonText}>Go (Golang)</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button}>
                            <Text style={styles.buttonText}>Rust Programming</Text>
                        </TouchableOpacity>

                    </View>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingHorizontal: '5%',
        paddingTop: height * 0.08,
        paddingBottom: '5%',
        backgroundColor: '#F0F4FF',
    },
    headerSection: {
        width: '100%',
        alignItems: 'center',
        marginBottom: height * 0.04,
        paddingHorizontal: '2%',
    },
    welcomeText: {
        fontSize: width * 0.055,
        color: '#1E293B',
        textAlign: 'center',
        fontWeight: '700',
    },
    buttonPContainer: {
        width: '100%',
        flexDirection: 'column',
        justifyContent: 'center',
    },
    buttonChildContainer: {
        flexDirection: 'row',
        gap: 20,
        marginBottom: 15,
        flexWrap: 'wrap',
    },
    button: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: '#6366F1',
        borderStyle: 'solid',
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 5,
        maxWidth: width * 0.9,
        flexShrink: 1,
    },
    buttonText: {
        color: '#6366F1',
        fontSize: 20,
        fontWeight: '700',
        flexWrap: 'wrap',
        textAlign: 'center',
    }

});
