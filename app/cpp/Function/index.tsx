import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Functions() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.mainTitle}>📦 Functions in C++</Text>
                    <Text style={styles.subtitle}>
                        Organize your code into reusable blocks
                    </Text>
                </View>

                {/* Introduction */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>💡</Text>
                        <Text style={styles.cardHeaderTitle}>What are Functions?</Text>
                    </View>
                    <Text style={styles.description}>
                        A function is a block of code that performs a specific task. Functions help organize code,
                        make it reusable, and easier to maintain.
                    </Text>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>
                            <Text style={styles.bold}>Function Declaration:</Text> Tells the compiler about function name, return type, and parameters
                        </Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>
                            <Text style={styles.bold}>Function Definition:</Text> Contains the actual body of the function
                        </Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>
                            <Text style={styles.bold}>Function Call:</Text> Executes the function
                        </Text>
                    </View>
                </View>

                {/* Function Syntax */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>📝</Text>
                        <Text style={styles.cardHeaderTitle}>Function Syntax</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>
                            return_type function_name(parameter_list) {'{'}
                        </Text>
                        <Text style={styles.codeText}>    // function body</Text>
                        <Text style={styles.codeText}>    return value;</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                    </View>
                </View>

                {/* Types of Functions */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🔢</Text>
                        <Text style={styles.cardHeaderTitle}>Types of Functions</Text>
                    </View>

                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>1️⃣ Functions with No Arguments and No Return Value</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>void greet() {'{'}</Text>
                            <Text style={styles.codeText}>    cout &lt;&lt; "Hello!" &lt;&lt; endl;</Text>
                            <Text style={styles.codeText}>{'}'}</Text>
                        </View>
                    </View>

                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>2️⃣ Functions with Arguments but No Return Value</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>void greet(string name) {'{'}</Text>
                            <Text style={styles.codeText}>    cout &lt;&lt; "Hello, " &lt;&lt; name &lt;&lt; endl;</Text>
                            <Text style={styles.codeText}>{'}'}</Text>
                        </View>
                    </View>

                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>3️⃣ Functions with No Arguments but Return Value</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>int getNumber() {'{'}</Text>
                            <Text style={styles.codeText}>    return 42;</Text>
                            <Text style={styles.codeText}>{'}'}</Text>
                        </View>
                    </View>

                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>4️⃣ Functions with Arguments and Return Value</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>int add(int a, int b) {'{'}</Text>
                            <Text style={styles.codeText}>    return a + b;</Text>
                            <Text style={styles.codeText}>{'}'}</Text>
                        </View>
                    </View>
                </View>

                {/* Function Parameters */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>📤</Text>
                        <Text style={styles.cardHeaderTitle}>Parameter Passing</Text>
                    </View>

                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>🔹 Pass by Value (Default)</Text>
                        <Text style={styles.description}>
                            A copy of the argument is passed. Changes don't affect the original variable.
                        </Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>void modify(int x) {'{'}</Text>
                            <Text style={styles.codeText}>    x = 10; // doesn't affect original</Text>
                            <Text style={styles.codeText}>{'}'}</Text>
                        </View>
                    </View>

                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>🔹 Pass by Reference</Text>
                        <Text style={styles.description}>
                            The actual variable is passed. Changes affect the original variable.
                        </Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>void modify(int &x) {'{'}</Text>
                            <Text style={styles.codeText}>    x = 10; // affects original</Text>
                            <Text style={styles.codeText}>{'}'}</Text>
                        </View>
                    </View>
                </View>

                {/* Function Overloading */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🔄</Text>
                        <Text style={styles.cardHeaderTitle}>Function Overloading</Text>
                    </View>
                    <Text style={styles.description}>
                        Multiple functions can have the same name with different parameters.
                    </Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>int add(int a, int b) {'{'}</Text>
                        <Text style={styles.codeText}>    return a + b;</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>double add(double a, double b) {'{'}</Text>
                        <Text style={styles.codeText}>    return a + b;</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                    </View>
                </View>

                {/* Inline Functions */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>⚡</Text>
                        <Text style={styles.cardHeaderTitle}>Inline Functions</Text>
                    </View>
                    <Text style={styles.description}>
                        Inline functions are expanded at compile time for better performance.
                    </Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>inline int square(int x) {'{'}</Text>
                        <Text style={styles.codeText}>    return x * x;</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                    </View>
                </View>

                {/* Recursion */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🔁</Text>
                        <Text style={styles.cardHeaderTitle}>Recursive Functions</Text>
                    </View>
                    <Text style={styles.description}>
                        A function that calls itself.
                    </Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>int factorial(int n) {'{'}</Text>
                        <Text style={styles.codeText}>    if (n &lt;= 1) return 1;</Text>
                        <Text style={styles.codeText}>    return n * factorial(n - 1);</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                    </View>
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0F4FF',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: width * 0.05,
        paddingBottom: height * 0.05,
    },
    header: {
        marginBottom: height * 0.03,
        alignItems: 'center',
    },
    mainTitle: {
        fontSize: width * 0.07,
        fontWeight: 'bold',
        color: '#1E293B',
        textAlign: 'center',
        marginBottom: height * 0.01,
    },
    subtitle: {
        fontSize: width * 0.04,
        color: '#64748B',
        textAlign: 'center',
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: width * 0.05,
        marginBottom: height * 0.02,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: height * 0.015,
    },
    cardHeaderIcon: {
        fontSize: width * 0.06,
        marginRight: width * 0.02,
    },
    cardHeaderTitle: {
        fontSize: width * 0.05,
        fontWeight: 'bold',
        color: '#1E293B',
    },
    description: {
        fontSize: width * 0.04,
        color: '#64748B',
        lineHeight: width * 0.06,
        marginBottom: height * 0.01,
    },
    bulletPoint: {
        flexDirection: 'row',
        marginBottom: height * 0.01,
        paddingLeft: width * 0.02,
    },
    bullet: {
        fontSize: width * 0.04,
        color: '#6366F1',
        marginRight: width * 0.02,
    },
    bulletText: {
        flex: 1,
        fontSize: width * 0.04,
        color: '#64748B',
        lineHeight: width * 0.06,
    },
    bold: {
        fontWeight: 'bold',
        color: '#1E293B',
    },
    codeBlock: {
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: width * 0.04,
        marginTop: height * 0.01,
    },
    codeText: {
        fontFamily: 'monospace',
        fontSize: width * 0.035,
        color: '#A5F3FC',
        lineHeight: width * 0.055,
    },
    typeSection: {
        marginBottom: height * 0.02,
    },
    typeTitle: {
        fontSize: width * 0.042,
        fontWeight: '600',
        color: '#6366F1',
        marginBottom: height * 0.01,
    },
});