'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Check, CreditCard, MapPin, PackageCheck, Truck } from 'lucide-react';
import { useCart } from '@/features/cart/hooks/use-cart';
import { cartService } from '@/features/cart/services/cart.service';
import { Input } from '@/shared/components/ui/input';
import { orderService, type CreateOrderPayload } from '../services/order.service';
import { getApiError } from '@/shared/api/error-handler';

const steps = [
  { label: 'Address', icon: MapPin },
  { label: 'Shipping', icon: Truck },
  { label: 'Payment', icon: CreditCard }
];
const money = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

export function CheckoutPageContent() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: cart, isPending } = useCart();
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState({ fullName: '', phone: '', street: '', city: '' });
  const [formError, setFormError] = useState('');
  const items = cart?.items ?? [];
  const subtotal = cart?.finalTotal ?? cart?.totalPrice ?? 0;

  const createOrder = useMutation({
    mutationFn: orderService.createOrder,
    onSuccess: async order => {
      try {
        await cartService.clearCart(items.map(item => item.product._id));
      } catch {
        // The order is already created; leave the cart visible if cleanup fails.
      }
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['cart'] }),
        queryClient.invalidateQueries({ queryKey: ['orders'] })
      ]);
      router.replace(`/orders/${order._id}`);
    }
  });

  function continueFromAddress(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!address.fullName.trim() || !address.phone.trim() || !address.street.trim() || !address.city.trim()) {
      setFormError('Complete your name, phone, street address, and city to continue.');
      return;
    }
    setFormError('');
    setStep(1);
  }

  function placeOrder() {
    setFormError('');
    const payload: CreateOrderPayload = {
      items: items.map(item => ({ product: item.product._id, quantity: item.quantity })),
      shippingAddress: {
        fullName: address.fullName.trim(),
        phone: address.phone.trim(),
        address: address.street.trim(),
        city: address.city.trim()
      },
      paymentMethod: 'CASH'
    };
    if (cart?.appliedCoupon?.code) payload.couponCode = cart.appliedCoupon.code;
    createOrder.mutate(payload);
  }

  if (isPending) return <main className="mx-auto min-h-[60vh] max-w-6xl px-4 py-12"><div className="h-64 animate-pulse rounded-2xl bg-neutral-100" /></main>;
  if (!items.length) return <main className="mx-auto min-h-[60vh] max-w-6xl px-4 py-16 text-center"><h1 className="text-2xl font-semibold">Your cart is empty</h1><p className="mt-2 text-sm text-neutral-500">Add products before starting checkout.</p><Link href="/products" className="mt-5 inline-flex rounded-lg bg-neutral-950 px-5 py-3 text-sm text-white">Explore products</Link></main>;

  return (
    <main className="mx-auto min-h-[65vh] w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="mb-10 grid grid-cols-3 gap-2 sm:gap-5">
        {steps.map((item, index) => { const Icon = item.icon; const active = step === index; const complete = step > index; return <div key={item.label} className={`flex items-center gap-2 border-b-2 pb-3 sm:gap-3 ${active || complete ? 'border-neutral-950 text-neutral-950' : 'border-neutral-200 text-neutral-400'}`}><span className={`grid size-8 shrink-0 place-items-center rounded-full ${active || complete ? 'bg-neutral-950 text-white' : 'bg-neutral-100'}`}>{complete ? <Check size={15} /> : <Icon size={15} />}</span><span><span className="block text-[10px] sm:text-xs">Step {index + 1}</span><span className="text-xs font-semibold sm:text-sm">{item.label}</span></span></div>; })}
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
        <section>
          {step === 0 && <form onSubmit={continueFromAddress} className="space-y-5"><div><h1 className="text-2xl font-semibold">Delivery address</h1><p className="mt-2 text-sm text-neutral-500">Where should we send your order?</p></div><div className="grid gap-4 sm:grid-cols-2"><label className="space-y-2 text-sm font-medium">Full name<Input autoComplete="name" required value={address.fullName} onChange={event => setAddress(current => ({ ...current, fullName: event.target.value }))} /></label><label className="space-y-2 text-sm font-medium">Phone number<Input autoComplete="tel" type="tel" required value={address.phone} onChange={event => setAddress(current => ({ ...current, phone: event.target.value }))} /></label><label className="space-y-2 text-sm font-medium sm:col-span-2">Street address<Input autoComplete="street-address" required value={address.street} onChange={event => setAddress(current => ({ ...current, street: event.target.value }))} /></label><label className="space-y-2 text-sm font-medium sm:col-span-2">City<Input autoComplete="address-level2" required value={address.city} onChange={event => setAddress(current => ({ ...current, city: event.target.value }))} /></label></div><div className="flex justify-end pt-3"><button type="submit" className="h-12 rounded-lg bg-neutral-950 px-8 text-sm font-medium text-white">Continue to shipping</button></div></form>}

          {step === 1 && <div><h1 className="text-2xl font-semibold">Shipping method</h1><p className="mt-2 text-sm text-neutral-500">Your order ships with our regular delivery service.</p><div className="mt-7 flex items-center gap-4 rounded-xl border border-neutral-950 bg-neutral-50 p-5"><span className="grid size-10 place-items-center rounded-lg bg-white"><Truck size={20} /></span><span className="flex-1"><span className="block text-sm font-semibold">Regular shipment</span><span className="mt-1 block text-xs text-neutral-500">Standard delivery</span></span><span className="text-sm font-medium">Free</span></div><div className="mt-8 flex justify-between"><button type="button" onClick={() => setStep(0)} className="h-12 rounded-lg border border-neutral-300 px-7 text-sm">Back</button><button type="button" onClick={() => setStep(2)} className="h-12 rounded-lg bg-neutral-950 px-8 text-sm font-medium text-white">Continue to payment</button></div></div>}

          {step === 2 && <div><h1 className="text-2xl font-semibold">Payment</h1><p className="mt-2 text-sm text-neutral-500">Select how you would like to pay for your order.</p><div className="mt-7 rounded-xl border border-neutral-950 bg-neutral-50 p-5"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-lg bg-white"><PackageCheck size={20} /></span><span><span className="block text-sm font-semibold">Cash on delivery</span><span className="mt-1 block text-xs text-neutral-500">Pay when your order arrives.</span></span></div></div><div className="mt-8 flex flex-col-reverse justify-between gap-3 sm:flex-row"><button type="button" onClick={() => setStep(1)} className="h-12 rounded-lg border border-neutral-300 px-7 text-sm">Back</button><button type="button" onClick={placeOrder} disabled={createOrder.isPending} className="h-12 rounded-lg bg-neutral-950 px-8 text-sm font-medium text-white disabled:opacity-50">{createOrder.isPending ? 'Placing order…' : 'Place order'}</button></div></div>}
          {formError && <p role="alert" className="mt-4 text-sm text-red-600">{formError}</p>}
          {createOrder.isError && <p role="alert" className="mt-4 text-sm text-red-600">{getApiError(createOrder.error)}</p>}
        </section>

        <aside className="rounded-2xl border border-neutral-200 p-5 sm:p-6"><h2 className="text-lg font-semibold">Order summary</h2><ul className="mt-5 space-y-4">{items.map(item => <li key={item.product._id} className="flex justify-between gap-3 text-sm"><span className="min-w-0"><span className="line-clamp-1 font-medium">{item.product.name}</span><span className="mt-1 block text-xs text-neutral-500">Qty {item.quantity}</span></span><span className="shrink-0">{money(item.subTotal)}</span></li>)}</ul><dl className="mt-5 space-y-3 border-t border-neutral-200 pt-5 text-sm"><div className="flex justify-between text-neutral-600"><dt>Subtotal</dt><dd>{money(cart?.totalPrice ?? 0)}</dd></div>{(cart?.discountAmount ?? 0) > 0 && <div className="flex justify-between text-green-700"><dt>Discount</dt><dd>−{money(cart?.discountAmount ?? 0)}</dd></div>}<div className="flex justify-between text-neutral-600"><dt>Shipping</dt><dd>Free</dd></div><div className="flex justify-between border-t border-neutral-200 pt-4 text-base font-semibold"><dt>Total</dt><dd>{money(subtotal)}</dd></div></dl><Link href="/cart" className="mt-5 block text-center text-sm text-neutral-500 hover:text-neutral-950">Back to cart</Link></aside>
      </div>
    </main>
  );
}
