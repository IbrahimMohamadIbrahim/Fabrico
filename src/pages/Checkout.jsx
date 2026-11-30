import { useState } from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatPrice } from '../utils/formatPrice';
import { validateCheckoutForm } from '../utils/validators';
import { FREE_SHIPPING_THRESHOLD } from '../context/CartContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Logo from '../components/common/Logo';

const DELIVERY_METHODS = [
  { id: 'standard', label: 'Standard Atelier Courier (3–5 days)', price: 18 },
  { id: 'express', label: 'Express Garment Courier (1–2 days)', price: 32 },
  { id: 'pickup', label: 'Mercer Street Atelier Pickup', price: 0 },
];

export default function Checkout() {
  useDocumentTitle('Checkout', 'Complete your Fabrico demonstration order.');
  const { items, subtotal, clearCart } = useCart();

  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'United States',
    deliveryMethod: 'standard',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const selectedDelivery =
    DELIVERY_METHODS.find((m) => m.id === values.deliveryMethod) || DELIVERY_METHODS[0];
  const shippingCost =
    values.deliveryMethod === 'standard' && subtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : selectedDelivery.price;
  const total = subtotal + shippingCost;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const orderRef = `FAB-${Date.now().toString().slice(-6)}`;
    setConfirmedOrder({
      ref: orderRef,
      customer: values,
      items: [...items],
      subtotal,
      shippingCost,
      total,
    });
    clearCart();
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="bg-white border-stitch-gold p-8 sm:p-12 text-center rounded-[2px] space-y-6">
          <div className="flex justify-center">
            <Logo size={76} variant="light" />
          </div>
          <div className="inline-flex items-center gap-2 text-gold-dark text-xs uppercase tracking-[0.22em]">
            <CheckCircle2 className="w-4 h-4" />
            Order Recorded · {confirmedOrder.ref}
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal">
            Thank you, {confirmedOrder.customer.name}
          </h1>
          <p className="text-sm text-grey leading-relaxed max-w-md mx-auto">
            A demonstration summary has been prepared for{' '}
            <strong className="text-charcoal font-medium">{confirmedOrder.customer.email}</strong>.
            No payment was taken and no card details were collected.
          </p>

          <div className="bg-cream border border-border p-5 text-left space-y-2 text-sm">
            <div className="flex justify-between text-grey">
              <span>Garments ({confirmedOrder.items.length})</span>
              <span className="text-charcoal tabular-nums">
                {formatPrice(confirmedOrder.subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-grey">
              <span>Delivery</span>
              <span className="text-charcoal tabular-nums">
                {confirmedOrder.shippingCost === 0
                  ? 'Complimentary'
                  : formatPrice(confirmedOrder.shippingCost)}
              </span>
            </div>
            <div className="thread-divider my-2" />
            <div className="flex justify-between font-medium text-charcoal">
              <span>Total</span>
              <span className="font-serif text-lg tabular-nums">
                {formatPrice(confirmedOrder.total)}
              </span>
            </div>
          </div>

          <Button to="/products" variant="primary" size="lg">
            Continue Exploring
          </Button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-charcoal">Your bag is empty</h1>
        <p className="mt-2 text-sm text-grey">
          Add garments to your bag before proceeding to checkout.
        </p>
        <Button to="/products" variant="primary" className="mt-6">
          Browse Collections
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16">
      <div className="pb-6 border-b border-border">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold-dark">
          Atelier Dispatch
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl text-charcoal mt-1">Checkout</h1>
      </div>

      {/* Explicit Frontend-Only Notice */}
      <div className="mt-6 p-4 bg-white border-stitch-gold flex items-start gap-3 text-sm text-charcoal rounded-[2px]">
        <Lock className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
        <p>
          <strong>Frontend Demonstration Notice:</strong> No payment is taken on this site, and
          we never collect credit card or banking details. Submitting this form creates a local
          order confirmation only.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Shipping & Delivery Form */}
        <div className="lg:col-span-7 space-y-6 bg-white border border-border p-6 sm:p-8 rounded-[2px]">
          <h2 className="font-serif text-xl text-charcoal">Contact &amp; Delivery Details</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="Full Name"
              name="name"
              value={values.name}
              onChange={handleChange}
              error={errors.name}
              placeholder="Clara Lindqvist"
              required
            />
            <Input
              label="Email Address"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="clara@example.com"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="Phone Number"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={handleChange}
              error={errors.phone}
              placeholder="+1 (212) 555-0194"
              required
            />
            <Input
              label="Country"
              name="country"
              value={values.country}
              onChange={handleChange}
              error={errors.country}
              required
            />
          </div>

          <Input
            label="Street Address"
            name="address"
            value={values.address}
            onChange={handleChange}
            error={errors.address}
            placeholder="48 Crosby Street, Apt 3A"
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="City"
              name="city"
              value={values.city}
              onChange={handleChange}
              error={errors.city}
              placeholder="New York"
              required
            />
            <Input
              label="Postal / ZIP Code"
              name="postalCode"
              value={values.postalCode}
              onChange={handleChange}
              error={errors.postalCode}
              placeholder="10012"
              required
            />
          </div>

          <div className="thread-divider" />

          {/* Delivery Method */}
          <div className="space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-charcoal font-medium">
              Delivery Method
            </h3>
            <div className="space-y-2.5">
              {DELIVERY_METHODS.map((method) => {
                const isFreeStandard =
                  method.id === 'standard' && subtotal >= FREE_SHIPPING_THRESHOLD;
                const displayPrice =
                  method.price === 0 || isFreeStandard ? 'Complimentary' : formatPrice(method.price);
                return (
                  <label
                    key={method.id}
                    className={`flex items-center justify-between p-3.5 border rounded-[2px] cursor-pointer transition-colors ${
                      values.deliveryMethod === method.id
                        ? 'border-charcoal bg-cream/60'
                        : 'border-border hover:border-charcoal/50'
                    }`}
                  >
                    <span className="flex items-center gap-3 text-sm text-charcoal">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value={method.id}
                        checked={values.deliveryMethod === method.id}
                        onChange={handleChange}
                        className="accent-gold"
                      />
                      {method.label}
                    </span>
                    <span className="text-xs uppercase tracking-[0.14em] text-grey">
                      {displayPrice}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="notes"
              className="text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium"
            >
              Atelier Notes (Optional)
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              value={values.notes}
              onChange={handleChange}
              placeholder="Gift wrap preference or courier instructions…"
              className="w-full bg-white border border-border px-3.5 py-2.5 text-sm text-charcoal rounded-[2px] focus:outline-none focus:border-charcoal"
            />
          </div>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5">
          <div className="bg-white border-stitch p-6 sm:p-8 rounded-[2px] space-y-5 sticky top-28">
            <h2 className="font-serif text-xl text-charcoal">Order Summary</h2>
            <div className="divide-y divide-border max-h-80 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.key} className="py-3 flex gap-3 items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-18 object-cover border border-border rounded-[2px]"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-serif text-sm text-charcoal truncate">{item.name}</p>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-grey">
                      {item.size} · {item.color?.name} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-charcoal tabular-nums">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="thread-divider" />

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-grey">
                <span>Subtotal</span>
                <span className="text-charcoal tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-grey">
                <span>Delivery</span>
                <span className="text-charcoal tabular-nums">
                  {shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}
                </span>
              </div>
            </div>

            <div className="thread-divider" />

            <div className="flex justify-between items-baseline">
              <span className="text-[11px] uppercase tracking-[0.2em] text-charcoal font-medium">
                Total (No Payment Taken)
              </span>
              <span className="font-serif text-2xl text-charcoal tabular-nums">
                {formatPrice(total)}
              </span>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full">
              Place Demonstration Order
            </Button>
          </div>
        </aside>
      </form>
    </div>
  );
}
