import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
const { width, height } = Dimensions.get('window');

export default function Introduction() {
    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 20, backgroundColor: '#F0F4FF' }}>
            <View style={styles.container}>

                {/* Header Section */}
                <View style={styles.headerSection}>
                    <Text style={styles.mainTitle}>Introduction to C++</Text>
                    <Text style={styles.subtitle}>Learn the Basics & Why It Matters</Text>
                </View>

                {/* What is C++ */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>📘</Text>
                        <Text style={styles.cardTitle}>What is C++?</Text>
                    </View>

                    <Text style={styles.paragraph}>
                        C++ is a <Text style={styles.bold}>cross-platform programming language</Text> used to build fast and powerful applications.
                    </Text>
                    <Text style={styles.paragraph}>
                        It was created by <Text style={styles.highlight}>Bjarne Stroustrup</Text> as an improved version of the C language.
                    </Text>
                    <Text style={styles.paragraph}>
                        C++ is popular because it gives developers <Text style={styles.bold}>full control over memory and system resources</Text>, which makes it perfect for performance-heavy software like game engines, operating systems, and real-time applications.
                    </Text>

                    <View style={styles.infoBox}>
                        <Text style={styles.infoIcon}>📅</Text>
                        <View style={styles.infoContent}>
                            <Text style={styles.infoTitle}>Evolution Timeline</Text>
                            <Text style={styles.infoText}>
                                The language has evolved over time, with major updates released in <Text style={styles.bold}>2011, 2014, 2017, 2020, and 2023</Text> (C++11, C++14, C++17, C++20, C++23).
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Why Use C++ */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>💡</Text>
                        <Text style={styles.cardTitle}>Why Use C++?</Text>
                    </View>

                    <View style={styles.reasonItem}>
                        <Text style={styles.bulletIcon}>▸</Text>
                        <Text style={styles.reasonText}>
                            It is one of the <Text style={styles.bold}>most widely used programming languages</Text> in the world.
                        </Text>
                    </View>

                    <View style={styles.reasonItem}>
                        <Text style={styles.bulletIcon}>▸</Text>
                        <Text style={styles.reasonText}>
                            C++ powers <Text style={styles.highlight}>operating systems, GUIs, browsers, and embedded systems</Text>.
                        </Text>
                    </View>

                    <View style={styles.reasonItem}>
                        <Text style={styles.bulletIcon}>▸</Text>
                        <Text style={styles.reasonText}>
                            It supports <Text style={styles.bold}>Object-Oriented Programming</Text>, which makes programs more organized and reusable.
                        </Text>
                    </View>

                    <View style={styles.reasonItem}>
                        <Text style={styles.bulletIcon}>▸</Text>
                        <Text style={styles.reasonText}>
                            C++ is <Text style={styles.highlight}>portable</Text>, meaning you can build apps that run on different platforms.
                        </Text>
                    </View>

                    <View style={styles.reasonItem}>
                        <Text style={styles.bulletIcon}>▸</Text>
                        <Text style={styles.reasonText}>
                            It is fun to learn and teaches <Text style={styles.bold}>strong core programming skills</Text>.
                        </Text>
                    </View>

                    <View style={styles.reasonItem}>
                        <Text style={styles.bulletIcon}>▸</Text>
                        <Text style={styles.reasonText}>
                            Since C++ is similar to <Text style={styles.bold}>C, C#, and Java</Text>, it's easy to switch between these languages.
                        </Text>
                    </View>
                </View>

                {/* Difference Between C and C++ */}
                <View style={styles.comparisonCard}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>⚖️</Text>
                        <Text style={styles.cardTitle}>Difference Between C and C++</Text>
                    </View>

                    <Text style={styles.comparisonIntro}>
                        C++ was built as an extension of C, so both languages share similar syntax.
                        However, the key difference is:
                    </Text>

                    <View style={styles.languageBox}>
                        <Text style={styles.languageName}>C Language</Text>
                        <Text style={styles.languageType}>Procedural</Text>
                        <Text style={styles.languageDesc}>No classes or objects</Text>
                    </View>

                    <View style={styles.vsBox}>
                        <Text style={styles.vsText}>VS</Text>
                    </View>

                    <View style={styles.languageBox}>
                        <Text style={styles.languageName}>C++ Language</Text>
                        <Text style={styles.languageType}>Object-Oriented</Text>
                        <Text style={styles.languageDesc}>Supports classes, objects, and OOP</Text>
                    </View>

                    <View style={styles.conclusionBox}>
                        <Text style={styles.conclusionText}>
                            This makes C++ <Text style={styles.bold}>more powerful and flexible</Text>
                        </Text>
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
        paddingTop: height * 0.06,
        paddingBottom: '5%',
        backgroundColor: '#F0F4FF',
    },
    headerSection: {
        width: '100%',
        alignItems: 'center',
        marginBottom: height * 0.03,
        paddingHorizontal: '2%',
    },
    mainTitle: {
        fontSize: width * 0.07,
        color: '#1E293B',
        textAlign: 'center',
        fontWeight: '700',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: width * 0.042,
        color: '#6366F1',
        textAlign: 'center',
        fontWeight: '600',
    },
    card: {
        width: '100%',
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 24,
        marginBottom: 20,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 10,
        elevation: 5,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        borderBottomWidth: 2,
        borderBottomColor: '#E0E7FF',
        paddingBottom: 12,
        flexWrap: 'wrap',
    },
    cardIcon: {
        fontSize: 32,
        marginRight: 12,
    },
    cardTitle: {
        fontSize: width * 0.055,
        color: '#1E293B',
        fontWeight: '700',
    },
    paragraph: {
        fontSize: width * 0.04,
        color: '#475569',
        lineHeight: 26,
        marginBottom: 14,
    },
    bold: {
        fontWeight: '700',
        color: '#1E293B',
    },
    highlight: {
        fontWeight: '700',
        color: '#6366F1',
    },
    infoBox: {
        flexDirection: 'row',
        backgroundColor: '#EEF2FF',
        borderRadius: 12,
        padding: 16,
        marginTop: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#6366F1',
    },
    infoIcon: {
        fontSize: 28,
        marginRight: 12,
    },
    infoContent: {
        flex: 1,
    },
    infoTitle: {
        fontSize: width * 0.042,
        color: '#4338CA',
        fontWeight: '700',
        marginBottom: 6,
    },
    infoText: {
        fontSize: width * 0.038,
        color: '#4338CA',
        lineHeight: 22,
    },
    reasonItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 16,
        paddingLeft: 8,
    },
    bulletIcon: {
        fontSize: 20,
        color: '#6366F1',
        marginRight: 12,
        marginTop: 2,
    },
    reasonText: {
        flex: 1,
        fontSize: width * 0.04,
        color: '#475569',
        lineHeight: 24,
    },
    comparisonCard: {
        width: '100%',
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 24,
        marginBottom: 20,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 10,
        elevation: 5,
    },
    comparisonIntro: {
        fontSize: width * 0.04,
        color: '#475569',
        lineHeight: 24,
        marginBottom: 20,
        textAlign: 'center',
    },
    languageBox: {
        width: '100%',
        backgroundColor: '#EEF2FF',
        borderRadius: 16,
        padding: 20,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#C7D2FE',
        marginBottom: 16,
    },
    languageName: {
        fontSize: width * 0.048,
        color: '#1E293B',
        fontWeight: '700',
        marginBottom: 8,
    },
    languageType: {
        fontSize: width * 0.042,
        color: '#6366F1',
        fontWeight: '600',
        marginBottom: 8,
    },
    languageDesc: {
        fontSize: width * 0.038,
        color: '#475569',
        textAlign: 'center',
    },
    vsBox: {
        alignItems: 'center',
        marginVertical: 8,
    },
    vsText: {
        fontSize: width * 0.05,
        color: '#DC2626',
        fontWeight: '700',
    },
    conclusionBox: {
        backgroundColor: '#DCFCE7',
        borderRadius: 12,
        padding: 16,
        borderWidth: 2,
        borderColor: '#86EFAC',
    },
    conclusionText: {
        fontSize: width * 0.04,
        color: '#166534',
        textAlign: 'center',
        lineHeight: 24,
    },
});