import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  signInWithPhoneNumber,
} from '@react-native-firebase/auth';

const App = () => {
  const auth = getAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp,setOtp] = useState('');
  const [confirm,setConfirm] = useState<any>(null);
  const [screen, setScreen] = useState('start');
  

  const signup = async () => {
    try {
      const user = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      await updateProfile(user.user, {displayName: name});

      setUserName(name);
      setLoggedIn(true);
      Alert.alert('Success', 'Account created!');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const login = async () => {
    try {
      const user = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );

      setUserName(user.user.displayName || 'Customer');
      setLoggedIn(true);
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const logout = async () => {
    await signOut(auth);
    setLoggedIn(false);
    setPassword('');
  };

  const sendOTP = async () => {
  try {
    const confirmation = await signInWithPhoneNumber(
      auth,
      phone,
    );

    setConfirm(confirmation);
    Alert.alert('Success', 'OTP sent successfully!');
  } catch (error: any) {
    Alert.alert('Error', error.message);
  }
};

const verifyOTP = async () => {
  try {
    const result = await confirm.confirm(otp);

    setUserName(result.user.phoneNumber || 'Customer');
    setLoggedIn(true);
    setConfirm(null);
    Alert.alert('Success', 'Phone login successful!');
  } catch {
    Alert.alert('Error', 'Invalid OTP');
  }
};

  if (loggedIn) {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.heading}>ShopEase 🛍️</Text>
        <Text style={styles.welcome}>Welcome, {userName}!</Text>
        <Text style={styles.subtitle}>Your Online Shopping Store</Text>

        <Text style={styles.title}>Categories</Text>
        <Text style={styles.item}>👕 Fashion</Text>
        <Text style={styles.item}>📱 Electronics</Text>
        <Text style={styles.item}>⌚ Accessories</Text>

        <Text style={styles.title}>Featured Products</Text>
        <Text style={styles.item}>🎧 Headphones - ₹999</Text>
        <Text style={styles.item}>👟 Sneakers - ₹1,499</Text>
        <Text style={styles.item}>🎒 Backpack - ₹799</Text>

        <Button title="Logout" onPress={logout} />
      </ScrollView>
    );
  }

  return (
  <ScrollView style={styles.container}>
    <Text style={styles.heading}>ShopEase 🛍️</Text>

    {screen === 'start' && (
      <>
        <Text style={styles.title}>Create Account</Text>

        <TextInput
          style={styles.input}
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Button title="Sign Up" onPress={signup} />

        <Text style={styles.title1}>Already have an account?</Text>

        <Button
          title="Sign In with Email"
          onPress={() => setScreen('email')}
        />

        <View style={styles.space} />

        <Button
          title="Sign In with Phone"
          onPress={() => setScreen('phone')}
        />
      </>
    )}

    {screen === 'email' && (
      <>
        <Text style={styles.title}>Email Sign In</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Button title="Sign In" onPress={login} />
        <View style={styles.space} />
        <Button
          title="Back"
          onPress={() => setScreen('start')}
        />
      </>
    )}

    {screen === 'phone' && (
      <>
        <Text style={styles.title}>Phone Sign In</Text>

        <TextInput
          style={styles.input}
          placeholder="Phone (+91XXXXXXXXXX)"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

        {!confirm ? (
          <Button title="Send OTP" onPress={sendOTP} />
        ) : (
          <>
            <TextInput
              style={styles.input}
              placeholder="Enter OTP"
              value={otp}
              onChangeText={setOtp}
              keyboardType="number-pad"
            />

            <Button title="Verify OTP" onPress={verifyOTP} />
          </>
        )}
  
        <View style={styles.space} />

        <Button
          title="Back"
          onPress={() => {
            setScreen('start');
            setConfirm(null);
            setOtp('');
          }}
        />
      </>
    )}
  </ScrollView>
);
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f0f4ff',
  },
  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1e40af',
    textAlign: 'center',
    marginVertical: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 15,
    color: '#1e3a8a',
  },
  title1: {
    fontSize: 17,
    fontWeight: 'bold',
    marginVertical: 15,
    color: '#52545c',
    textAlign : 'center',
  },
  welcome: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    backgroundColor: 'white',
  },
  item: {
    fontSize: 18,
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
  },
  space: {
    height: 15,
  },
});

export default App;