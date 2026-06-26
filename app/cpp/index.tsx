import HaythixAIChatbot from '@/components/HaythixAIChatbot';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const { width, height } = Dimensions.get('window');

export default function CPlus() {
  const [chatbotVisible, setChatbotVisible] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.15,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulseAnimation.start();
    return () => pulseAnimation.stop();
  }, [scaleAnim]);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 20, backgroundColor: '#F0F4FF' }}>
        <View style={styles.container}>

          {/* Header Section */}
          <View style={styles.headerSection}>
            <Text style={styles.welcomeText}>Step Into C++ — Where Logic Meets Performance</Text>
          </View>
          {/* Language History + RoadMap */}

          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              width: '100%',
              marginBottom: 15,
            }}
          >
            <TouchableOpacity
              style={{
                borderWidth: 2,
                borderColor: '#6366F1',
                padding: 10,
                borderRadius: 16,
                backgroundColor: 'white'
              }}
              onPress={() => router.push("/cpp/cppRoadMap")}
            >
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: '700',
                  color: '#6366F1',
                  shadowColor: '#6366F1',
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.15,
                }}
              >
                C++ RoadMap
              </Text>
            </TouchableOpacity>


            <TouchableOpacity
              style={{
                borderWidth: 2,
                borderColor: '#6366F1',
                padding: 10,
                borderRadius: 16,
                backgroundColor: 'white'
              }}
              onPress={() => router.push("/cpp/cppHistory")}
            >
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: '700',
                  color: '#6366F1',
                  shadowColor: '#6366F1',
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.15,
                }}
              >
                C++ History
              </Text>
            </TouchableOpacity>
          </View>


          {/* Content Details */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/Introduction")}
            >
              <Text style={styles.buttonText}>Introduction to C++</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/cppSyntax")}
            >
              <Text style={styles.buttonText}>Program Structure / Syntax</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/Varibale&dt")}
            >
              <Text style={styles.buttonText}>Variables & Data Types</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/Input&Output" as any)}
            >
              <Text style={styles.buttonText}>Input & Output</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/Operator" as any)}
            >
              <Text style={styles.buttonText}>Operators</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/ControlFlow" as any)}
            >
              <Text style={styles.buttonText}>Control Flow (Conditional/Looping)</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/Function" as any)}
            >
              <Text style={styles.buttonText}>Functions</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/Arrays" as any)}
            >
              <Text style={styles.buttonText}>Arrays</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/Strings" as any)}
            >
              <Text style={styles.buttonText}>Strings</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/Structures" as any)}
            >
              <Text style={styles.buttonText}>Structures</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/Enumerations" as any)}
            >
              <Text style={styles.buttonText}>Enumerations & Type Aliasing</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/Pointers" as any)}
            >
              <Text style={styles.buttonText}>Pointers</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/References" as any)}
            >
              <Text style={styles.buttonText}>References</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/DynamicMemory" as any)}
            >
              <Text style={styles.buttonText}>Dynamic Memory (Core C++)</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/StorageClasses" as any)}
            >
              <Text style={styles.buttonText}>Storage Classes</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/Preprocessor" as any)}
            >
              <Text style={styles.buttonText}>Preprocessor Directives</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/FileHandling" as any)}
            >
              <Text style={styles.buttonText}>File Handling</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}
              onPress={() => router.push("/cpp/ExceptionHandling" as any)}
            >
              <Text style={styles.buttonText}>Exception Handling</Text>
              <Text style={{ fontSize: 20, fontWeight: '500', color: '#6366F1' }}>›</Text>
            </TouchableOpacity>

          </View>
        </View>
      </ScrollView>

      {/* Floating AI Chatbot Button - Fixed Position */}
      <Animated.View style={[styles.floatingAiButton, { transform: [{ scale: scaleAnim }] }]}>
        <TouchableOpacity
          style={{ width: '100%', height: '100%' }}
          onPress={() => setChatbotVisible(true)}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={['#6366F1', '#8B5CF6', '#D946EF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.floatingButtonGradient}
          >
            <Text style={styles.aiEmoji}>🤖</Text>
            <Text style={styles.aiText}>Ask AI</Text>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>

      {/* Chatbot Modal */}
      <HaythixAIChatbot
        visible={chatbotVisible}
        onClose={() => setChatbotVisible(false)}
        topic="C++"
      />
    </View>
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
    fontSize: width * 0.055,
    color: '#1E293B',
    textAlign: 'center',
    fontWeight: '700',
  },
  buttonContainer: {
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  button: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 16,
    borderColor: '#6366F1',
    borderStyle: 'solid',
    shadowRadius: 8,
    maxWidth: width * 0.9,
    flexShrink: 1,
    borderBottomWidth: 2,
    marginBottom: 15,
  },
  buttonText: {
    color: 'black',
    fontSize: 16,
    fontWeight: '500',
    flexWrap: 'wrap',
  },
  floatingAiButton: {
    position: 'absolute',
    right: 20,
    bottom: height * 0.10,
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: 'hidden',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 12,
    zIndex: 1000,
  },
  floatingButtonGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiEmoji: {
    fontSize: 28,
    marginBottom: 2,
  },
  aiText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'center',
  },
});