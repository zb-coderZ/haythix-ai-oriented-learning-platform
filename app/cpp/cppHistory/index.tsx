import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
const { width, height } = Dimensions.get('window');

export default function CppHistory() {
    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 20, backgroundColor: '#F0F4FF' }}>
            <View style={styles.container}>

                {/* Header Section */}
                <View style={styles.headerSection}>
                    <Text style={styles.mainTitle}>⭐ C++ History</Text>
                    <Text style={styles.subtitle}>A Short Story of Evolution</Text>
                </View>

                {/* Origin Story */}
                <View style={styles.storyCard}>
                    <Text style={styles.storyIcon}>🌱</Text>
                    <Text style={styles.storyTitle}>The Beginning (Early 1980s)</Text>
                    <Text style={styles.storyText}>
                        C++ began its journey in the early 1980s when <Text style={styles.highlight}>Bjarne Stroustrup</Text>, a young computer scientist, wanted a language that was as fast as C but more powerful for building big, complex systems.
                    </Text>
                    <Text style={styles.storyText}>
                        So he started extending C with new features—calling it <Text style={styles.highlight}>"C with Classes."</Text>
                    </Text>
                </View>

                {/* Evolution */}
                <View style={styles.storyCard}>
                    <Text style={styles.storyIcon}>🚀</Text>
                    <Text style={styles.storyTitle}>The Name & Growth</Text>
                    <Text style={styles.storyText}>
                        Developers loved its power, and soon the language evolved into something bigger.
                    </Text>
                    <Text style={styles.storyText}>
                        In <Text style={styles.highlight}>1983</Text>, it finally got its official name: <Text style={styles.cppName}>C++</Text> — inspired by the C "increment operator," meaning "an improved version of C."
                    </Text>
                </View>

                {/* Timeline */}
                <View style={styles.timelineCard}>
                    <Text style={styles.timelineTitle}>📅 Key Milestones</Text>

                    <View style={styles.timelineItem}>
                        <View style={styles.timelineDot} />
                        <View style={styles.timelineContent}>
                            <Text style={styles.timelineYear}>1998</Text>
                            <Text style={styles.timelineDesc}>Standardized as ISO C++</Text>
                        </View>
                    </View>

                    <View style={styles.timelineItem}>
                        <View style={styles.timelineDot} />
                        <View style={styles.timelineContent}>
                            <Text style={styles.timelineYear}>2011–2020</Text>
                            <Text style={styles.timelineDesc}>Modern features like smart pointers, auto, lambdas, multithreading</Text>
                        </View>
                    </View>

                    <View style={styles.timelineItem}>
                        <View style={styles.timelineDot} />
                        <View style={styles.timelineContent}>
                            <Text style={styles.timelineYear}>Today</Text>
                            <Text style={styles.timelineDesc}>Used everywhere from gaming engines to operating systems to AI performance tools</Text>
                        </View>
                    </View>
                </View>

                {/* Why Still Needed */}
                <View style={styles.importanceCard}>
                    <Text style={styles.importanceTitle}>💎 Why do we still need C++?</Text>
                    <Text style={styles.importanceSubtext}>
                        Because it gives something rare: <Text style={styles.highlight}>speed, full control, and stability.</Text>
                    </Text>
                    <Text style={styles.importanceDesc}>
                        Even with new languages rising, C++ remains the backbone behind:
                    </Text>

                    <View style={styles.useCaseGrid}>
                        <View style={styles.useCaseItem}>
                            <Text style={styles.useCaseEmoji}>⚡</Text>
                            <Text style={styles.useCaseText}>High-performance apps</Text>
                        </View>
                        <View style={styles.useCaseItem}>
                            <Text style={styles.useCaseEmoji}>⏱️</Text>
                            <Text style={styles.useCaseText}>Real-time systems</Text>
                        </View>
                        <View style={styles.useCaseItem}>
                            <Text style={styles.useCaseEmoji}>🎮</Text>
                            <Text style={styles.useCaseText}>Game engines (Unreal)</Text>
                        </View>
                        <View style={styles.useCaseItem}>
                            <Text style={styles.useCaseEmoji}>🗄️</Text>
                            <Text style={styles.useCaseText}>Databases</Text>
                        </View>
                        <View style={styles.useCaseItem}>
                            <Text style={styles.useCaseEmoji}>🔧</Text>
                            <Text style={styles.useCaseText}>Compilers</Text>
                        </View>
                        <View style={styles.useCaseItem}>
                            <Text style={styles.useCaseEmoji}>🤖</Text>
                            <Text style={styles.useCaseText}>Embedded & robotics software</Text>
                        </View>
                    </View>
                </View>

                {/* Future */}
                <View style={styles.futureCard}>
                    <Text style={styles.futureIcon}>🔮</Text>
                    <Text style={styles.futureTitle}>And the future?</Text>
                    <Text style={styles.futureText}>
                        <Text style={styles.futureBold}>C++ isn't going anywhere.</Text>
                    </Text>
                    <Text style={styles.futureText}>
                        It continues evolving with modern updates, becoming <Text style={styles.highlight}>safer, cleaner, and faster</Text>, while still staying one of the strongest pillars of system-level programming.
                    </Text>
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
        fontSize: width * 0.045,
        color: '#6366F1',
        textAlign: 'center',
        fontWeight: '600',
        fontStyle: 'italic',
    },
    storyCard: {
        width: '100%',
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 24,
        marginBottom: 20,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 6,
        borderLeftWidth: 5,
        borderLeftColor: '#6366F1',
    },
    storyIcon: {
        fontSize: 40,
        marginBottom: 12,
    },
    storyTitle: {
        fontSize: width * 0.052,
        color: '#1E293B',
        fontWeight: '700',
        marginBottom: 16,
    },
    storyText: {
        fontSize: width * 0.04,
        color: '#475569',
        lineHeight: 26,
        marginBottom: 12,
    },
    highlight: {
        color: '#6366F1',
        fontWeight: '700',
    },
    cppName: {
        color: '#6366F1',
        fontWeight: '700',
        fontSize: width * 0.045,
    },
    timelineCard: {
        width: '100%',
        backgroundColor: '#FFF7ED',
        borderRadius: 20,
        padding: 24,
        marginBottom: 20,
        shadowColor: '#F59E0B',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 6,
        borderWidth: 2,
        borderColor: '#FBBF24',
    },
    timelineTitle: {
        fontSize: width * 0.055,
        color: '#92400E',
        fontWeight: '700',
        marginBottom: 20,
        textAlign: 'center',
    },
    timelineItem: {
        flexDirection: 'row',
        marginBottom: 20,
        alignItems: 'flex-start',
    },
    timelineDot: {
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: '#F59E0B',
        marginRight: 16,
        marginTop: 4,
    },
    timelineContent: {
        flex: 1,
    },
    timelineYear: {
        fontSize: width * 0.045,
        color: '#92400E',
        fontWeight: '700',
        marginBottom: 4,
    },
    timelineDesc: {
        fontSize: width * 0.038,
        color: '#78350F',
        lineHeight: 22,
    },
    importanceCard: {
        width: '100%',
        backgroundColor: '#F0FDF4',
        borderRadius: 20,
        padding: 24,
        marginBottom: 20,
        shadowColor: '#10B981',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 6,
        borderWidth: 2,
        borderColor: '#34D399',
    },
    importanceTitle: {
        fontSize: width * 0.055,
        color: '#065F46',
        fontWeight: '700',
        marginBottom: 12,
        textAlign: 'center',
    },
    importanceSubtext: {
        fontSize: width * 0.042,
        color: '#047857',
        textAlign: 'center',
        marginBottom: 10,
        lineHeight: 24,
    },
    importanceDesc: {
        fontSize: width * 0.04,
        color: '#065F46',
        marginBottom: 20,
        fontWeight: '600',
    },
    useCaseGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    useCaseItem: {
        width: '48%',
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#86EFAC',
    },
    useCaseEmoji: {
        fontSize: 30,
        marginBottom: 8,
    },
    useCaseText: {
        fontSize: width * 0.036,
        color: '#065F46',
        textAlign: 'center',
        fontWeight: '600',
    },
    futureCard: {
        width: '100%',
        backgroundColor: '#EEF2FF',
        borderRadius: 20,
        padding: 24,
        marginBottom: 20,
        shadowColor: '#818CF8',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 6,
        borderWidth: 3,
        borderColor: '#818CF8',
        alignItems: 'center',
    },
    futureIcon: {
        fontSize: 50,
        marginBottom: 12,
    },
    futureTitle: {
        fontSize: width * 0.055,
        color: '#3730A3',
        fontWeight: '700',
        marginBottom: 16,
    },
    futureBold: {
        fontSize: width * 0.045,
        color: '#4338CA',
        fontWeight: '700',
    },
    futureText: {
        fontSize: width * 0.04,
        color: '#4338CA',
        lineHeight: 26,
        marginBottom: 12,
        textAlign: 'center',
    },
});
