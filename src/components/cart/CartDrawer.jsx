import Drawer from '../common/Drawer';
import Button from '../common/Button';
import CartItem from './CartItem';
import { useCart } from '../../hooks/useCart';
import { FREE_SHIPPING_THRESHOLD } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';

export default function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <Drawer
      isOpen={isDrawerOpen}
      onClose={closeDrawer}
      title={`Your Bag (${itemCount})`}
      footer={
        items.length > 0 ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="uppercase tracking-[0.18em] text-[11px] text-grey">
                Subtotal
              </span>
              <span className="font-serif text-lg text-charcoal tabular-nums">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="text-xs text-grey">
              Complimentary garment bag included. Shipping calculated at checkout.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Button to="/cart" variant="secondary" onClick={closeDrawer}>
                View Bag
              </Button>
              <Button to="/checkout" variant="primary" onClick={closeDrawer}>
                Checkout
              </Button>
            </div>
          </div>
        ) : null
      }
    >
      {items.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4 bg-twill border-stitch rounded-[2px]">
          <p className="font-serif text-xl text-charcoal">Your garment bag is empty</p>
          <p className="mt-2 text-sm text-grey max-w-xs">
            Explore our latest natural-fiber tailoring, outerwear, and everyday essentials.
          </p>
          <Button to="/products" variant="primary" className="mt-6" onClick={closeDrawer}>
            Explore Collection
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Free shipping progress thread */}
          <div className="p-3.5 bg-white border border-border rounded-[2px]">
            <p className="text-xs text-charcoal">
              {remainingForFreeShipping === 0
                ? 'You have unlocked complimentary express courier shipping.'
                : `Add ${formatPrice(remainingForFreeShipping)} more for complimentary courier shipping.`}
            </p>
            <div className="mt-2 h-1 w-full bg-cream overflow-hidden">
              <div
                className="h-full bg-gold transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div>
            {items.map((item) => (
              <CartItem
                key={item.key}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeItem}
                onNavigate={closeDrawer}
              />
            ))}
          </div>
        </div>
      )}
    </Drawer>
  );
}
