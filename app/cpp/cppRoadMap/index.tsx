import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
const { width, height } = Dimensions.get('window');
export default function cppRoadMap() {
    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 20, backgroundColor: '#F0F4FF' }}>
            <View style={styles.container}>

                {/* Header Section */}
                <View style={styles.headerSection}>
                    <Text style={styles.welcomeText}>🚀 C++ Complete Learning RoadMap</Text>
                    <Text style={styles.subtitleText}>A step-by-step guide for beginners to follow easily</Text>
                </View>

                {/* 1. Start Here - Basics */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>1. Start Here — Basics of C++</Text>
                    <Text style={styles.sectionDescription}>(Users should begin from these topics)</Text>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>1️⃣     Introduction to C++</Text>
                        <Text style={styles.cardItem}>→ What is C++, why it's used, how it works.</Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>2️⃣ C++ Program Structure</Text>
                        <Text style={styles.cardItem}>→ Learn how a program is written (header files, main(), braces).</Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>3️⃣ Input & Output</Text>
                        <Text style={styles.cardItem}>→ How to take input and show output using cin and cout.</Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>4️⃣ Variables & Data Types</Text>
                        <Text style={styles.cardItem}>→ Learn how to store values (int, float, char, string).</Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>5️⃣ Operators</Text>
                        <Text style={styles.cardItem}>→ Understanding math, logical & comparison operations.</Text>
                    </View>
                </View>

                {/* 2. Build Logic */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}> 2. Build Logic — Control Flow</Text>
                    <Text style={styles.sectionDescription}>(Teach users how programs make decisions)</Text>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>6️⃣ Control Flow (Conditional + Looping)</Text>
                        <Text style={styles.cardItem}>→ if-else, switch, for loop, while loop, do-while loop.</Text>
                    </View>
                </View>

                {/* 3. Reusable Code */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}> 3. Reusable Code — Functions</Text>
                    <Text style={styles.sectionDescription}>(One of the most important concepts)</Text>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>7️⃣ Functions</Text>
                        <Text style={styles.cardItem}>→ void, return, parameters, overloading, recursion (later).</Text>
                    </View>
                </View>

                {/* 4. Data Handling */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}> 4. Data Handling — Arrays & Strings</Text>
                    <Text style={styles.sectionDescription}>(Learn how to manage multiple values)</Text>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>8️⃣ Arrays</Text>
                        <Text style={styles.cardItem}>→ Single-array, multi-array, array operations.</Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>9️⃣ Strings</Text>
                        <Text style={styles.cardItem}>→ Basic string handling, functions, char arrays.</Text>
                    </View>
                </View>

                {/* 5. Structured Data */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>5. Structured Data — Basic C++ Features</Text>
                    <Text style={styles.sectionDescription}>(Before OOP, these help a lot)</Text>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>🔹 Structures</Text>
                        <Text style={styles.cardItem}>→ Grouping different data types.</Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>🔹 Enumerations & Type Aliasing</Text>
                        <Text style={styles.cardItem}>→ Easy ways to name constant sets.</Text>
                    </View>
                </View>

                {/* 6. Memory Power */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}> 6. Memory Power — Pointers & References</Text>
                    <Text style={styles.sectionDescription}>(Core feature of C++)</Text>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>🔸 Pointers</Text>
                        <Text style={styles.cardItem}>→ Memory addresses, pointer operations.</Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>🔸 References</Text>
                        <Text style={styles.cardItem}>→ Alternative to pointers (safe and easy).</Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>🔸 Dynamic Memory (Core C++)</Text>
                        <Text style={styles.cardItem}>→ new, delete, memory allocation.</Text>
                    </View>
                </View>

                {/* 7. Additional Core Concepts */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}> 7. Additional Core Concepts</Text>
                    <Text style={styles.sectionDescription}>(Useful for real projects)</Text>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>🔹 Storage Classes</Text>
                        <Text style={styles.cardItem}>→ auto, static, extern, register.</Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>🔹 Preprocessor Directives</Text>
                        <Text style={styles.cardItem}>→ #include, #define, macros.</Text>
                    </View>
                </View>

                {/* 8. Working With Files */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}> 8. Working With Files</Text>
                    <Text style={styles.sectionDescription}>(For projects & practical applications)</Text>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>🔹 File Handling</Text>
                        <Text style={styles.cardItem}>→ Create, read, write, append files.</Text>
                    </View>
                </View>

                {/* 9. Safe Coding */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}> 9. Safe Coding — Errors & Exceptions</Text>
                    <Text style={styles.sectionDescription}>(Modern C++ practice)</Text>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>🔸 Exception Handling</Text>
                        <Text style={styles.cardItem}>→ try, catch, throw.</Text>
                    </View>
                </View>


            </View>
        </ScrollView>
    )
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
        fontSize: width * 0.065,
        color: '#1E293B',
        textAlign: 'center',
        fontWeight: '700',
        marginBottom: 10,
    },
    subtitleText: {
        fontSize: width * 0.04,
        color: '#64748B',
        textAlign: 'center',
        fontWeight: '500',
    },
    sectionContainer: {
        width: '100%',
        marginBottom: 30,
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    sectionTitle: {
        fontSize: width * 0.055,
        color: '#6366F1',
        fontWeight: '700',
        marginBottom: 8,
    },
    sectionDescription: {
        fontSize: width * 0.038,
        color: '#64748B',
        marginBottom: 20,
        fontWeight: '500',
    },
    card: {
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#6366F1',
    },
    cardTitle: {
        fontSize: width * 0.045,
        color: '#1E293B',
        fontWeight: '700',
        marginBottom: 12,
    },
    cardItem: {
        fontSize: width * 0.038,
        color: '#475569',
        marginBottom: 6,
        lineHeight: 22,
    },
    tipsContainer: {
        width: '100%',
        backgroundColor: '#FEF3C7',
        borderRadius: 16,
        padding: 20,
        marginTop: 10,
        borderWidth: 2,
        borderColor: '#F59E0B',
    },
    tipsTitle: {
        fontSize: width * 0.05,
        color: '#92400E',
        fontWeight: '700',
        marginBottom: 15,
        textAlign: 'center',
    },
    tipItem: {
        fontSize: width * 0.038,
        color: '#78350F',
        marginBottom: 10,
        lineHeight: 22,
        fontWeight: '500',
    },
}
);