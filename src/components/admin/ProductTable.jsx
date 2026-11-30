import { Pencil, Trash2 } from 'lucide-react';
import { formatPrice } from '../../utils/formatPrice';

export default function ProductTable({ products, onEdit, onDeleteRequest }) {
  return (
    <div className="bg-white border border-border rounded-[2px] overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[680px]">
        <thead>
          <tr className="border-b border-border bg-cream/60 text-[10px] uppercase tracking-[0.2em] text-grey">
            <th className="py-3.5 px-4 font-medium">Garment</th>
            <th className="py-3.5 px-4 font-medium">Category</th>
            <th className="py-3.5 px-4 font-medium">Gender</th>
            <th className="py-3.5 px-4 font-medium">Price</th>
            <th className="py-3.5 px-4 font-medium">Stock</th>
            <th className="py-3.5 px-4 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border text-sm">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-cream/40 transition-colors">
              <td className="py-3 px-4">
                <div className="flex items-center gap-3">
                  <img
                    src={product.images?.[0]}
                    alt={product.name}
                    className="w-11 h-14 object-cover border border-border rounded-[2px] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-serif text-charcoal truncate max-w-[220px]">
                      {product.name}
                    </p>
                    <p className="text-[11px] text-grey">
                      {product.sizes?.join(', ')}
                    </p>
                  </div>
                </div>
              </td>
              <td className="py-3 px-4 text-grey">{product.category}</td>
              <td className="py-3 px-4 capitalize text-grey">{product.gender}</td>
              <td className="py-3 px-4 font-medium tabular-nums text-charcoal">
                {formatPrice(product.price)}
              </td>
              <td className="py-3 px-4 tabular-nums">
                <span
                  className={`inline-block px-2 py-0.5 text-xs rounded-[2px] ${
                    product.stock === 0
                      ? 'bg-red-50 text-red-700 border border-red-200'
                      : 'bg-cream text-charcoal border border-border'
                  }`}
                >
                  {product.stock}
                </span>
              </td>
              <td className="py-3 px-4 text-right">
                <div className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(product)}
                    aria-label={`Edit ${product.name}`}
                    className="p-2 border border-border hover:border-charcoal text-charcoal rounded-[2px] cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteRequest(product)}
                    aria-label={`Delete ${product.name}`}
                    className="p-2 border border-border hover:border-red-600 text-grey hover:text-red-700 rounded-[2px] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
