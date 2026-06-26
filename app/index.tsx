import { router } from "expo-router";
import { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.container}>
        <Image
          source={require('../assets/images/homeimage.png')}
          style={styles.localImage}
        />

        <Text style={styles.title}>Start learning smarter—join Haythix and begin your first lesson now.</Text>
        <Text style={styles.paragraph}>
          Haythix is an AI-powered learning platform that gives students clear explanations, practice questions, and smart guidance for every topic.
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            onPress={() => router.push('/SignIn')}
          >
            <Text
              style={styles.button01}>Sign In</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text
              style={styles.button02}
              onPress={() => router.push('/SignUp')}
            >Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={[styles.navItem, activeTab === 'home' && styles.navItemActive]}
          onPress={() => setActiveTab('home')}
        >
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={[styles.navText, activeTab === 'home' && styles.navTextActive]}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navItem, activeTab === 'technology' && styles.navItemActive]}
          onPress={() => {
            setActiveTab('technology');
            router.push('/Technology');
          }}
        >
          <Text style={styles.navIcon}>💻</Text>
          <Text style={[styles.navText, activeTab === 'technology' && styles.navTextActive]}>Technology</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navItem, activeTab === 'medical' && styles.navItemActive]}
          onPress={() => setActiveTab('medical')}
        >
          <Text style={styles.navIcon}>🏥</Text>
          <Text style={[styles.navText, activeTab === 'medical' && styles.navTextActive]}>Medical</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navItem, activeTab === 'engineering' && styles.navItemActive]}
          onPress={() => setActiveTab('engineering')}
        >
          <Text style={styles.navIcon}>⚙️</Text>
          <Text style={[styles.navText, activeTab === 'engineering' && styles.navTextActive]}>Engineering</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navItem, activeTab === 'qa' && styles.navItemActive]}
          onPress={() => setActiveTab('qa')}
        >
          <Text style={styles.navIcon}>💬</Text>
          <Text style={[styles.navText, activeTab === 'qa' && styles.navTextActive]}>Q/A</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navItem, activeTab === 'profile' && styles.navItemActive]}
          onPress={() => {
            setActiveTab('profile');
            router.push('/Profile');
          }}
        >
          <Text style={styles.navIcon}>👤</Text>
          <Text style={[styles.navText, activeTab === 'profile' && styles.navTextActive]}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  button01: {
    color: 'white',
    fontSize: 18,
    paddingLeft: 25,
    paddingRight: 25,
    paddingTop: 15,
    paddingBottom: 15,
    textAlign: 'center',
    backgroundColor: '#6366F1',
    borderRadius: 15,
    fontWeight: '600',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  button02: {
    color: '#6366F1',
    fontSize: 18,
    paddingLeft: 25,
    paddingRight: 25,
    paddingTop: 15,
    paddingBottom: 15,
    textAlign: 'center',
    backgroundColor: 'white',
    borderRadius: 15,
    borderColor: '#6366F1',
    borderWidth: 2,
    fontWeight: '600',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonContainer: {
    marginTop: 30,
    display: 'flex',
    flexDirection: 'row',
    gap: 20,
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -50,
    backgroundColor: '#F8F9FF',
  },

  localImage: {
    width: 320,
    height: 220,
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 10,
  },

  title: {
    color: '#1E293B',
    fontSize: 24,
    fontWeight: 'bold',
    paddingLeft: 20,
    paddingRight: 20,
    textAlign: 'center',
  },
  paragraph: {
    marginTop: 10,
    paddingLeft: 20,
    paddingRight: 20,
    textAlign: 'center',
    color: '#64748B',
    fontSize: 15,
    lineHeight: 22,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingVertical: 8,
    paddingHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
    borderRadius: 12,
  },
  navItemActive: {
    backgroundColor: '#EEF2FF',
  },
  navIcon: {
    fontSize: 22,
    marginBottom: 2,
  },
  navText: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '500',
  },
  navTextActive: {
    color: '#6366F1',
    fontWeight: '700',
  },
});
