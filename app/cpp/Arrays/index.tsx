import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Arrays() {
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
                    <Text style={styles.mainTitle}>📊 Arrays in C++</Text>
                    <Text style={styles.subtitle}>
                        Store multiple values of the same type
                    </Text>
                </View>

                {/* Introduction */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>💡</Text>
                        <Text style={styles.cardHeaderTitle}>What is an Array?</Text>
                    </View>
                    <Text style={styles.description}>
                        An array is a collection of elements of the same data type stored in contiguous memory locations.
                        Arrays allow you to store multiple values using a single variable name.
                    </Text>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>
                            <Text style={styles.bold}>Fixed Size:</Text> Array size is determined at declaration
                        </Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>
                            <Text style={styles.bold}>Zero-Indexed:</Text> First element is at index 0
                        </Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>
                            <Text style={styles.bold}>Same Type:</Text> All elements must be of the same data type
                        </Text>
                    </View>
                </View>

                {/* Array Declaration */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>📝</Text>
                        <Text style={styles.cardHeaderTitle}>Array Declaration & Initialization</Text>
                    </View>

                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>1️⃣ Declaration</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>data_type array_name[size];</Text>
                            <Text style={styles.codeText}>int numbers[5];</Text>
                        </View>
                    </View>

                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>2️⃣ Initialization</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>int numbers[5] = {'{'}1, 2, 3, 4, 5{'}'};</Text>
                            <Text style={styles.codeText}>int numbers[] = {'{'}1, 2, 3{'}'}; // size auto-calculated</Text>
                        </View>
                    </View>

                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>3️⃣ Partial Initialization</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>int numbers[5] = {'{'}1, 2{'}'}; // rest are 0</Text>
                        </View>
                    </View>
                </View>

                {/* Accessing Elements */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🎯</Text>
                        <Text style={styles.cardHeaderTitle}>Accessing Array Elements</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>int arr[3] = {'{'}10, 20, 30{'}'};</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>cout &lt;&lt; arr[0]; // Output: 10</Text>
                        <Text style={styles.codeText}>cout &lt;&lt; arr[1]; // Output: 20</Text>
                        <Text style={styles.codeText}>arr[2] = 35;      // Modify element</Text>
                    </View>
                </View>

                {/* Multi-dimensional Arrays */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🎲</Text>
                        <Text style={styles.cardHeaderTitle}>Multi-dimensional Arrays</Text>
                    </View>
                    <Text style={styles.description}>
                        Arrays can have multiple dimensions (2D, 3D, etc.). The most common is 2D array (matrix).
                    </Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>// 2D Array Declaration</Text>
                        <Text style={styles.codeText}>int matrix[3][4]; // 3 rows, 4 columns</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>// Initialization</Text>
                        <Text style={styles.codeText}>int matrix[2][3] = {'{'}</Text>
                        <Text style={styles.codeText}>    {'{'}1, 2, 3{'}'},</Text>
                        <Text style={styles.codeText}>    {'{'}4, 5, 6{'}'}</Text>
                        <Text style={styles.codeText}>{'}'};</Text>
                    </View>
                </View>

                {/* Array Operations */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>⚙️</Text>
                        <Text style={styles.cardHeaderTitle}>Common Array Operations</Text>
                    </View>

                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>🔹 Traversing an Array</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>int arr[5] = {'{'}1, 2, 3, 4, 5{'}'};</Text>
                            <Text style={styles.codeText}>for(int i = 0; i &lt; 5; i++) {'{'}</Text>
                            <Text style={styles.codeText}>    cout &lt;&lt; arr[i] &lt;&lt; " ";</Text>
                            <Text style={styles.codeText}>{'}'}</Text>
                        </View>
                    </View>

                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>🔹 Finding Array Size</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>int arr[5] = {'{'}1, 2, 3, 4, 5{'}'};</Text>
                            <Text style={styles.codeText}>int size = sizeof(arr) / sizeof(arr[0]);</Text>
                        </View>
                    </View>
                </View>

                {/* Array Tips */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>💡</Text>
                        <Text style={styles.cardHeaderTitle}>Important Points</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>⚠️</Text>
                        <Text style={styles.bulletText}>Array indices start from 0 and end at (size-1)</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>⚠️</Text>
                        <Text style={styles.bulletText}>Accessing out-of-bounds indices causes undefined behavior</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>⚠️</Text>
                        <Text style={styles.bulletText}>Array size must be known at compile time (unless using dynamic allocation)</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✅</Text>
                        <Text style={styles.bulletText}>Use loops to process array elements efficiently</Text>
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
