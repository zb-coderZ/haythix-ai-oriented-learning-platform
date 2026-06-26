import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
export default function ForgetPassword() {
  const [confirmPassword, setConfirmPassword] = useState('');
  const [password, setPassword] = useState('');
  const HandleSignIn = () => {
    if (!confirmPassword || !password) {
      alert("Please fill the required Field");
    }
    else if (password.length < 8 || confirmPassword.length < 8) {
      alert("Password must be 8 characters")
    }
    else {
      alert("Password Reset Successfully");
      router.push('/Home');
    }
  }

  return (
    <View style={{ backgroundColor: '#F8F9FF', flex: 1 }}>
      <Text style={styles.title}>
        Forget Password
        <Text style={{ color: '#EC4899' }}>.</Text>
      </Text>

      <Text style={{ color: '#64748B', fontSize: 16, paddingLeft: 20, paddingRight: 20, textAlign: 'center', marginTop: 20 }}>
        Enter your email to reset your password and regain access to your Haythix account.
      </Text>

      <View style={styles.container}>
        <Text style={{ fontSize: 18, color: '#1E293B', fontWeight: 'bold' }}>Password</Text>
        <TextInput style={styles.input01}
          placeholder="Enter Password"
          placeholderTextColor="#94A3B8"
          value={password}
          onChangeText={setPassword}
        >
        </TextInput>
        <Text style={{ fontSize: 18, color: '#1E293B', fontWeight: 'bold' }}>Confirm Password</Text>
        <TextInput style={styles.input01}
          placeholder="Confirm Password"
          placeholderTextColor="#94A3B8"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        >
        </TextInput>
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
          Submit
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
    color: 'black',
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