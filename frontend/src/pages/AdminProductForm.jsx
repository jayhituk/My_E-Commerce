import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import CategorySelector from '../components/admin/CategorySelector';
import OccasionsPicker from '../components/admin/OccasionsPicker';
import ProductOptionsFields from '../components/admin/ProductOptionsFields';
import ProductMediaUpload from '../components/admin/ProductMediaUpload';

const initialForm = {
  title: '',
  description: '',
  price: '',
  discountPrice: '',
  category: '',
  stock: '10',
  occasions: [],
  recipients: '',
  isCustomizable: false,
  extraCharge: '0',
  giftWrapAvailable: true,
  giftWrapCharge: '49',
};

const AdminProductForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { isAdmin } = useAuth();

  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [addingCat, setAddingCat] = useState(false);

  useEffect(() => {
    API.get('/categories')
      .then((res) => {
        const list = Array.isArray(res.data)
          ? res.data
          : res.data.data || res.data.categories || [];
        setCategories(list);
      })
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    if (!isEdit) return;
    API.get(`/products/${id}`)
      .then((res) => {
        const p = res.data.product || res.data.data || res.data;
        setForm({
          title: p.name || p.title || '',
          description: p.description || '',
          price: p.price ?? '',
          discountPrice: p.discountPrice ?? '',
          category: p.category?._id || p.category || '',
          stock: p.stock ?? '10',
          occasions: p.occasions || [],
          recipients: (p.recipients || []).join(', '),
          isCustomizable: Boolean(p.isCustomizable),
          extraCharge: p.customizationOptions?.extraCharge ?? '0',
          giftWrapAvailable: p.giftOptions?.giftWrapAvailable ?? true,
          giftWrapCharge: p.giftOptions?.giftWrapCharge ?? '49',
        });
      })
      .catch(() => setError('Product load nahi ho paya'));
  }, [id, isEdit]);

  const toggleOccasion = (occ) => {
    setForm((prev) => ({
      ...prev,
      occasions: prev.occasions.includes(occ)
        ? prev.occasions.filter((o) => o !== occ)
        : [...prev.occasions, occ],
    }));
  };

  const handleAddCategory = async () => {
    if (!newCategory.trim()) return;
    setAddingCat(true);
    try {
      const res = await API.post('/categories', { name: newCategory.trim() });
      const created = res.data.data || res.data.category || res.data;
      setCategories((prev) => [...prev, created]);
      setForm((prev) => ({ ...prev, category: created._id }));
      setNewCategory('');
    } catch (err) {
      setError(err.response?.data?.message || 'Category add nahi hui');
    } finally {
      setAddingCat(false);
    }
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  setLoading(true);

  try {
    const cleanName = form.title.trim();
    const baseSlug = cleanName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    const autoSlug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;

    const formData = new FormData();
    formData.append('title', cleanName);
    formData.append('name', cleanName);
    // Sirf naye product par unique slug bhejein, edit par purana hi rehne dein
    if (!isEdit) {
      formData.append('slug', autoSlug);
    }
    formData.append('description', form.description);
    formData.append('price', form.price);
    if (form.discountPrice) formData.append('discountPrice', form.discountPrice);
    formData.append('category', form.category);
    formData.append('stock', form.stock);
    formData.append('occasions', JSON.stringify(form.occasions));
    formData.append(
      'recipients',
      JSON.stringify(
        form.recipients
          .split(',')
          .map((r) => r.trim())
          .filter(Boolean)
      )
    );
    formData.append('isCustomizable', String(form.isCustomizable));
    formData.append(
      'customizationOptions',
      JSON.stringify({
        extraCharge: Number(form.extraCharge) || 0,
        allowText: form.isCustomizable,
        allowImageUpload: form.isCustomizable,
      })
    );
    formData.append(
      'giftOptions',
      JSON.stringify({
        giftWrapAvailable: form.giftWrapAvailable,
        giftWrapCharge: Number(form.giftWrapCharge) || 0,
      })
    );

    Array.from(images).forEach((file) => formData.append('images', file));
    Array.from(videos).forEach((file) => formData.append('videos', file));

    if (isEdit) {
      await API.put(`/products/${id}`, formData);
    } else {
      await API.post('/products', formData);
    }

    navigate('/');
  } catch (err) {
    setError(err.response?.data?.message || 'Save failed');
  } finally {
    setLoading(false);
  }
};


  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 py-12 text-center text-gray-600 text-sm">
        Admin not authenticated. Admin Access only.
      </div>
    );
  }

  return (
    
     
    <div className="min-h-screen bg-gray-700 py-8 px-6">
      <div className="bg-[#0b0908] border max-w-2xl mx-auto border-[#e8dec8]/20 text-[#f5f0e6] p-6 sm:p-8 rounded-2xl shadow-xl">


        <h2 className="text-xl font-bold text-blue-200 mb-5">
          {isEdit ? 'Update Product' : 'Add New Product'}
        </h2>

        {error && (
          <p className="text-xs text-red-400 bg-red-950/40 border border-red-800/50 rounded-lg p-2.5 mb-4">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            required
            placeholder="Product Title (e.g., Magic Photo Mug)"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-3 py-2 bg-[#161210] border border-white/15 rounded-lg text-sm text-[#f5f0e6] focus:outline-none focus:border-[#e8dec8]/50"
          />

          <textarea
            rows={3}
            required
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-3 py-2 bg-[#161210] border border-white/15 rounded-lg text-sm text-[#f5f0e6] focus:outline-none focus:border-[#e8dec8]/50"
          />

          <div className="grid grid-cols-3 gap-3">
            <input
              type="number"
              required
              placeholder="Price (₹)"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="px-3 py-2 bg-[#161210] border border-white/15 rounded-lg text-sm text-[#f5f0e6] focus:outline-none focus:border-[#e8dec8]/50"
            />
            <input
              type="number"
              placeholder="Discount Price"
              value={form.discountPrice}
              onChange={(e) =>
                setForm({ ...form, discountPrice: e.target.value })
              }
              className="px-3 py-2 bg-[#161210] border border-white/15 rounded-lg text-sm text-[#f5f0e6] focus:outline-none focus:border-[#e8dec8]/50"
            />
            <input
              type="number"
              required
              placeholder="Stock"
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
              className="px-3 py-2 bg-[#161210] border border-white/15 rounded-lg text-sm text-[#f5f0e6] focus:outline-none focus:border-[#e8dec8]/50"
            />
          </div>

          <CategorySelector
            categories={categories}
            selectedCategory={form.category}
            onSelectCategory={(val) => setForm({ ...form, category: val })}
            newCategory={newCategory}
            setNewCategory={setNewCategory}
            onAddCategory={handleAddCategory}
            addingCat={addingCat}
          />

          <OccasionsPicker
            selectedOccasions={form.occasions}
            onToggleOccasion={toggleOccasion}
          />

          <ProductOptionsFields form={form} setForm={setForm} />

          <ProductMediaUpload
            onImagesChange={setImages}
            onVideosChange={setVideos}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-rose-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-rose-700 disabled:opacity-60 transition cursor-pointer"
          >
            {loading
              ? 'Saving...'
              : isEdit
                ? 'Update Product'
                : 'Create Product'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminProductForm;
