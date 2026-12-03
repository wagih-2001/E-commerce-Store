import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="bg-[#050505] text-white">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-12 text-center sm:px-8 sm:py-16 md:grid-cols-[1.5fr_1fr_1fr] md:text-left">
        <div>
          <Link href="/" className="text-2xl font-bold tracking-tight"><span className="mr-1 inline-block -skew-x-12">◢</span>Store</Link>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Shop</h2>
          <ul className="mt-4 space-y-3">
            <li><Link href="/products" className="text-sm text-neutral-400 hover:text-white">All products</Link></li>
            <li><Link href="/cart" className="text-sm text-neutral-400 hover:text-white">Shopping cart</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Account</h2>
          <ul className="mt-4 space-y-3">
            <li><Link href="/profile" className="text-sm text-neutral-400 hover:text-white">Profile settings</Link></li>
            <li><Link href="/orders" className="text-sm text-neutral-400 hover:text-white">Orders</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-neutral-500">© {new Date().getFullYear()} Store</div>
    </footer>
  );
}
