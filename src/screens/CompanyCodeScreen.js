import React, { useState } from 'react';
import { View } from 'react-native';
import { TextInput, Button, Title, Surface } from 'react-native-paper';

export default function CompanyCodeScreen({ navigation }) {
  const [companyCode, setCompanyCode] = useState('');

  const handleNext = () => {
    const trimmed = companyCode.trim();
    if (!trimmed) {
      return;
    }
    navigation.navigate('Login', { companyCode: trimmed });
  };

  return (
    <Surface style={{ flex: 1, justifyContent: 'center', padding: 16 }}>
      <Title style={{ marginBottom: 16 }}>
        Enter Company Code
      </Title>
      <TextInput
        mode="outlined"
        value={companyCode}
        onChangeText={setCompanyCode}
        placeholder="e.g. DEMO123"
        autoCapitalize="characters"
        style={{ marginBottom: 16 }}
      />
      <Button mode="contained" onPress={handleNext}>
        Continue
      </Button>
    </Surface>
  );
}
