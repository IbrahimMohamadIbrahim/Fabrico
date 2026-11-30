import { useState } from 'react';
import { LogOut, Plus, RotateCcw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../hooks/useProducts';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ADMIN_CONFIG } from '../config/adminConfig';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import ProductTable from '../components/admin/ProductTable';
import ProductForm from '../components/admin/ProductForm';

export default function Admin() {
  useDocumentTitle('Atelier Admin', 'Manage the Fabrico garment catalog.');
  const { user, isAuthenticated, login, logout } = useAuth();
  const { products, isCustomized, addProduct, updateProduct, deleteProduct, resetToSampleData } =
    useProducts();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    const res = login(username, password);
    if (!res.ok) {
      setAuthError(res.error);
      return;
    }
    setAuthError('');
    setUsername('');
    setPassword('');
  };

  const handleSaveProduct = (data) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, data);
    } else {
      addProduct(data);
    }
    setFormOpen(false);
    setEditingProduct(null);
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-white border-stitch-gold p-8 sm:p-10 rounded-[2px] space-y-6">
          <div className="space-y-1">
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold-dark">
              Atelier Portal
            </p>
            <h1 className="font-serif text-3xl text-charcoal">Admin Sign In</h1>
            <p className="text-xs text-grey">
              Frontend demonstration login. Real authentication requires a secure backend.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              label="Username"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={ADMIN_CONFIG.username}
              required
            />
            <Input
              label="Password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            {authError && (
              <p className="text-xs text-red-700" role="alert">
                {authError}
              </p>
            )}
            <Button type="submit" variant="primary" size="lg" className="w-full">
              Enter Atelier
            </Button>
          </form>

          <div className="p-3 bg-cream border border-border text-xs text-grey space-y-1">
            <p className="uppercase tracking-[0.16em] text-[10px] text-charcoal font-medium">
              Demo Credentials
            </p>
            <p>
              Username: <code className="text-charcoal">{ADMIN_CONFIG.username}</code>
            </p>
            <p>
              Password: <code className="text-charcoal">{ADMIN_CONFIG.password}</code>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-8">
      {/* Header Bar */}
      <div className="pb-6 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-gold-dark">
            Catalog Management
          </p>
          <h1 className="font-serif text-3xl text-charcoal mt-1">
            Welcome, {user.displayName}
          </h1>
          <p className="text-xs text-grey mt-1">
            {products.length} garments in catalog · Changes persist in this browser&apos;s
            localStorage.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {isCustomized && (
            <Button variant="secondary" size="sm" onClick={resetToSampleData}>
              <RotateCcw className="w-3.5 h-3.5" />
              Reset to Sample Data
            </Button>
          )}
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              setEditingProduct(null);
              setFormOpen(true);
            }}
          >
            <Plus className="w-3.5 h-3.5" />
            Add Product
          </Button>
          <Button variant="ghost" size="sm" onClick={logout}>
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </Button>
        </div>
      </div>

      {/* Product Table */}
      <ProductTable
        products={products}
        onEdit={(product) => {
          setEditingProduct(product);
          setFormOpen(true);
        }}
        onDeleteRequest={(product) => setDeleteTarget(product)}
      />

      {/* Add / Edit Modal */}
      <Modal
        isOpen={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingProduct(null);
        }}
        title={editingProduct ? `Edit · ${editingProduct.name}` : 'Add New Garment'}
        maxWidth="max-w-2xl"
      >
        <ProductForm
          initialProduct={editingProduct}
          onSave={handleSaveProduct}
          onCancel={() => {
            setFormOpen(false);
            setEditingProduct(null);
          }}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Confirm Deletion"
        maxWidth="max-w-md"
      >
        <div className="space-y-5">
          <p className="text-sm text-grey">
            Are you sure you want to remove{' '}
            <strong className="text-charcoal">{deleteTarget?.name}</strong> from the catalog?
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                deleteProduct(deleteTarget.id);
                setDeleteTarget(null);
              }}
            >
              Delete Garment
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
