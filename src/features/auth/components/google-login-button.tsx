'use client';

import { useEffect, useRef, useState } from 'react';
import { GoogleLogin as GoogleLoginButton } from '@react-oauth/google';
import { AlertCircle, LoaderCircle } from 'lucide-react';
import { useGoogleLogin } from '../hooks/use-google-login';
import { getApiError } from '@/shared/api/error-handler';

export function GoogleLogin() {
  const googleMutation = useGoogleLogin();
  const buttonContainer = useRef<HTMLDivElement>(null);
  const [buttonWidth, setButtonWidth] = useState(320);
  const [credentialError, setCredentialError] = useState('');

  useEffect(() => {
    const container = buttonContainer.current;
    if (!container) return;

    const resizeButton = () => {
      const availableWidth = Math.floor(container.clientWidth);
      if (availableWidth > 0) setButtonWidth(Math.min(400, Math.max(120, availableWidth)));
    };

    resizeButton();
    const observer = new ResizeObserver(resizeButton);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  if (!process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID) return null;

  return (
    <div className="w-full space-y-3">
      <div ref={buttonContainer} className="flex min-h-10 w-full justify-center overflow-hidden">
        <GoogleLoginButton
          theme="outline"
          size="large"
          text="continue_with"
          shape="pill"
          logo_alignment="center"
          width={buttonWidth}
          onSuccess={response => {
            setCredentialError('');
            if (!response.credential) {
              setCredentialError('Google did not return a sign-in credential. Try again.');
              return;
            }

            googleMutation.mutate(response.credential, {
              onError: error => setCredentialError(getApiError(error))
            });
          }}
          onError={() => setCredentialError('Google sign-in could not be completed. Try again.')}
        />
      </div>

      {googleMutation.isPending && <p role="status" className="flex items-center justify-center gap-2 text-sm text-muted-foreground"><LoaderCircle size={15} className="animate-spin" /> Connecting Google account…</p>}
      {(credentialError || googleMutation.isError) && (
        <p role="alert" className="flex items-start gap-2 text-sm text-destructive">
          <AlertCircle size={16} className="mt-0.5 shrink-0" />
          <span>{credentialError || getApiError(googleMutation.error)}</span>
        </p>
      )}
    </div>
  );
}
