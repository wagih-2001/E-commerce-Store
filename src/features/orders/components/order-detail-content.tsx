'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useOrder } from '../hooks/use-orders';
import { CancelOrderButton } from './cancel-order-button';

const money = (value?: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value ?? 0);

export function OrderDetailContent() {
  const params = useParams<{ id: string }>();
  const { data: order, isPending, isError } = useOrder(params.id);
  const items = order?.items ?? [];

  if (isPending) return <main className="mx-auto min-h-[60vh] max-w-5xl animate-pulse px-4 py-12"><div className="h-8 w-48 rounded bg-neutral-100" /><div className="mt-8 h-64 rounded-2xl bg-neutral-100" /></main>;
  if (isError || !order) return <main className="mx-auto min-h-[60vh] max-w-5xl px-4 py-14 text-center"><h1 className="text-2xl font-semibold">Order not found</h1><Link href="/orders" className="mt-5 inline-flex items-center gap-2 text-sm underline"><ArrowLeft size={15} /> Back to orders</Link></main>;

  return (
    <main className="mx-auto min-h-[65vh] w-full max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
      <Link href="/orders" className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-950"><ArrowLeft size={16} /> All orders</Link>
      <div className="mt-7 flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm text-neutral-500">Order details</p><h1 className="mt-1 text-3xl font-semibold">{order.orderNumber ?? order._id}</h1></div><div className="flex flex-wrap items-center gap-3"><span className="rounded-full bg-neutral-100 px-4 py-2 text-sm capitalize">{(order.orderStatus ?? order.paymentStatus ?? 'Processing').toLowerCase().replaceAll('_', ' ')}</span><CancelOrderButton orderId={order._id} orderStatus={order.orderStatus} /></div></div>
      <section className="mt-8 overflow-hidden rounded-2xl border border-neutral-200">
        <ul className="divide-y divide-neutral-200">{items.map((item, index) => <li key={item._id ?? `${item.product}-${index}`} className="flex items-center gap-4 p-4 sm:p-6"><div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-neutral-100">{item.image?.secure_url && <Image src={item.image.secure_url} alt={item.name ?? 'Product'} fill sizes="64px" className="object-contain p-1" />}</div><div className="min-w-0 flex-1"><p className="line-clamp-2 text-sm font-medium">{item.name ?? 'Product'}</p><p className="mt-1 text-xs text-neutral-500">Quantity: {item.quantity ?? 1}</p></div><p className="text-sm font-semibold">{money(item.subtotal ?? (item.price ?? 0) * (item.quantity ?? 1))}</p></li>)}</ul>
        <div className="flex justify-between border-t border-neutral-200 bg-neutral-50 px-5 py-4 text-sm font-semibold sm:px-6"><span>Total</span><span>{money(order.total)}</span></div>
      </section>
      {order.shippingAddress && <section className="mt-6 rounded-2xl border border-neutral-200 p-5 sm:p-6"><h2 className="font-semibold">Delivery address</h2><p className="mt-3 text-sm leading-6 text-neutral-600">{[order.shippingAddress.address, order.shippingAddress.city, order.shippingAddress.phone].filter(Boolean).join(', ')}</p></section>}
    </main>
  );
}
