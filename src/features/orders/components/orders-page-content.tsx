'use client';

import Link from 'next/link';
import { ArrowRight, PackageSearch } from 'lucide-react';
import { useOrders } from '../hooks/use-orders';
import { CancelOrderButton } from './cancel-order-button';

const money = (value?: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value ?? 0);

export function OrdersPageContent() {
  const { data: orders = [], isPending, isError, error, refetch } = useOrders();

  return (
    <main className="mx-auto min-h-[65vh] w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <p className="text-sm text-neutral-500">Account / Orders</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Your orders</h1>
      <p className="mt-2 text-sm text-neutral-500">Review your recent purchases and their status.</p>

      {isPending ? <div className="mt-8 space-y-3">{[1, 2, 3].map(row => <div key={row} className="h-24 animate-pulse rounded-xl bg-neutral-100" />)}</div> : isError ? (
        <section className="mt-8 rounded-2xl border border-neutral-200 p-8 text-center"><h2 className="font-semibold">Orders are unavailable</h2><p className="mt-2 text-sm text-neutral-500">{error instanceof Error ? error.message : 'Please try again.'}</p><button type="button" onClick={() => refetch()} className="mt-4 rounded-lg bg-neutral-950 px-4 py-2 text-sm text-white">Try again</button></section>
      ) : orders.length === 0 ? (
        <section className="mt-8 rounded-2xl border border-dashed border-neutral-300 px-5 py-16 text-center"><span className="mx-auto grid size-12 place-items-center rounded-full bg-neutral-100"><PackageSearch size={22} /></span><h2 className="mt-4 font-semibold">No orders yet</h2><p className="mt-2 text-sm text-neutral-500">Your completed purchases will show up here.</p><Link href="/products" className="mt-5 inline-flex rounded-lg bg-neutral-950 px-5 py-3 text-sm text-white">Browse products</Link></section>
      ) : (
        <ul className="mt-8 divide-y divide-neutral-200 rounded-2xl border border-neutral-200">
          {orders.map(order => <li key={order._id} className="flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6"><Link href={`/orders/${order._id}`} className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-4 rounded-lg p-1 transition hover:bg-neutral-50"><div><p className="text-xs text-neutral-500">Order {order.orderNumber ?? order._id}</p><p className="mt-1 text-sm font-medium">{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'Date unavailable'}</p></div><div className="flex items-center gap-4"><span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium capitalize">{(order.orderStatus ?? order.paymentStatus ?? 'Processing').toLowerCase().replaceAll('_', ' ')}</span><span className="text-sm font-semibold">{money(order.total)}</span><ArrowRight size={16} className="text-neutral-400" /></div></Link><CancelOrderButton orderId={order._id} orderStatus={order.orderStatus} compact /></li>)}
        </ul>
      )}
    </main>
  );
}
