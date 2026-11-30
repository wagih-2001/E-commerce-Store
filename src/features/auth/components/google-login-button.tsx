'use client';

import { GoogleLogin as GoogleLoginButton } from '@react-oauth/google';
import { useGoogleLogin } from '../hooks/use-google-login';

export function GoogleLogin() {
  const googleMutation = useGoogleLogin();

  return (
    <div className="flex justify-center">
      <GoogleLoginButton
        theme="outline"
        size="large"
        text="continue_with"
        shape="rectangular"
        width={350}
        onSuccess={response => {
          if (!response.credential) {
            console.error('Google ID token is missing');
            return;
          }

          googleMutation.mutate(response.credential);
        }}
        onError={() => {
          console.error('Google authentication failed');
        }}
      />
    </div>
  );
}
