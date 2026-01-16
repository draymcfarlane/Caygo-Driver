import { Redirect } from 'expo-router';

export default function Index() {
  // Default redirect to login
  // The AuthContext will handle redirection to dashboard if user is logged in
  return <Redirect href="/auth/login" />;
}
