import React, { useContext } from 'react';
import { Button, Title, Text, Surface, Card } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';

export default function DashboardScreen() {
  const { auth, logout } = useContext(AuthContext);

  return (
    <Surface style={{ flex: 1, justifyContent: 'center', padding: 16 }}>
      <Card style={{ marginBottom: 16 }}>
        <Card.Content>
          <Title style={{ marginBottom: 8 }}>
            Welcome, {auth?.user?.name}
          </Title>
          <Text>
            Company ID: {auth?.user?.companyId}
          </Text>
          <Text>
            Role: {auth?.user?.role}
          </Text>
        </Card.Content>
      </Card>
      <Button mode="contained" onPress={logout}>
        Logout
      </Button>
    </Surface>
  );
}
