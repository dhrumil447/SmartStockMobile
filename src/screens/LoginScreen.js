import React, { useState, useContext } from 'react';
import { Alert } from 'react-native';
import { TextInput, Button, Title, Text, Surface } from 'react-native-paper';
import api from '../api/apiClient';
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen({ route }) {
  const { companyCode } = route.params;
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      return Alert.alert('Error', 'Please enter email and password');
    }

    try {
      setLoading(true);
      const res = await api.post('/auth/login', {
        companyCode,
        email,
        password,
      });

      // res.data = { token, user }
      login(res.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
      Alert.alert(
        'Login failed',
        err.response?.data?.message || 'Something went wrong',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Surface style={{ flex: 1, justifyContent: 'center', padding: 16 }}>
      <Title style={{ marginBottom: 4 }}>Company: {companyCode}</Title>
      <Text style={{ marginBottom: 16 }}>Login to your account</Text>

      <TextInput
        mode="outlined"
        label="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={{ marginBottom: 12 }}
      />

      <TextInput
        mode="outlined"
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ marginBottom: 16 }}
      />

      <Button
        mode="contained"
        loading={loading}
        disabled={loading}
        onPress={handleLogin}
      >
        {loading ? 'Logging in...' : 'Login'}
      </Button>
    </Surface>
  );
}
