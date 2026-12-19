import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase/config'
import {
  getAllProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  toggleNewArrival,
  getAllAnnouncements,
  addAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} from '../firebase/firestore'
import { uploadProductImage } from '../firebase/storage'
import toast, { Toaster } from 'react-hot-toast'
import {
  ShoppingBag,
  LogOut,
  Package,
  Megaphone,
  Sparkles,
  ClipboardList,
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
  Image as ImageIcon,
} from 'lucide-react'

const CATEGORIES = ['Jewelleries', 'Hair Accessories', 'Gift Packages', 'Customised Items']
const TABS = [
  { id: 'products', label: 'Products', icon: Package },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
  { id: 'new-arrivals', label: 'New Arrivals', icon: Sparkles },
  { id: 'orders', label: 'Orders', icon: ClipboardList },
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('products')
  const navigate = useNavigate()

  async function handleSignOut() {
    try {
      await signOut(auth)
      toast.success('Signed out successfully')
      navigate('/admin')
    } catch {
      toast.error('Failed to sign out')
    }
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-white)' }}>
      <Toaster position="top-right" />

      {/* Admin Header */}
      <header
        className="sticky top-0 z-50 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundColor: 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid #F3F4F6',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} style={{ color: 'var(--color-rose)' }} />
            <span
              className="text-lg font-semibold"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-dark)' }}
            >
              Admin Dashboard
            </span>
          </div>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-xl transition-colors"
            style={{
              background: 'none',
              border: '1px solid var(--color-cream-dark)',
              cursor: 'pointer',
              color: 'var(--color-gray)',
            }}
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div
          className="flex overflow-x-auto gap-1 mb-8 p-1 rounded-2xl"
          style={{ backgroundColor: 'var(--color-white)', boxShadow: 'var(--shadow-soft)' }}
        >
          {TABS.map(tab => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all"
                style={{
                  background: activeTab === tab.id
                    ? 'linear-gradient(135deg, var(--color-rose), var(--color-rose-dark))'
                    : 'transparent',
                  color: activeTab === tab.id ? 'white' : 'var(--color-gray)',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Tab content */}
        <div style={{ animation: 'fade-in 0.3s ease-out both' }}>
          {activeTab === 'products' && <ProductsTab />}
          {activeTab === 'announcements' && <AnnouncementsTab />}
          {activeTab === 'new-arrivals' && <NewArrivalsTab />}
          {activeTab === 'orders' && <OrdersTab />}
        </div>
      </div>
    </div>
  )
}

// =============== PRODUCTS TAB ===============
function ProductsTab() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)

  async function fetchProducts() {
    try {
      const allProducts = await getAllProducts()
      setProducts(allProducts)
    } catch (err) {
      toast.error('Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchProducts() }, [])

  function handleEdit(product) {
    setEditingProduct(product)
    setShowForm(true)
  }

  async function handleDelete(product) {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return
    try {
      await deleteProduct(product.id)
      toast.success('Product deleted')
      fetchProducts()
    } catch {
      toast.error('Failed to delete product')
    }
  }

  function handleFormClose() {
    setShowForm(false)
    setEditingProduct(null)
    fetchProducts()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2
          className="text-xl font-semibold"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-dark)' }}
        >
          Products ({products.length})
        </h2>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <Plus size={16} />
          Add Product
        </button>
      </div>

      {/* Product Form Modal */}
      {showForm && (
        <ProductForm
          product={editingProduct}
          onClose={handleFormClose}
        />
      )}

      {/* Products table */}
      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="skeleton h-20 w-full" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div
          className="text-center py-16 rounded-2xl"
          style={{ backgroundColor: 'var(--color-white)' }}
        >
          <Package size={48} style={{ color: 'var(--color-rose-light)', margin: '0 auto 16px' }} />
          <p className="font-medium mb-1" style={{ color: 'var(--color-dark)' }}>No products yet</p>
          <p className="text-sm" style={{ color: 'var(--color-gray)' }}>
            Add your first product to get started!
          </p>
        </div>
      ) : (
        <div
          className="overflow-x-auto rounded-2xl"
          style={{
            backgroundColor: 'var(--color-white)',
            boxShadow: 'var(--shadow-soft)',
          }}
        >
          <table className="w-full" style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-cream-dark)' }}>
                <th className="text-left p-4 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-gray)' }}>Product</th>
                <th className="text-left p-4 text-xs font-semibold uppercase tracking-wider hidden sm:table-cell" style={{ color: 'var(--color-gray)' }}>Category</th>
                <th className="text-left p-4 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-gray)' }}>Price</th>
                <th className="text-left p-4 text-xs font-semibold uppercase tracking-wider hidden md:table-cell" style={{ color: 'var(--color-gray)' }}>New</th>
                <th className="text-right p-4 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-gray)' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr
                  key={product.id}
                  className="transition-colors"
                  style={{ borderBottom: '1px solid var(--color-cream)' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-cream)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0"
                        style={{ backgroundColor: 'var(--color-cream)' }}
                      >
                        {product.imageUrl ? (
                          <img src={product.imageUrl} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-lg">🌸</div>
                        )}
                      </div>
                      <span className="font-medium text-sm" style={{ color: 'var(--color-dark)' }}>
                        {product.name}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 text-sm hidden sm:table-cell" style={{ color: 'var(--color-gray)' }}>
                    {product.category}
                  </td>
                  <td className="p-4 text-sm font-semibold" style={{ color: 'var(--color-dark)' }}>
                    ₵{typeof product.price === 'number' ? product.price.toFixed(2) : product.price}
                  </td>
                  <td className="p-4 hidden md:table-cell">
                    {product.isNewArrival && <span className="badge-new text-xs">New 🌸</span>}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="p-2 rounded-lg transition-colors"
                        style={{ background: 'var(--color-cream)', border: 'none', cursor: 'pointer', color: 'var(--color-gray)' }}
                        title="Edit"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(product)}
                        className="p-2 rounded-lg transition-colors"
                        style={{ background: '#FEE2E2', border: 'none', cursor: 'pointer', color: 'var(--color-danger)' }}
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

// =============== PRODUCT FORM MODAL ===============
function ProductForm({ product, onClose }) {
  const [name, setName] = useState(product?.name || '')
  const [category, setCategory] = useState(product?.category || CATEGORIES[0])
  const [price, setPrice] = useState(product?.price || '')
  const [description, setDescription] = useState(product?.description || '')
  const [isNewArrival, setIsNewArrival] = useState(product?.isNewArrival || false)
  const [isBestSeller, setIsBestSeller] = useState(product?.isBestSeller || false)
  const [inStock, setInStock] = useState(product?.inStock !== false)
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(product?.imageUrl || '')
  const [saving, setSaving] = useState(false)

  function handleImageChange(e) {
    const file = e.target.files[0]
    if (file) {
      setImageFile(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)

    try {
      let imageUrl = product?.imageUrl || ''

      if (imageFile) {
        imageUrl = await uploadProductImage(imageFile)
      }

      const productData = {
        name,
        category,
        price: parseFloat(price),
        description,
        isNewArrival,
        isBestSeller,
        inStock,
        imageUrl,
      }

      if (product) {
        await updateProduct(product.id, productData)
        toast.success('Product updated! ✨')
      } else {
        await addProduct(productData)
        toast.success('Product added! 🌸')
      }

      onClose()
    } catch (err) {
      toast.error('Failed to save product')
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--color-white)',
          borderRadius: '24px',
          boxShadow: 'var(--shadow-elevated)',
          animation: 'slide-up 0.3s ease-out both',
        }}
      >
        <div className="flex items-center justify-between mb-6">
          <h3
            className="text-xl font-semibold"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-dark)' }}
          >
            {product ? 'Edit Product' : 'Add Product'}
          </h3>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-gray)' }}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Image upload */}
          <div>
            <label className="form-label">Product Image</label>
            <div
              className="relative w-full aspect-video rounded-xl overflow-hidden cursor-pointer"
              style={{
                backgroundColor: 'var(--color-cream)',
                border: '2px dashed var(--color-cream-dark)',
              }}
              onClick={() => document.getElementById('product-image-input').click()}
            >
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center justify-center h-full gap-2">
                  <Upload size={24} style={{ color: 'var(--color-gray-light)' }} />
                  <span className="text-sm" style={{ color: 'var(--color-gray)' }}>
                    Click to upload image
                  </span>
                </div>
              )}
            </div>
            <input
              id="product-image-input"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          {/* Name */}
          <div>
            <label className="form-label" htmlFor="product-name">Name</label>
            <input
              id="product-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
              placeholder="Gold Hoop Earrings"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="form-label" htmlFor="product-category">Category</label>
            <select
              id="product-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="form-input"
              style={{ cursor: 'pointer' }}
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="form-label" htmlFor="product-price">Price (GHS ₵)</label>
            <input
              id="product-price"
              type="number"
              step="0.01"
              min="0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="form-input"
              placeholder="45.00"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="form-label" htmlFor="product-desc">Description</label>
            <textarea
              id="product-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-input"
              rows={3}
              placeholder="Describe this product..."
              style={{ resize: 'vertical' }}
            />
          </div>

          {/* New Arrival toggle */}
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium" style={{ color: 'var(--color-dark-light)' }}>
              Mark as New Arrival 🌸
            </label>
            <input
              type="checkbox"
              checked={isNewArrival}
              onChange={(e) => setIsNewArrival(e.target.checked)}
              className="toggle-switch"
            />
          </div>

          {/* Best seller toggle */}
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium" style={{ color: 'var(--color-dark-light)' }}>
              Show in Best Sellers
            </label>
            <input
              type="checkbox"
              checked={isBestSeller}
              onChange={(e) => setIsBestSeller(e.target.checked)}
              className="toggle-switch"
            />
          </div>

          {/* Availability toggle */}
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium" style={{ color: 'var(--color-dark-light)' }}>
              In stock
            </label>
            <input
              type="checkbox"
              checked={inStock}
              onChange={(e) => setInStock(e.target.checked)}
              className="toggle-switch"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={saving}
            className="btn-primary w-full py-3.5 mt-2"
            style={{ opacity: saving ? 0.7 : 1 }}
          >
            {saving ? 'Saving...' : product ? 'Update Product' : 'Add Product'}
          </button>
        </form>
      </div>
    </div>
  )
}

// =============== ANNOUNCEMENTS TAB ===============
function AnnouncementsTab() {
  const [announcements, setAnnouncements] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  async function fetchAnnouncements() {
    try {
      const all = await getAllAnnouncements()
      setAnnouncements(all)
    } catch {
      toast.error('Failed to load announcements')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchAnnouncements() }, [])

  async function handleAdd(e) {
    e.preventDefault()
    if (!newMessage.trim()) return
    setSaving(true)
    try {
      await addAnnouncement(newMessage.trim())
      toast.success('Announcement created! 📢')
      setNewMessage('')
      fetchAnnouncements()
    } catch {
      toast.error('Failed to create announcement')
    } finally {
      setSaving(false)
    }
  }

  async function handleToggle(ann) {
    try {
      await updateAnnouncement(ann.id, { isActive: !ann.isActive })
      toast.success(ann.isActive ? 'Deactivated' : 'Activated! 📢')
      fetchAnnouncements()
    } catch {
      toast.error('Failed to update')
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this announcement?')) return
    try {
      await deleteAnnouncement(id)
      toast.success('Deleted')
      fetchAnnouncements()
    } catch {
      toast.error('Failed to delete')
    }
  }

  return (
    <div>
      <h2
        className="text-xl font-semibold mb-6"
        style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-dark)' }}
      >
        Announcement Banner
      </h2>

      {/* Add form */}
      <form
        onSubmit={handleAdd}
        className="flex gap-3 mb-8 p-6 rounded-2xl"
        style={{ backgroundColor: 'var(--color-white)', boxShadow: 'var(--shadow-soft)' }}
      >
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="form-input flex-1"
          placeholder='e.g. "🌸 New Arrivals just dropped! Shop now →"'
        />
        <button type="submit" disabled={saving} className="btn-primary whitespace-nowrap">
          {saving ? 'Saving...' : 'Publish'}
        </button>
      </form>

      <p className="text-xs mb-4" style={{ color: 'var(--color-gray-light)' }}>
        Only one announcement can be active at a time. Activating a new one will deactivate the previous.
      </p>

      {/* Announcements list */}
      {loading ? (
        <div className="space-y-3">
          {[...Array(2)].map((_, i) => <div key={i} className="skeleton h-16 w-full" />)}
        </div>
      ) : announcements.length === 0 ? (
        <div
          className="text-center py-12 rounded-2xl"
          style={{ backgroundColor: 'var(--color-white)' }}
        >
          <Megaphone size={40} style={{ color: 'var(--color-rose-light)', margin: '0 auto 12px' }} />
          <p className="text-sm" style={{ color: 'var(--color-gray)' }}>No announcements yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {announcements.map(ann => (
            <div
              key={ann.id}
              className="flex items-center justify-between gap-4 p-4 rounded-xl"
              style={{
                backgroundColor: 'var(--color-white)',
                border: ann.isActive ? '2px solid var(--color-rose)' : '1px solid var(--color-cream-dark)',
              }}
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate" style={{ color: 'var(--color-dark)' }}>
                  {ann.message}
                </p>
                <span
                  className="text-xs font-medium"
                  style={{ color: ann.isActive ? 'var(--color-success)' : 'var(--color-gray-light)' }}
                >
                  {ann.isActive ? '● Active' : '○ Inactive'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={ann.isActive}
                  onChange={() => handleToggle(ann)}
                  className="toggle-switch"
                />
                <button
                  onClick={() => handleDelete(ann.id)}
                  className="p-2 rounded-lg"
                  style={{ background: '#FEE2E2', border: 'none', cursor: 'pointer', color: 'var(--color-danger)' }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// =============== NEW ARRIVALS TAB ===============
function NewArrivalsTab() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  async function fetchProducts() {
    try {
      const all = await getAllProducts()
      setProducts(all)
    } catch {
      toast.error('Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchProducts() }, [])

  async function handleToggle(product) {
    try {
      await toggleNewArrival(product.id, !product.isNewArrival)
      toast.success(
        product.isNewArrival
          ? `Removed "${product.name}" from New Arrivals`
          : `Added "${product.name}" to New Arrivals 🌸`
      )
      fetchProducts()
    } catch {
      toast.error('Failed to update')
    }
  }

  return (
    <div>
      <h2
        className="text-xl font-semibold mb-2"
        style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-dark)' }}
      >
        Manage New Arrivals
      </h2>
      <p className="text-sm mb-6" style={{ color: 'var(--color-gray)' }}>
        Toggle which products appear in the New Arrivals section on the homepage.
      </p>

      {loading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => <div key={i} className="skeleton h-16 w-full" />)}
        </div>
      ) : products.length === 0 ? (
        <div
          className="text-center py-12 rounded-2xl"
          style={{ backgroundColor: 'var(--color-white)' }}
        >
          <Sparkles size={40} style={{ color: 'var(--color-rose-light)', margin: '0 auto 12px' }} />
          <p className="text-sm" style={{ color: 'var(--color-gray)' }}>
            Add products first before managing new arrivals
          </p>
        </div>
      ) : (
        <div
          className="rounded-2xl overflow-hidden"
          style={{ backgroundColor: 'var(--color-white)', boxShadow: 'var(--shadow-soft)' }}
        >
          {products.map((product, i) => (
            <div
              key={product.id}
              className="flex items-center justify-between gap-4 p-4 transition-colors"
              style={{
                borderBottom: i < products.length - 1 ? '1px solid var(--color-cream)' : 'none',
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-cream)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0"
                  style={{ backgroundColor: 'var(--color-cream)' }}
                >
                  {product.imageUrl ? (
                    <img src={product.imageUrl} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-sm">🌸</div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate" style={{ color: 'var(--color-dark)' }}>
                    {product.name}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--color-gray-light)' }}>
                    {product.category} · ₵{product.price}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {product.isNewArrival && (
                  <span className="badge-new text-xs">New 🌸</span>
                )}
                <input
                  type="checkbox"
                  checked={product.isNewArrival || false}
                  onChange={() => handleToggle(product)}
                  className="toggle-switch"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// =============== ORDERS TAB (Placeholder) ===============
function OrdersTab() {
  return (
    <div>
      <h2
        className="text-xl font-semibold mb-6"
        style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-dark)' }}
      >
        Orders & Inquiries
      </h2>
      <div
        className="text-center py-20 rounded-2xl"
        style={{ backgroundColor: 'var(--color-white)', boxShadow: 'var(--shadow-soft)' }}
      >
        <ClipboardList size={56} style={{ color: 'var(--color-rose-light)', margin: '0 auto 16px' }} />
        <h3
          className="text-lg font-semibold mb-2"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-dark)' }}
        >
          Coming Soon ✨
        </h3>
        <p className="text-sm max-w-sm mx-auto" style={{ color: 'var(--color-gray)' }}>
          Order tracking and inquiry management will be available in the next update. For now, all orders are handled via WhatsApp.
        </p>
      </div>
    </div>
  )
}
