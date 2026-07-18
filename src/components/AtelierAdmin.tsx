import React, { useState, useEffect } from 'react';
import { 
  Database, 
  Settings, 
  Plus, 
  Edit, 
  Trash2, 
  CreditCard, 
  RefreshCw, 
  Check, 
  X, 
  ListOrdered, 
  ShoppingBag,
  Sliders,
  DollarSign,
  Layers,
  Sparkles,
  Tag,
  Undo
} from 'lucide-react';
import { Product, Review } from '../types';
import { PRODUCTS } from '../data';

interface PaymentConfig {
  accountNumber: string;
  accountName: string;
  bankName: string;
  instructions: string;
}

interface AtelierAdminProps {
  onCatalogChange: (newProducts: Product[]) => void;
  products: Product[];
}

export default function AtelierAdmin({ onCatalogChange, products }: AtelierAdminProps) {
  const [activeTab, setActiveTab] = useState<'catalog' | 'payment' | 'orders'>('catalog');
  
  // Catalog Management States
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  
  // Product Form States
  const [formName, setFormName] = useState('');
  const [formPrice, setFormPrice] = useState(0);
  const [formOriginalPrice, setFormOriginalPrice] = useState<number | undefined>(undefined);
  const [formCategory, setFormCategory] = useState('casual-wear');
  const [formSubcategory, setFormSubcategory] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formLongDescription, setFormLongDescription] = useState('');
  const [formImages, setFormImages] = useState<string[]>(['']);
  const [formFeatures, setFormFeatures] = useState<string[]>(['']);
  const [formSizes, setFormSizes] = useState<string[]>(['0-3M', '3-6M', '6-12M', '12-18M', '18-24M', '2-3Y', '3-4Y']);
  const [formSizePrices, setFormSizePrices] = useState<Record<string, number>>({});
  const [formColors, setFormColors] = useState<{ name: string; hex: string }[]>([{ name: 'Blush Pink', hex: '#F1A499' }]);
  const [formInStock, setFormInStock] = useState(true);
  const [formIsNew, setFormIsNew] = useState(false);
  const [formIsBestSeller, setFormIsBestSeller] = useState(false);

  // Payment Config States
  const [payConfig, setPayConfig] = useState<PaymentConfig>(() => {
    const saved = localStorage.getItem('little_birdss_payment_config');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      accountNumber: '03486516904',
      accountName: 'Little Birdss PK',
      bankName: 'EasyPaisa / JazzCash',
      instructions: 'Please send preorder payment to this number and send me a screenshot of it on my WhatsApp to confirm your preorder.',
    };
  });

  // Orders State
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    // Load orders
    const savedOrders = localStorage.getItem('little_birdss_woo_orders');
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (e) {}
    }
  }, []);

  const triggerNotification = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  // Populate form with product data for editing
  const handleStartEdit = (product: Product) => {
    setEditingProduct(product);
    setIsAddingNew(false);
    
    setFormName(product.name);
    setFormPrice(product.price);
    setFormOriginalPrice(product.originalPrice);
    setFormCategory(product.category);
    setFormSubcategory(product.subcategory || '');
    setFormDescription(product.description);
    setFormLongDescription(product.longDescription);
    setFormImages(product.images.length > 0 ? [...product.images] : ['']);
    setFormFeatures(product.features.length > 0 ? [...product.features] : ['']);
    setFormSizes(product.sizes);
    setFormSizePrices(product.sizePrices || {});
    setFormColors(product.colors.length > 0 ? [...product.colors] : [{ name: '', hex: '' }]);
    setFormInStock(product.inStock);
    setFormIsNew(!!product.isNew);
    setFormIsBestSeller(!!product.isBestSeller);
    
    // Scroll to form
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  // Prepare blank form for adding new product
  const handleStartAdd = () => {
    setEditingProduct(null);
    setIsAddingNew(true);
    
    setFormName('');
    setFormPrice(2500);
    setFormOriginalPrice(undefined);
    setFormCategory('casual-wear');
    setFormSubcategory('summer-collection');
    setFormDescription('');
    setFormLongDescription('');
    setFormImages(['https://images.unsplash.com/photo-1621452773781-0f992fd1f5cb?auto=format&fit=crop&q=80&w=600']);
    setFormFeatures(['100% Breathable Organza Cotton Silk lining', 'Fine thread work & hand embellishments', 'Comfortable seams perfect for sensitive skin']);
    setFormSizes(['0-3M', '3-6M', '6-12M', '12-18M', '18-24M', '2-3Y', '3-4Y']);
    setFormSizePrices({});
    setFormColors([{ name: 'Blush Pink', hex: '#F1A499' }, { name: 'Sage Green', hex: '#B5C4B1' }]);
    setFormInStock(true);
    setFormIsNew(true);
    setFormIsBestSeller(false);
  };

  // Save Product Catalog to LocalStorage and Parent State
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || formPrice <= 0) {
      alert('Please fill out Name and valid Price.');
      return;
    }

    // Filter empty image URLs, features, colors
    const cleanImages = formImages.filter(img => img.trim() !== '');
    const cleanFeatures = formFeatures.filter(f => f.trim() !== '');
    const cleanColors = formColors.filter(c => c.name.trim() !== '' && c.hex.trim() !== '');

    const updatedProduct: Product = {
      id: editingProduct ? editingProduct.id : 'custom-' + Date.now(),
      name: formName,
      price: formPrice,
      originalPrice: formOriginalPrice || undefined,
      category: formCategory,
      subcategory: formSubcategory || undefined,
      description: formDescription,
      longDescription: formLongDescription,
      images: cleanImages.length > 0 ? cleanImages : ['https://images.unsplash.com/photo-1621452773781-0f992fd1f5cb?auto=format&fit=crop&q=80&w=600'],
      features: cleanFeatures.length > 0 ? cleanFeatures : ['Premium handcrafting'],
      sizes: formSizes,
      sizePrices: formSizePrices,
      colors: cleanColors.length > 0 ? cleanColors : [{ name: 'Default', hex: '#E08B81' }],
      rating: editingProduct ? editingProduct.rating : 5.0,
      reviewCount: editingProduct ? editingProduct.reviewCount : 1,
      inStock: formInStock,
      isNew: formIsNew,
      isBestSeller: formIsBestSeller
    };

    let updatedList: Product[] = [];
    if (editingProduct) {
      updatedList = products.map(p => p.id === editingProduct.id ? updatedProduct : p);
      triggerNotification('Product updated successfully!');
    } else {
      updatedList = [updatedProduct, ...products];
      triggerNotification('Product added successfully!');
    }

    onCatalogChange(updatedList);
    setEditingProduct(null);
    setIsAddingNew(false);
  };

  // Delete product from list
  const handleDeleteProduct = (productId: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      const updated = products.filter(p => p.id !== productId);
      onCatalogChange(updated);
      triggerNotification('Product deleted successfully.');
    }
  };

  // Restore Catalog to original factory values
  const handleResetCatalog = () => {
    if (confirm('Are you sure you want to reset your catalog? This will delete all custom additions and edits and restore default boutique items.')) {
      onCatalogChange(PRODUCTS);
      localStorage.removeItem('little_birdss_custom_products');
      triggerNotification('Catalog restored to default boutique items!');
      setEditingProduct(null);
      setIsAddingNew(false);
    }
  };

  // Save Preorder Payment Configuration
  const handleSavePaymentConfig = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('little_birdss_payment_config', JSON.stringify(payConfig));
    triggerNotification('Preorder Payment Configuration updated!');
  };

  // Clear checkout orders logs
  const handleClearOrders = () => {
    if (confirm('Are you sure you want to delete your order history logs?')) {
      localStorage.removeItem('little_birdss_woo_orders');
      setOrders([]);
      triggerNotification('Order history cleared.');
    }
  };

  // Form Array Field Helpers
  const handleAddImageField = () => setFormImages([...formImages, '']);
  const handleImageFieldChange = (idx: number, val: string) => {
    const updated = [...formImages];
    updated[idx] = val;
    setFormImages(updated);
  };
  const handleRemoveImageField = (idx: number) => {
    setFormImages(formImages.filter((_, i) => i !== idx));
  };

  const handleAddFeatureField = () => setFormFeatures([...formFeatures, '']);
  const handleFeatureFieldChange = (idx: number, val: string) => {
    const updated = [...formFeatures];
    updated[idx] = val;
    setFormFeatures(updated);
  };
  const handleRemoveFeatureField = (idx: number) => {
    setFormFeatures(formFeatures.filter((_, i) => i !== idx));
  };

  const handleAddColorField = () => setFormColors([...formColors, { name: '', hex: '' }]);
  const handleColorFieldChange = (idx: number, field: 'name' | 'hex', val: string) => {
    const updated = [...formColors];
    updated[idx] = { ...updated[idx], [field]: val };
    setFormColors(updated);
  };
  const handleRemoveColorField = (idx: number) => {
    setFormColors(formColors.filter((_, i) => i !== idx));
  };

  const handleSizePriceChange = (size: string, val: string) => {
    const numericVal = parseFloat(val);
    setFormSizePrices(prev => ({
      ...prev,
      [size]: isNaN(numericVal) ? 0 : numericVal
    }));
  };

  const handleToggleSizeSelection = (size: string) => {
    if (formSizes.includes(size)) {
      setFormSizes(formSizes.filter(s => s !== size));
      // Delete pricing override if removed
      const updatedPrices = { ...formSizePrices };
      delete updatedPrices[size];
      setFormSizePrices(updatedPrices);
    } else {
      setFormSizes([...formSizes, size]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-28 animate-fade-in font-sans">
      
      {/* Page Header */}
      <div className="border-b border-[#F5E1DF] pb-6 mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-[#F1A499] font-bold flex items-center gap-1.5 mb-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#E08B81]" /> Premium Atelier Administration
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#38201E] font-normal tracking-wide">
            Design Atelier Control Panel
          </h1>
          <p className="text-xs text-[#8C716F] mt-1">
            Seamlessly add new collections, manage sizes & custom pricing, update preorder accounts, and view direct orders.
          </p>
        </div>
        
        {/* Success Feedback Popup toast */}
        {successMsg && (
          <div className="bg-[#FFF8F7] border border-emerald-300 text-emerald-800 text-xs px-5 py-3 rounded-2xl flex items-center gap-2 shadow-md animate-bounce">
            <Check className="w-4 h-4 bg-emerald-100 text-emerald-600 rounded-full p-0.5" />
            <span>{successMsg}</span>
          </div>
        )}
      </div>

      {/* Tabs Selector */}
      <div className="flex border-b border-[#F5E1DF]/50 mb-8 overflow-x-auto gap-1">
        <button
          onClick={() => setActiveTab('catalog')}
          className={`px-5 py-3 text-xs tracking-widest uppercase font-semibold flex items-center gap-2 border-b-2 transition-all shrink-0 ${
            activeTab === 'catalog' 
              ? 'border-[#E08B81] text-[#E08B81]' 
              : 'border-transparent text-[#8C716F] hover:text-[#38201E]'
          }`}
        >
          <Database className="w-4 h-4 stroke-[1.5]" />
          <span>Product Catalog ({products.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('payment')}
          className={`px-5 py-3 text-xs tracking-widest uppercase font-semibold flex items-center gap-2 border-b-2 transition-all shrink-0 ${
            activeTab === 'payment' 
              ? 'border-[#E08B81] text-[#E08B81]' 
              : 'border-transparent text-[#8C716F] hover:text-[#38201E]'
          }`}
        >
          <CreditCard className="w-4 h-4 stroke-[1.5]" />
          <span>Preorder Accounts</span>
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-5 py-3 text-xs tracking-widest uppercase font-semibold flex items-center gap-2 border-b-2 transition-all shrink-0 ${
            activeTab === 'orders' 
              ? 'border-[#E08B81] text-[#E08B81]' 
              : 'border-transparent text-[#8C716F] hover:text-[#38201E]'
          }`}
        >
          <ListOrdered className="w-4 h-4 stroke-[1.5]" />
          <span>Order Logs ({orders.length})</span>
        </button>
      </div>

      {/* ======================================= */}
      {/* CATALOG MANAGEMENT TAB */}
      {/* ======================================= */}
      {activeTab === 'catalog' && (
        <div className="space-y-8">
          
          {/* Quick Actions Panel */}
          <div className="bg-[#FFF0EE]/30 border border-[#F5E1DF]/75 rounded-[24px] p-5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-center sm:text-left">
              <h3 className="font-serif text-lg text-[#38201E] font-normal">Catalog Quick Tools</h3>
              <p className="text-xs text-[#8C716F] mt-0.5">Add fresh hand-stitched styles, edit pricing tables, or restore default values.</p>
            </div>
            
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={handleStartAdd}
                className="px-5 py-2.5 bg-[#E08B81] hover:bg-[#C9766D] text-white text-xs font-semibold tracking-wider uppercase rounded-full shadow-md shadow-[#E08B81]/10 flex items-center gap-1.5 transition-all"
              >
                <Plus className="w-4 h-4" /> Add New Style
              </button>
              <button
                onClick={handleResetCatalog}
                className="px-5 py-2.5 bg-transparent border border-[#F5E1DF] hover:bg-black/[0.02] text-[#8C716F] hover:text-[#38201E] text-xs font-semibold tracking-wider uppercase rounded-full flex items-center gap-1.5 transition-all"
              >
                <Undo className="w-4 h-4" /> Factory Reset
              </button>
            </div>
          </div>

          {/* ADD / EDIT PRODUCT FORM */}
          {(isAddingNew || editingProduct) && (
            <form onSubmit={handleSaveProduct} className="bg-white border border-[#F5E1DF] rounded-[32px] p-6 sm:p-8 space-y-6 shadow-xl animate-fade-in-up">
              <div className="border-b border-[#F5E1DF] pb-4 flex justify-between items-center">
                <h2 className="font-serif text-xl text-[#38201E] flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-[#E08B81]" />
                  {isAddingNew ? 'Configure New Heirloom Style' : `Edit Product Settings: ${editingProduct?.name}`}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setIsAddingNew(false);
                    setEditingProduct(null);
                  }}
                  className="p-1.5 text-[#8C716F] hover:text-black hover:bg-black/5 rounded-full transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Grid Fields */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Product Name */}
                <div className="space-y-1.5 col-span-2">
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                    Product Title <span className="text-[#F1A499]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Lavender Blossom Organza Kurta Set"
                    className="w-full px-4.5 py-3 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none rounded-xl focus:ring-1 focus:ring-[#E08B81]/20"
                  />
                </div>

                {/* Base Price */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                    Base Price (PKR) <span className="text-[#F1A499]">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-[#8C716F] font-medium">Rs.</span>
                    <input
                      type="number"
                      required
                      min={1}
                      value={formPrice}
                      onChange={(e) => setFormPrice(parseInt(e.target.value) || 0)}
                      className="w-full pl-11 pr-4 py-3 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none rounded-xl"
                    />
                  </div>
                </div>

                {/* Original Price */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                    Compare-At Original Price (Optional)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-[#8C716F] font-medium">Rs.</span>
                    <input
                      type="number"
                      value={formOriginalPrice || ''}
                      onChange={(e) => setFormOriginalPrice(e.target.value ? parseInt(e.target.value) : undefined)}
                      placeholder="e.g. 4500 (creates sale display)"
                      className="w-full pl-11 pr-4 py-3 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none rounded-xl"
                    />
                  </div>
                </div>

                {/* Category Selection */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                    Primary Category
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-4.5 py-3 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none rounded-xl cursor-pointer"
                  >
                    <option value="casual-wear">Casual Wear</option>
                    <option value="festive">Festive Wear</option>
                    <option value="wedding">Wedding & Festive</option>
                  </select>
                </div>

                {/* Subcategory */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                    Subcategory (Season/Type)
                  </label>
                  <select
                    value={formSubcategory}
                    onChange={(e) => setFormSubcategory(e.target.value)}
                    className="w-full px-4.5 py-3 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none rounded-xl cursor-pointer"
                  >
                    <option value="">None (No Subcategory)</option>
                    <option value="summer-collection">Summer Collection</option>
                    <option value="winter-collection">Winter Collection</option>
                    <option value="formal">Formal</option>
                    <option value="semi-formal">Semi Formal</option>
                    <option value="partywear">Partywear</option>
                  </select>
                </div>

                {/* Short Description */}
                <div className="space-y-1.5 col-span-3">
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                    Snippet Description (Shows in Product Card list)
                  </label>
                  <input
                    type="text"
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="e.g. Gorgeous lavender organza shirt with pure hand embellishments and cotton trousers."
                    className="w-full px-4.5 py-3 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none rounded-xl"
                  />
                </div>

                {/* Detailed Narrative */}
                <div className="space-y-1.5 col-span-3">
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                    Detailed Narrative / Product Info
                  </label>
                  <textarea
                    rows={3}
                    value={formLongDescription}
                    onChange={(e) => setFormLongDescription(e.target.value)}
                    placeholder="Provide details about texture, embroidery work, fit, lining layers, and suitability for occasions..."
                    className="w-full px-4.5 py-3 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none resize-none rounded-xl"
                  />
                </div>
              </div>

              {/* Dynamic Size Price Table Override Section (CRITICAL USER REQUEST) */}
              <div className="bg-[#FFF8F7] border border-[#F1A499]/50 rounded-[24px] p-5.5 space-y-4">
                <div>
                  <h4 className="font-serif text-sm font-medium text-[#38201E] flex items-center gap-1.5">
                    <Tag className="w-4 h-4 text-[#E08B81]" /> Size Selection & Price Configuration
                  </h4>
                  <p className="text-[11px] text-[#8C716F] mt-0.5 leading-relaxed">
                    Check the sizes you wish to offer. **Set custom prices for each size below.** If a size-specific price is blank or 0, it automatically defaults to the Base Price (Rs. {formPrice.toLocaleString()}).
                  </p>
                </div>

                {/* Sizes checkboxes */}
                <div className="flex flex-wrap gap-2 pt-1 border-b border-[#F5E1DF]/50 pb-4.5">
                  {['0-3M', '3-6M', '6-12M', '12-18M', '18-24M', '2-3Y', '3-4Y', '4-5Y', '5-6Y', '7-8Y', '9-10Y', 'One Size'].map((size) => {
                    const isSelected = formSizes.includes(size);
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => handleToggleSizeSelection(size)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold font-sans transition-all border ${
                          isSelected 
                            ? 'bg-[#E08B81] text-white border-[#E08B81]' 
                            : 'bg-white text-[#8C716F] border-[#F5E1DF]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {/* Size prices overrides inputs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4.5">
                  {formSizes.map((size) => (
                    <div key={size} className="bg-white p-3 rounded-xl border border-[#F5E1DF] space-y-1 flex flex-col justify-between">
                      <span className="text-[11px] font-sans text-[#38201E] font-semibold">{size} Price</span>
                      <div className="relative mt-1">
                        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-[#8C716F]">Rs.</span>
                        <input
                          type="number"
                          placeholder={`${formPrice}`}
                          value={formSizePrices[size] || ''}
                          onChange={(e) => handleSizePriceChange(size, e.target.value)}
                          className="w-full pl-7 pr-1 py-1.5 text-xs font-mono font-medium outline-none border-b border-[#F5E1DF] focus:border-[#E08B81] text-[#38201E]"
                        />
                      </div>
                      <span className="text-[9px] text-[#8C716F]/75 mt-1 leading-none italic block">
                        {formSizePrices[size] > 0 ? 'Custom Price Active' : 'Uses Base Price'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Product Status Tags */}
              <div className="p-4.5 bg-[#FFF0EE]/30 border border-[#F5E1DF]/50 rounded-[20px] grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="flex items-center space-x-2.5 text-xs text-[#38201E] font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formInStock}
                    onChange={(e) => setFormInStock(e.target.checked)}
                    className="rounded border-[#F5E1DF] text-[#E08B81] focus:ring-[#E08B81] accent-[#E08B81]"
                  />
                  <span>Product is in Stock</span>
                </label>
                <label className="flex items-center space-x-2.5 text-xs text-[#38201E] font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsNew}
                    onChange={(e) => setFormIsNew(e.target.checked)}
                    className="rounded border-[#F5E1DF] text-[#E08B81] focus:ring-[#E08B81] accent-[#E08B81]"
                  />
                  <span>Tag as "New Arrival"</span>
                </label>
                <label className="flex items-center space-x-2.5 text-xs text-[#38201E] font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsBestSeller}
                    onChange={(e) => setFormIsBestSeller(e.target.checked)}
                    className="rounded border-[#F5E1DF] text-[#E08B81] focus:ring-[#E08B81] accent-[#E08B81]"
                  />
                  <span>Tag as "Best Seller"</span>
                </label>
              </div>

              {/* MULTIPLE IMAGE URLS */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                    Product Image URLs (Provide high-quality landscape or portrait URLs)
                  </label>
                  <button
                    type="button"
                    onClick={handleAddImageField}
                    className="text-[10px] font-sans tracking-wider text-[#E08B81] hover:text-[#C9766D] font-semibold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Another Image
                  </button>
                </div>
                
                <div className="space-y-2.5">
                  {formImages.map((img, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <span className="text-[10px] font-mono text-[#8C716F] shrink-0">#{idx + 1}</span>
                      <input
                        type="url"
                        value={img}
                        onChange={(e) => handleImageFieldChange(idx, e.target.value)}
                        placeholder="https://images.unsplash.com/photo-..."
                        className="w-full px-4 py-2 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none rounded-xl"
                      />
                      {formImages.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveImageField(idx)}
                          className="p-2 text-red-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* COLORS MULTI-FIELD */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                    Available Palette Colors
                  </label>
                  <button
                    type="button"
                    onClick={handleAddColorField}
                    className="text-[10px] font-sans tracking-wider text-[#E08B81] hover:text-[#C9766D] font-semibold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Color Option
                  </button>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {formColors.map((col, idx) => (
                    <div key={idx} className="flex gap-2 items-center bg-[#FFF8F7] p-2.5 rounded-xl border border-[#F5E1DF]/50">
                      <input
                        type="text"
                        value={col.name}
                        onChange={(e) => handleColorFieldChange(idx, 'name', e.target.value)}
                        placeholder="Color Name (e.g. Sage)"
                        className="w-1/2 px-3 py-1.5 bg-white border border-[#F5E1DF] text-xs font-sans outline-none rounded-lg"
                      />
                      <input
                        type="color"
                        value={col.hex}
                        onChange={(e) => handleColorFieldChange(idx, 'hex', e.target.value)}
                        className="w-12 h-8 rounded cursor-pointer border border-[#F5E1DF]"
                      />
                      <input
                        type="text"
                        value={col.hex}
                        onChange={(e) => handleColorFieldChange(idx, 'hex', e.target.value)}
                        placeholder="#HEX"
                        className="w-1/4 px-2 py-1.5 bg-white border border-[#F5E1DF] text-xs font-mono outline-none rounded-lg"
                      />
                      {formColors.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveColorField(idx)}
                          className="p-1.5 text-red-400 hover:text-red-600 rounded"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* FEATURES (bullet highlights) */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                    Premium Features & Fabric Notes (Bullet points)
                  </label>
                  <button
                    type="button"
                    onClick={handleAddFeatureField}
                    className="text-[10px] font-sans tracking-wider text-[#E08B81] hover:text-[#C9766D] font-semibold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Feature Highlight
                  </button>
                </div>
                
                <div className="space-y-2.5">
                  {formFeatures.map((feat, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <input
                        type="text"
                        value={feat}
                        onChange={(e) => handleFeatureFieldChange(idx, e.target.value)}
                        placeholder="e.g. Pure premium soft linen trousers with lace border details"
                        className="w-full px-4 py-2 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none rounded-xl"
                      />
                      {formFeatures.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveFeatureField(idx)}
                          className="p-2 text-red-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Form Submission Actions */}
              <div className="pt-4 border-t border-[#F5E1DF]/60 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddingNew(false);
                    setEditingProduct(null);
                  }}
                  className="px-6 py-3 bg-transparent border border-[#F5E1DF] text-xs font-sans font-semibold text-[#8C716F] hover:text-[#38201E] tracking-widest uppercase rounded-full transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 bg-[#E08B81] hover:bg-[#C9766D] text-white text-xs font-sans font-semibold tracking-widest uppercase rounded-full shadow-lg shadow-[#E08B81]/15 transition-all"
                >
                  Confirm Style Update
                </button>
              </div>

            </form>
          )}

          {/* CATALOG ITEMS LIST */}
          <div className="bg-white border border-[#F5E1DF] rounded-[32px] overflow-hidden shadow-sm">
            <div className="px-6 py-5 bg-[#FFF8F7] border-b border-[#F5E1DF] flex justify-between items-center">
              <h3 className="font-serif text-lg text-[#38201E] font-medium">Atelier Catalog Directory</h3>
              <span className="text-[10px] font-sans font-semibold uppercase bg-[#E08B81]/10 text-[#E08B81] px-3 py-1 rounded-full border border-[#F5E1DF]">
                {products.length} Designs Active
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse font-sans text-xs">
                <thead>
                  <tr className="border-b border-[#F5E1DF] text-[#38201E] font-semibold bg-[#FFF8F7]/50">
                    <th className="p-4 tracking-wider">Product Info</th>
                    <th className="p-4 tracking-wider">Base Price</th>
                    <th className="p-4 tracking-wider">Category / Sub</th>
                    <th className="p-4 tracking-wider">Size Overrides</th>
                    <th className="p-4 tracking-wider">In Stock</th>
                    <th className="p-4 tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5E1DF]/40 text-[#6B514F]">
                  {products.map((p) => {
                    const customPricesCount = p.sizePrices ? Object.values(p.sizePrices).filter(v => v > 0).length : 0;
                    return (
                      <tr key={p.id} className="hover:bg-[#FFF0EE]/10 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.images[0]}
                              alt={p.name}
                              className="w-11 h-14 object-cover rounded-lg border border-[#F5E1DF]"
                            />
                            <div className="space-y-0.5">
                              <h4 className="font-serif text-sm text-[#38201E] font-normal tracking-wide">{p.name}</h4>
                              <div className="flex items-center gap-1.5">
                                {p.isNew && <span className="text-[8px] bg-[#E08B81] text-white px-1.5 py-0.5 rounded uppercase font-semibold">New</span>}
                                {p.isBestSeller && <span className="text-[8px] bg-[#F1A499] text-white px-1.5 py-0.5 rounded uppercase font-semibold">Best</span>}
                                <span className="text-[9px] text-[#8C716F] font-mono">{p.id}</span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 font-mono text-xs font-semibold text-[#38201E]">
                          Rs. {p.price.toLocaleString()}
                        </td>
                        <td className="p-4">
                          <div className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-wider text-[#38201E] font-semibold">
                              {p.category === 'casual-wear' ? 'Casual Wear' : p.category === 'festive' ? 'Festive Wear' : 'Wedding Wear'}
                            </span>
                            <span className="text-[10px] text-[#8C716F]">
                              {p.subcategory ? p.subcategory.replace('-', ' ') : 'no subcategory'}
                            </span>
                          </div>
                        </td>
                        <td className="p-4">
                          {customPricesCount > 0 ? (
                            <span className="text-[10px] font-sans font-semibold text-[#E08B81] bg-[#FFF0EE] px-2.5 py-0.5 rounded-full border border-[#F5E1DF]/60">
                              {customPricesCount} Size Overrides Active
                            </span>
                          ) : (
                            <span className="text-[10px] font-sans text-[#8C716F] bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100">
                              Standard Base Pricing
                            </span>
                          )}
                        </td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-[9px] uppercase tracking-wider font-semibold ${
                            p.inStock ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-red-50 text-red-700 border border-red-100'
                          }`}>
                            {p.inStock ? 'In Stock' : 'Out of Stock'}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex justify-end gap-1.5">
                            <button
                              onClick={() => handleStartEdit(p)}
                              className="p-1.5 text-gray-500 hover:text-[#E08B81] hover:bg-[#FFF0EE]/45 rounded-lg transition-all"
                              title="Edit product"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-1.5 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                              title="Delete product"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* ======================================= */}
      {/* PREORDER BANK SETTINGS TAB (USER REQUEST) */}
      {/* ======================================= */}
      {activeTab === 'payment' && (
        <form onSubmit={handleSavePaymentConfig} className="bg-white border border-[#F5E1DF] rounded-[32px] p-6 sm:p-8 space-y-6 shadow-sm animate-fade-in-up max-w-2xl mx-auto">
          <div className="border-b border-[#F5E1DF]/75 pb-4.5">
            <h3 className="font-serif text-xl text-[#38201E] font-normal flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#E08B81]" /> Preorder Bank Transfer Account
            </h3>
            <p className="text-xs text-[#8C716F] mt-1 leading-relaxed">
              Define the payment collection details for client manual preorders. When bank transfer is selected during checkout, this account will be featured, directing preorder payments and WhatsApp screenshot verification.
            </p>
          </div>

          <div className="space-y-4">
            {/* Account Bank Service */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                Bank / Mobile Wallet Service Name <span className="text-[#F1A499]">*</span>
              </label>
              <input
                type="text"
                required
                value={payConfig.bankName}
                onChange={(e) => setPayConfig({ ...payConfig, bankName: e.target.value })}
                placeholder="e.g. EasyPaisa / JazzCash"
                className="w-full px-4.5 py-3 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none rounded-xl focus:ring-1 focus:ring-[#E08B81]/20"
              />
            </div>

            {/* Account Number */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                Boutique Account / Phone Number <span className="text-[#F1A499]">*</span>
              </label>
              <input
                type="text"
                required
                value={payConfig.accountNumber}
                onChange={(e) => setPayConfig({ ...payConfig, accountNumber: e.target.value })}
                placeholder="e.g. 03486516904"
                className="w-full px-4.5 py-3 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none rounded-xl focus:ring-1 focus:ring-[#E08B81]/20 font-mono tracking-wider"
              />
            </div>

            {/* Account Title */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                Account Owner Title <span className="text-[#F1A499]">*</span>
              </label>
              <input
                type="text"
                required
                value={payConfig.accountName}
                onChange={(e) => setPayConfig({ ...payConfig, accountName: e.target.value })}
                placeholder="e.g. Little Birdss PK / Hassan Ali"
                className="w-full px-4.5 py-3 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none rounded-xl focus:ring-1 focus:ring-[#E08B81]/20"
              />
            </div>

            {/* Instructions */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                Checkout Prepayment Guidance Notes
              </label>
              <textarea
                rows={3}
                value={payConfig.instructions}
                onChange={(e) => setPayConfig({ ...payConfig, instructions: e.target.value })}
                placeholder="Guidance text for clients after checkout selection..."
                className="w-full px-4.5 py-3 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none resize-none rounded-xl"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#F5E1DF]/60 flex justify-end">
            <button
              type="submit"
              className="px-8 py-3 bg-[#E08B81] hover:bg-[#C9766D] text-white text-xs font-sans font-semibold tracking-widest uppercase rounded-full shadow-lg shadow-[#E08B81]/15 transition-all"
            >
              Save Account Settings
            </button>
          </div>
        </form>
      )}

      {/* ======================================= */}
      {/* ORDER HISTORY LOGS TAB */}
      {/* ======================================= */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div className="bg-[#FFF0EE]/30 border border-[#F5E1DF]/75 rounded-[24px] p-5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-center sm:text-left">
              <h3 className="font-serif text-lg text-[#38201E] font-normal">Historical Order Registry</h3>
              <p className="text-xs text-[#8C716F] mt-0.5">Logs of orders processed through checkout. Total amounts are calculated upon designer confirmation.</p>
            </div>
            
            {orders.length > 0 && (
              <button
                onClick={handleClearOrders}
                className="px-5 py-2.5 bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 text-xs font-semibold tracking-wider uppercase rounded-full flex items-center gap-1.5 transition-all"
              >
                <Trash2 className="w-4 h-4" /> Clear History
              </button>
            )}
          </div>

          {orders.length === 0 ? (
            <div className="bg-white border border-[#F5E1DF] rounded-[32px] py-16 text-center space-y-3.5 shadow-sm max-w-md mx-auto">
              <div className="p-4.5 bg-[#FFF0EE] rounded-full text-[#E08B81] inline-block">
                <ShoppingBag className="w-8 h-8 stroke-[1.25]" />
              </div>
              <p className="font-serif text-lg text-[#38201E]">No orders placed yet</p>
              <p className="text-xs text-[#8C716F] font-sans max-w-[28ch] mx-auto leading-relaxed">
                When clients finalize their shopping bag checkout and click "Stitch & Order", their logs will record here.
              </p>
            </div>
          ) : (
            <div className="bg-white border border-[#F5E1DF] rounded-[32px] overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-sans text-xs">
                  <thead>
                    <tr className="border-b border-[#F5E1DF] text-[#38201E] font-semibold bg-[#FFF8F7] p-4">
                      <th className="p-4 tracking-wider">Order ID</th>
                      <th className="p-4 tracking-wider">Client Name</th>
                      <th className="p-4 tracking-wider">Order Date</th>
                      <th className="p-4 tracking-wider">Requested Items</th>
                      <th className="p-4 tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F5E1DF]/40 text-[#6B514F]">
                    {orders.map((o) => (
                      <tr key={o.id} className="hover:bg-[#FFF0EE]/5 transition-colors">
                        <td className="p-4 font-mono font-bold text-[#E08B81]">{o.id}</td>
                        <td className="p-4 font-semibold text-[#38201E]">{o.customerName}</td>
                        <td className="p-4">{o.date}</td>
                        <td className="p-4 max-w-xs truncate" title={o.items}>{o.items}</td>
                        <td className="p-4">
                          <span className="px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-wider font-semibold bg-[#FFF0EE] text-[#E08B81] border border-[#F5E1DF]/60">
                            Sent to WA
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
