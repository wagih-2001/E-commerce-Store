'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Camera, LogOut, Monitor, ShieldCheck, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { authService } from '../services/auth.service';
import { useAuthStore } from '../store/auth.store';
import { getApiError } from '@/shared/api/error-handler';
import { useLogout } from '../hooks/use-logout';

export function ProfilePageContent() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const fileInput = useRef<HTMLInputElement>(null);
  const [failedAvatarImages, setFailedAvatarImages] = useState<string[]>([]);
  const user = useAuthStore(state => state.user);
  const setUser = useAuthStore(state => state.setUser);
  const logout = useLogout();
  const sessions = useQuery({
    queryKey: ['auth', 'sessions'],
    queryFn: authService.getSessions,
    retry: false
  });

  const uploadPhoto = useMutation({
    mutationFn: authService.uploadProfilePic,
    onSuccess: updatedUser => setUser(updatedUser)
  });
  const removeSession = useMutation({
    mutationFn: authService.logoutSession,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['auth', 'sessions'] })
  });
  const logoutAll = useMutation({
    mutationFn: authService.logoutAll,
    onSuccess: () => {
      useAuthStore.getState().clearAuth();
      queryClient.clear();
      router.replace('/login');
    }
  });

  const profileImage = [user?.profilePic?.secure_url, user?.googleProfilePic]
    .filter((image): image is string => typeof image === 'string' && image.trim().length > 0)
    .map(image => image.trim())
    .find(image => !failedAvatarImages.includes(image));
  const isGoogleAccount = user?.provider?.toLowerCase() === 'google' || Boolean(user?.googleProfilePic);
  const avatarInitial = user?.firstName?.trim()?.[0]?.toUpperCase()
    ?? user?.email?.trim()?.[0]?.toUpperCase()
    ?? 'U';

  return (
    <main className="mx-auto min-h-[65vh] w-full max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
      <p className="text-sm text-neutral-500">Account</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-3xl font-semibold tracking-tight">Profile settings</h1><p className="mt-2 text-sm text-neutral-500">Manage your account and signed-in devices.</p></div><button type="button" onClick={() => logout.mutate()} disabled={logout.isPending} className="inline-flex h-10 items-center gap-2 rounded-lg border border-neutral-200 px-4 text-sm hover:bg-neutral-50 disabled:opacity-50"><LogOut size={15} /> Sign out</button></div>

      <section className="mt-8 grid gap-8 rounded-2xl border border-neutral-200 p-5 sm:p-8 md:grid-cols-[220px_1fr]">
        <div className="flex flex-col items-center text-center">
          <div className={`relative grid size-28 place-items-center overflow-hidden rounded-full text-3xl font-semibold ${isGoogleAccount ? 'bg-emerald-600 text-white' : 'bg-neutral-100 text-neutral-500'}`}>
            {profileImage ? (
              <Image
                src={profileImage}
                alt={`${user?.firstName ?? 'User'} profile`}
                fill
                sizes="112px"
                unoptimized
                className="object-cover"
                onError={() => setFailedAvatarImages(images => images.includes(profileImage) ? images : [...images, profileImage])}
              />
            ) : avatarInitial}
          </div>
          <button type="button" onClick={() => fileInput.current?.click()} disabled={uploadPhoto.isPending} className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg border border-neutral-200 px-4 text-sm hover:bg-neutral-50 disabled:opacity-50"><Camera size={15} /> {uploadPhoto.isPending ? 'Uploading…' : 'Change photo'}</button>
          <input ref={fileInput} type="file" accept="image/*" className="sr-only" onChange={event => { const file = event.target.files?.[0]; if (file) uploadPhoto.mutate(file); event.currentTarget.value = ''; }} />
          {uploadPhoto.isError && <p role="alert" className="mt-3 text-xs text-red-600">{getApiError(uploadPhoto.error)}</p>}
          {uploadPhoto.isSuccess && <p role="status" className="mt-3 text-xs text-green-700">Profile photo updated.</p>}
        </div>
        <dl className="grid content-start gap-5 sm:grid-cols-2">
          <div className="border-b border-neutral-100 pb-4"><dt className="text-xs text-neutral-500">First name</dt><dd className="mt-2 text-sm font-medium">{user?.firstName ?? '—'}</dd></div>
          <div className="border-b border-neutral-100 pb-4"><dt className="text-xs text-neutral-500">Last name</dt><dd className="mt-2 text-sm font-medium">{user?.lastName ?? '—'}</dd></div>
          <div className="border-b border-neutral-100 pb-4"><dt className="text-xs text-neutral-500">Email</dt><dd className="mt-2 break-all text-sm font-medium">{user?.email ?? '—'}</dd></div>
          <div className="border-b border-neutral-100 pb-4"><dt className="text-xs text-neutral-500">Account type</dt><dd className="mt-2 text-sm font-medium capitalize">{user?.role?.toLowerCase() ?? 'Customer'}</dd></div>
        </dl>
      </section>

      <section id="active-sessions" className="mt-8 scroll-mt-8 rounded-2xl border border-neutral-200 p-5 sm:p-8">
        <div className="flex items-start gap-3"><ShieldCheck size={19} className="mt-0.5" /><div><h2 className="font-semibold">Active sessions</h2><p className="mt-1 text-sm text-neutral-500">Sign out devices you no longer use.</p></div></div>
        {sessions.isPending ? <p className="mt-6 text-sm text-neutral-500">Loading sessions…</p> : sessions.isError ? <p className="mt-6 text-sm text-neutral-500">Session details are unavailable.</p> : sessions.data?.length ? (
          <ul className="mt-5 divide-y divide-neutral-100">{sessions.data.map(session => <li key={session.sessionId} className="flex flex-wrap items-center justify-between gap-4 py-4"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-lg bg-neutral-100"><Monitor size={18} /></span><div><p className="text-sm font-medium">{session.userAgent || 'Signed-in device'}</p><p className="mt-1 text-xs text-neutral-500">Last active {new Date(session.lastUsedAt).toLocaleString()}</p></div></div><button type="button" aria-label="Sign out this device" onClick={() => removeSession.mutate(session.sessionId)} disabled={removeSession.isPending} className="grid size-9 place-items-center rounded-lg text-neutral-500 hover:bg-red-50 hover:text-red-600"><Trash2 size={16} /></button></li>)}</ul>
        ) : <p className="mt-5 text-sm text-neutral-500">No other active sessions.</p>}
        {removeSession.isError && <p role="alert" className="mt-3 text-sm text-red-600">{getApiError(removeSession.error)}</p>}
        <button type="button" onClick={() => logoutAll.mutate()} disabled={logoutAll.isPending || sessions.isPending} className="mt-5 text-sm font-medium text-red-600 hover:underline disabled:opacity-50">{logoutAll.isPending ? 'Signing out…' : 'Sign out of all devices'}</button>
        {logoutAll.isError && <p role="alert" className="mt-3 text-sm text-red-600">{getApiError(logoutAll.error)}</p>}
      </section>
    </main>
  );
}
