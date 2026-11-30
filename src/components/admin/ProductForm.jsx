import { useState } from 'react';
import { Upload, X } from 'lucide-react';
import { ALL_SIZES, CATEGORIES, COLOR_PALETTE } from '../../data/products';
import { validateProductForm } from '../../utils/validators';
import Input from '../common/Input';
import Button from '../common/Button';

export default function ProductForm({ initialProduct, onSave, onCancel }) {
  const [values, setValues] = useState(() => ({
    name: initialProduct?.name || '',
    description: initialProduct?.description || '',
    price: initialProduct?.price ? String(initialProduct.price) : '',
    category: initialProduct?.category || CATEGORIES[0],
    gender: initialProduct?.gender || 'women',
    sizes: initialProduct?.sizes || ['S', 'M', 'L'],
    colors: initialProduct?.colors || [{ ...COLOR_PALETTE[1] }],
    stock: initialProduct?.stock !== undefined ? String(initialProduct.stock) : '12',
    images: initialProduct?.images || [],
    fabric: initialProduct?.fabric || '100% Natural Woven Fibers.',
    care: initialProduct?.care || 'Dry clean or gentle cold wash.',
  }));
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [errors, setErrors] = useState({});

  const toggleSize = (sz) => {
    setValues((prev) => {
      const exists = prev.sizes.includes(sz);
      return {
        ...prev,
        sizes: exists ? prev.sizes.filter((s) => s !== sz) : [...prev.sizes, sz],
      };
    });
    if (errors.sizes) setErrors((prev) => ({ ...prev, sizes: '' }));
  };

  const toggleColor = (paletteColor) => {
    setValues((prev) => {
      const exists = prev.colors.some((c) => c.name === paletteColor.name);
      return {
        ...prev,
        colors: exists
          ? prev.colors.filter((c) => c.name !== paletteColor.name)
          : [...prev.colors, { ...paletteColor }],
      };
    });
    if (errors.colors) setErrors((prev) => ({ ...prev, colors: '' }));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setValues((prev) => ({
            ...prev,
            images: [...prev.images, reader.result],
          }));
          if (errors.images) setErrors((prev) => ({ ...prev, images: '' }));
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleAddImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    setValues((prev) => ({ ...prev, images: [...prev.images, trimmed] }));
    setImageUrlInput('');
    if (errors.images) setErrors((prev) => ({ ...prev, images: '' }));
  };

  const removeImage = (idx) => {
    setValues((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validateProductForm(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const firstImg = values.images[0];
    const normalizedColors = values.colors.map((c, idx) => ({
      ...c,
      image: c.image || values.images[idx] || firstImg,
    }));

    onSave({
      ...values,
      price: Number(values.price),
      stock: Number(values.stock),
      colors: normalizedColors,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <Input
        label="Garment Name"
        name="name"
        value={values.name}
        onChange={(e) => {
          setValues((prev) => ({ ...prev, name: e.target.value }));
          if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
        }}
        error={errors.name}
        placeholder="e.g. Tailored Belgian Linen Coat"
      />

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="prod-desc"
          className="text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium"
        >
          Description
        </label>
        <textarea
          id="prod-desc"
          rows={3}
          value={values.description}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, description: e.target.value }));
            if (errors.description) setErrors((prev) => ({ ...prev, description: '' }));
          }}
          placeholder="Describe silhouette, drape, and textile details…"
          className={`w-full bg-white border px-3.5 py-2.5 text-sm text-charcoal rounded-[2px] focus:outline-none focus:border-charcoal ${
            errors.description ? 'border-red-600' : 'border-border'
          }`}
        />
        {errors.description && (
          <p className="text-xs text-red-700" role="alert">
            {errors.description}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Input
          label="Price (USD)"
          name="price"
          type="number"
          min="1"
          value={values.price}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, price: e.target.value }));
            if (errors.price) setErrors((prev) => ({ ...prev, price: '' }));
          }}
          error={errors.price}
        />

        <Input
          label="Stock"
          name="stock"
          type="number"
          min="0"
          value={values.stock}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, stock: e.target.value }));
            if (errors.stock) setErrors((prev) => ({ ...prev, stock: '' }));
          }}
          error={errors.stock}
        />

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="prod-gender"
            className="text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium"
          >
            Gender
          </label>
          <select
            id="prod-gender"
            value={values.gender}
            onChange={(e) => setValues((prev) => ({ ...prev, gender: e.target.value }))}
            className="w-full bg-white border border-border px-3.5 py-2.5 text-sm text-charcoal rounded-[2px] focus:outline-none focus:border-charcoal"
          >
            <option value="women">Women</option>
            <option value="men">Men</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="prod-category"
          className="text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium"
        >
          Category
        </label>
        <select
          id="prod-category"
          value={values.category}
          onChange={(e) => setValues((prev) => ({ ...prev, category: e.target.value }))}
          className="w-full bg-white border border-border px-3.5 py-2.5 text-sm text-charcoal rounded-[2px] focus:outline-none focus:border-charcoal"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Sizes multi-select */}
      <div className="space-y-2">
        <span className="text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium block">
          Sizes
        </span>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((sz) => {
            const active = values.sizes.includes(sz);
            return (
              <button
                key={sz}
                type="button"
                onClick={() => toggleSize(sz)}
                className={`px-3 py-1.5 text-xs border rounded-[2px] cursor-pointer ${
                  active
                    ? 'bg-charcoal text-cream border-charcoal'
                    : 'bg-white text-charcoal border-border'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
        {errors.sizes && (
          <p className="text-xs text-red-700" role="alert">
            {errors.sizes}
          </p>
        )}
      </div>

      {/* Colors multi-select */}
      <div className="space-y-2">
        <span className="text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium block">
          Colors
        </span>
        <div className="flex flex-wrap gap-2">
          {COLOR_PALETTE.map((c) => {
            const active = values.colors.some((x) => x.name === c.name);
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => toggleColor(c)}
                className={`inline-flex items-center gap-2 px-2.5 py-1.5 text-xs border rounded-[2px] cursor-pointer ${
                  active
                    ? 'border-charcoal bg-white font-medium'
                    : 'border-border bg-white/50 text-grey'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-border"
                  style={{ backgroundColor: c.hex }}
                />
                {c.name}
              </button>
            );
          })}
        </div>
        {errors.colors && (
          <p className="text-xs text-red-700" role="alert">
            {errors.colors}
          </p>
        )}
      </div>

      {/* Images: upload or paste URL */}
      <div className="space-y-3">
        <span className="text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium block">
          Product Images
        </span>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="url"
            value={imageUrlInput}
            onChange={(e) => setImageUrlInput(e.target.value)}
            placeholder="Paste image URL (e.g. /images/women-coats-1.jpg)"
            className="flex-1 bg-white border border-border px-3 py-2 text-sm rounded-[2px]"
          />
          <Button type="button" variant="secondary" size="sm" onClick={handleAddImageUrl}>
            Add URL
          </Button>
          <label className="inline-flex items-center justify-center gap-2 px-4 py-2 border border-charcoal bg-white text-[11px] uppercase tracking-[0.16em] text-charcoal rounded-[2px] cursor-pointer hover:bg-cream">
            <Upload className="w-3.5 h-3.5" />
            Upload
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>

        {values.images.length > 0 && (
          <div className="flex flex-wrap gap-3 pt-1">
            {values.images.map((src, idx) => (
              <div
                key={`${src.slice(0, 24)}-${idx}`}
                className="relative w-20 h-26 border border-border bg-white rounded-[2px] overflow-hidden"
              >
                <img src={src} alt="Preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  aria-label="Remove image"
                  className="absolute top-1 right-1 p-0.5 bg-charcoal/80 text-cream rounded-full cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}
        {errors.images && (
          <p className="text-xs text-red-700" role="alert">
            {errors.images}
          </p>
        )}
      </div>

      <div className="pt-3 flex justify-end gap-3 border-t border-border">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {initialProduct ? 'Save Changes' : 'Add Garment'}
        </Button>
      </div>
    </form>
  );
}
