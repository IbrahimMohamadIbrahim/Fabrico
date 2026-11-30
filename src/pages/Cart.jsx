import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatPrice } from '../utils/formatPrice';
import { FREE_SHIPPING_THRESHOLD } from '../context/CartContext';
import CartItem from '../components/cart/CartItem';
import Button from '../components/common/Button';

export default function Cart() {
  useDocumentTitle('Shopping Bag', 'Review your Fabrico garment bag.');
  const { items, itemCount, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 18;
  const total = subtotal + shippingCost;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16">
      <div className="pb-6 border-b border-border flex items-end justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-gold-dark">
            Your Selection
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal mt-1">
            Shopping Bag ({itemCount})
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-[11px] uppercase tracking-[0.18em] text-grey hover:text-charcoal cursor-pointer"
          >
            Clear Bag
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-10 py-20 px-6 text-center bg-twill border-stitch rounded-[2px]">
          <h2 className="font-serif text-2xl text-charcoal">Your garment bag is empty</h2>
          <p className="mt-2 text-sm text-grey max-w-md mx-auto">
            Discover tailored wool coats, washed Belgian linen shirts, and fine knitwear.
          </p>
          <Button to="/products" variant="primary" className="mt-6">
            Explore Collections
          </Button>
        </div>
      ) : (
        <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 bg-white border border-border p-6 rounded-[2px]">
            {items.map((item) => (
              <CartItem
                key={item.key}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeItem}
              />
            ))}
          </div>

          <aside className="lg:col-span-4">
            <div className="bg-white border-stitch p-6 rounded-[2px] space-y-5 sticky top-28">
              <h2 className="font-serif text-xl text-charcoal">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-grey">
                  <span>Subtotal</span>
                  <span className="text-charcoal tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-grey">
                  <span>Estimated Shipping</span>
                  <span className="text-charcoal tabular-nums">
                    {shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}
                  </span>
                </div>
              </div>
              <div className="thread-divider" />
              <div className="flex justify-between items-baseline">
                <span className="text-[11px] uppercase tracking-[0.2em] text-charcoal font-medium">
                  Total
                </span>
                <span className="font-serif text-2xl text-charcoal tabular-nums">
                  {formatPrice(total)}
                </span>
              </div>
              <Button to="/checkout" variant="primary" size="lg" className="w-full">
                Proceed to Checkout
              </Button>
              <Link
                to="/products"
                className="block text-center text-[11px] uppercase tracking-[0.18em] text-grey hover:text-charcoal"
              >
                Continue Browsing
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
