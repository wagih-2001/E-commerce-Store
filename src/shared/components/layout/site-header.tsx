'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import { LogOut, Menu, Moon, Search, Sun, UserRound, X } from 'lucide-react';
import { CartLink } from '@/features/cart/components/cart-link';
import { useCategories } from '@/features/categories/hooks/use-categories';
import { useAuthStore } from '@/features/auth/store/auth.store';
import { useLogout } from '@/features/auth/hooks/use-logout';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [failedAvatarImages, setFailedAvatarImages] = useState<string[]>([]);
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const { data: categories = [] } = useCategories();
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const user = useAuthStore(state => state.user);
  const logout = useLogout();
  const profileImage = [user?.profilePic?.secure_url, user?.googleProfilePic]
    .filter((image): image is string => typeof image === 'string' && image.trim().length > 0)
    .map(image => image.trim())
    .find(image => !failedAvatarImages.includes(image));
  const avatarInitial = user?.firstName?.trim()?.[0]?.toUpperCase()
    ?? user?.email?.trim()?.[0]?.toUpperCase()
    ?? 'U';
  const isGoogleAccount = user?.provider?.toLowerCase() === 'google' || Boolean(user?.googleProfilePic);

  useEffect(() => {
    if (!accountMenuOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!accountMenuRef.current?.contains(event.target as Node)) setAccountMenuOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setAccountMenuOpen(false);
    };

    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [accountMenuOpen]);

  return (
    <header className="relative z-30 bg-background text-foreground">
      <div className="mx-auto flex min-h-[76px] max-w-[1240px] items-center gap-5 px-4 sm:px-6">
        <Link href="/" aria-label="Store home" className="shrink-0 text-[22px] font-bold tracking-tight">
          <span className="mr-1 inline-block -skew-x-12 text-2xl">◢</span>Store
        </Link>

        <form action="/products" className="hidden h-11 min-w-40 max-w-[400px] flex-1 items-center gap-3 rounded-lg bg-neutral-100 px-4 md:flex">
          <Search size={18} className="shrink-0 text-neutral-500" />
          <input name="search" placeholder="Search" aria-label="Search products" className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-400" />
        </form>

        <nav className="ml-auto hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          <Link href="/" className="text-sm font-medium hover:text-neutral-500">Home</Link>
          <Link href="/products" className="text-sm text-neutral-500 hover:text-neutral-950">Products</Link>
          <Link href="/orders" className="text-sm text-neutral-500 hover:text-neutral-950">Orders</Link>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-3">
          <CartLink />
          <div ref={accountMenuRef} className="relative">
            <button
              type="button"
              aria-label="Open account settings"
              aria-haspopup="menu"
              aria-expanded={accountMenuOpen}
              aria-controls="account-settings-menu"
              onClick={() => setAccountMenuOpen(open => !open)}
              className="relative grid size-10 cursor-pointer place-items-center overflow-hidden rounded-xl border border-neutral-200 bg-background transition hover:bg-neutral-100"
            >
              {isAuthenticated && profileImage ? (
                <Image
                  src={profileImage}
                  alt={`${user?.firstName ?? 'User'} profile`}
                  fill
                  sizes="40px"
                  unoptimized
                  className="object-cover"
                  onError={() => setFailedAvatarImages(images => images.includes(profileImage) ? images : [...images, profileImage])}
                />
              ) : isAuthenticated ? (
                <span className={`grid size-full place-items-center text-sm font-semibold text-white ${isGoogleAccount ? 'bg-emerald-600' : 'bg-neutral-700'}`}>
                  {avatarInitial}
                </span>
              ) : (
                <UserRound size={18} />
              )}
            </button>

            {accountMenuOpen && (
              <div id="account-settings-menu" role="menu" className="absolute right-0 top-full z-50 mt-2 w-72 rounded-2xl border border-neutral-200 bg-background p-2 text-foreground shadow-xl">
                <div className="px-3 py-2">
                  <p className="text-sm font-semibold">Settings</p>
                  {user?.email && <p className="mt-1 truncate text-xs text-neutral-500">{user.email}</p>}
                </div>

                <div className="rounded-xl bg-neutral-100 p-2">
                  <p className="px-1 pb-2 text-xs font-medium text-neutral-500">Appearance</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button type="button" role="menuitemradio" aria-checked={resolvedTheme === 'light'} onClick={() => setTheme('light')} className={`inline-flex h-9 cursor-pointer items-center justify-center gap-2 rounded-lg text-sm transition ${resolvedTheme === 'light' ? 'bg-background font-medium shadow-sm' : 'text-neutral-600 hover:bg-neutral-200 dark:hover:bg-neutral-800'}`}><Sun size={15} /> Light</button>
                    <button type="button" role="menuitemradio" aria-checked={resolvedTheme === 'dark'} onClick={() => setTheme('dark')} className={`inline-flex h-9 cursor-pointer items-center justify-center gap-2 rounded-lg text-sm transition ${resolvedTheme === 'dark' ? 'bg-background font-medium shadow-sm' : 'text-neutral-600 hover:bg-neutral-200 dark:hover:bg-neutral-800'}`}><Moon size={15} /> Dark</button>
                  </div>
                </div>

                <div className="my-2 border-t border-neutral-200" />
                {isAuthenticated ? (
                  <>
                    <Link role="menuitem" onClick={() => setAccountMenuOpen(false)} href="/profile" className="block cursor-pointer rounded-lg px-3 py-2.5 text-sm transition hover:bg-neutral-100">Profile settings</Link>
                    <Link role="menuitem" onClick={() => setAccountMenuOpen(false)} href="/profile#active-sessions" className="block cursor-pointer rounded-lg px-3 py-2.5 text-sm transition hover:bg-neutral-100">Active sessions</Link>
                    <button role="menuitem" type="button" disabled={logout.isPending} onClick={() => { setAccountMenuOpen(false); logout.mutate(); }} className="flex h-10 w-full cursor-pointer items-center gap-2 rounded-lg px-3 text-left text-sm text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"><LogOut size={15} /> {logout.isPending ? 'Signing out…' : 'Sign out'}</button>
                  </>
                ) : (
                  <Link role="menuitem" onClick={() => setAccountMenuOpen(false)} href="/login" className="block cursor-pointer rounded-lg px-3 py-2.5 text-sm transition hover:bg-neutral-100">Login</Link>
                )}
              </div>
            )}
          </div>
          <button type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)} className="grid size-10 place-items-center rounded-xl text-neutral-700 transition hover:bg-neutral-100 lg:hidden">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      <div className="hidden bg-[#2e2e2e] text-white md:block">
        <nav aria-label="Product categories" className="mx-auto flex h-12 max-w-[1240px] items-center justify-between gap-2 overflow-x-auto px-4 sm:px-6">
          {categories.slice(0, 7).map(category => (
            <Link key={category._id} href={`/products?category=${encodeURIComponent(category._id)}`} className="whitespace-nowrap px-3 text-sm text-neutral-300 transition hover:text-white">{category.name}</Link>
          ))}
          {categories.length === 0 && <Link href="/products" className="text-sm text-neutral-300 hover:text-white">Shop all products</Link>}
        </nav>
      </div>

      {menuOpen && (
        <div className="absolute left-0 right-0 top-full border-t border-neutral-200 bg-white p-4 shadow-lg lg:hidden">
          <form action="/products" className="mb-4 flex h-11 items-center gap-3 rounded-lg bg-neutral-100 px-4 md:hidden">
            <Search size={18} className="text-neutral-500" />
            <input name="search" placeholder="Search products" aria-label="Search products" className="w-full bg-transparent text-sm outline-none" />
          </form>
          <nav className="grid gap-1" aria-label="Mobile navigation">
            <Link onClick={() => setMenuOpen(false)} href="/" className="rounded-lg px-3 py-3 text-sm hover:bg-neutral-50">Home</Link>
            <Link onClick={() => setMenuOpen(false)} href="/products" className="rounded-lg px-3 py-3 text-sm hover:bg-neutral-50">All products</Link>
            <Link onClick={() => setMenuOpen(false)} href="/orders" className="rounded-lg px-3 py-3 text-sm hover:bg-neutral-50">My orders</Link>
            {categories.slice(0, 7).map(category => <Link onClick={() => setMenuOpen(false)} key={category._id} href={`/products?category=${encodeURIComponent(category._id)}`} className="rounded-lg px-3 py-3 text-sm text-neutral-600 hover:bg-neutral-50">{category.name}</Link>)}
          </nav>
        </div>
      )}
    </header>
  );
}
