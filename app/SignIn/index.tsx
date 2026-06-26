import { useUser } from "@/contexts/UserContext";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setUserData } = useUser();

  const HandleSignIn = () => {
    if (!email || !password) {
      alert("Please fill the required Field");
    }
    else if (!email.includes('@')) {
      alert("Fill the email Correctly")
    }
    else if (password.length < 8) {
      alert("Password must be 8 characters")
    }
    else {
      // Save user data to context
      setUserData(email, password);
      alert("Sign In Successfully");
      router.push('/Home');
    }
  }

  return (
    <View style={{ backgroundColor: '#F8F9FF', flex: 1 }}>
      <Text style={styles.title}>
        Sign In
        <Text style={{ color: '#EC4899' }}>.</Text>
      </Text>

      <Text style={{ color: '#64748B', fontSize: 16, paddingLeft: 20, paddingRight: 20, textAlign: 'center', marginTop: 20 }}>
        Access your Haythix account to resume learning instantly.
      </Text>

      <View style={styles.container}>
        <Text style={{ fontSize: 18, color: '#1E293B', fontWeight: 'bold' }}>Email Here</Text>
        <TextInput style={styles.input01}
          placeholder="Enter your email"
          placeholderTextColor="#94A3B8"
          value={email}
          onChangeText={setEmail}
        >
        </TextInput>
        <Text style={{ fontSize: 18, color: '#1E293B', fontWeight: 'bold' }}>Password</Text>
        <TextInput style={styles.input01}
          placeholder="Enter your password"
          placeholderTextColor="#94A3B8"
          value={password}
          onChangeText={setPassword}
        >
        </TextInput>
      </View>
      <Text style={{
        color: '#6366F1',
        textAlign: 'right',
        paddingRight: 20,
        marginTop: 20,
        fontWeight: '600'
      }}
        onPress={() => router.push('/ForgetPassword')}
      >Forget Password?</Text>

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
          Sign In
        </Text>
      </TouchableOpacity>
      <View style={styles.container01}>
        <Text style={{
          color: '#64748B',
        }}>
          Did'n have account?
        </Text>

        <Text style={{
          color: '#6366F1',
          fontWeight: '700',
        }}
          onPress={() => router.push('/SignUp')}
        >
          Sign Up
        </Text>
      </View>
    </View>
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
    gap: 15,

  },
  title: {
    color: '#1E293B',
    fontSize: 28,
    fontWeight: 'bold',
    paddingLeft: 20,
    paddingRight: 20,
    textAlign: 'center',
    marginTop: 60,
  }
});