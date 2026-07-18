import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, MessageCircle, CreditCard, Gift } from 'lucide-react';
import { CartItem } from '../types';
import { STORE_INFO } from '../data';

interface PaymentConfig {
  accountNumber: string;
  accountName: string;
  bankName: string;
  instructions: string;
}

const getPaymentConfig = (): PaymentConfig => {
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
};

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (index: number) => void;
  onUpdateQuantity: (index: number, quantity: number) => void;
  onClearCart: () => void;
}

export default function Cart({
  isOpen,
  onClose,
  cartItems,
  onRemoveItem,
  onUpdateQuantity,
  onClearCart,
}: CartProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    instagram: '',
    paymentMethod: 'cod', // cod or bank
    giftWrap: false,
    notes: '',
    customReference: '',
  });

  React.useEffect(() => {
    if (isOpen && !formData.customReference) {
      setFormData(prev => ({
        ...prev,
        customReference: 'LBPK-' + Math.floor(100000 + Math.random() * 900000)
      }));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => {
    const itemPrice = item.priceAtSelection || item.product.price;
    return acc + itemPrice * item.quantity;
  }, 0);
  const shippingFee = subtotal > 10000 ? 0 : 250; // Free shipping in PK above 10,000 PKR
  const total = subtotal + shippingFee;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };

  const generateWhatsAppMessage = () => {
    let message = `🕊️ *NEW HEIRLOOM ORDER FROM LITTLE BIRDSS PK* 🕊️\n\n`;
    message += `*Order Reference:* ${formData.customReference.toUpperCase()}\n\n`;
    message += `*Customer Details:*\n`;
    message += `• Name: ${formData.name}\n`;
    message += `• Phone: ${formData.phone}\n`;
    message += `• Address: ${formData.address}, ${formData.city}\n`;
    if (formData.instagram) message += `• Contact Secondary: @${formData.instagram.replace('@', '')}\n`;
    message += `• Preferred Payment: ${formData.paymentMethod === 'cod' ? 'Cash on Delivery (COD)' : 'Preorder Bank/EasyPaisa Transfer'}\n`;
    if (formData.giftWrap) message += `• Gift Wrapping: Yes please! 🎁\n`;
    if (formData.notes) message += `• Notes/Custom Requests: ${formData.notes}\n`;
    
    message += `\n*Ordered Heirloom Items:*\n`;

    cartItems.forEach((item, index) => {
      const itemPrice = item.priceAtSelection || item.product.price;
      message += `${index + 1}. ${item.product.name} x ${item.quantity}\n`;
      message += `   Size: ${item.selectedSize} | Color: ${item.selectedColor.name}\n`;
      message += `   Price: Rs. ${itemPrice.toLocaleString()} each (Total: Rs. ${(itemPrice * item.quantity).toLocaleString()})\n`;
    });

    message += `\n*Billing Summary:*\n`;
    message += `• Subtotal: Rs. ${subtotal.toLocaleString()}\n`;
    message += `• Shipping: ${shippingFee === 0 ? 'FREE Delivery' : `Rs. ${shippingFee.toLocaleString()}`}\n`;
    message += `• Grand Total: Rs. ${total.toLocaleString()}\n\n`;

    if (formData.paymentMethod === 'bank') {
      const payConfig = getPaymentConfig();
      message += `*Preorder Payment Account:*\n`;
      message += `• Account Number: ${payConfig.accountNumber}\n`;
      message += `• Account Name: ${payConfig.accountName}\n`;
      message += `• Service/Bank: ${payConfig.bankName}\n`;
      message += `_(Preorder receipt screenshot is attached below)_\n\n`;
    }

    message += `Thank you! Please verify my custom sizing and confirm availability. ✨`;

    return encodeURIComponent(message);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address || !formData.city) {
      alert('Please fill out all required shipping details.');
      return;
    }

    // Save order record to the WooCommerce log database
    const orderId = formData.customReference.trim().toUpperCase() || ('LBPK-' + Math.floor(100000 + Math.random() * 900000));
    const newOrder = {
      id: orderId,
      customerName: formData.name,
      phone: formData.phone,
      date: new Date().toLocaleDateString(),
      total: total,
      status: 'pending',
      items: cartItems.map(item => `${item.product.name} (${item.selectedSize})`).join(', '),
      syncStatus: 'pending' as 'pending' | 'success' | 'failed',
      wooId: undefined as number | undefined,
      error: undefined as string | undefined
    };

    const existingOrdersStr = localStorage.getItem('little_birdss_woo_orders');
    let existingOrders = [];
    if (existingOrdersStr) {
      try {
        existingOrders = JSON.parse(existingOrdersStr);
      } catch (err) {}
    }
    existingOrders.unshift(newOrder);
    localStorage.setItem('little_birdss_woo_orders', JSON.stringify(existingOrders));

    // Compile WhatsApp Link and trigger in new window
    const waMessage = generateWhatsAppMessage();
    // Use cleaned phone number
    const cleanedWaNumber = STORE_INFO.whatsapp.replace(/[^0-9]/g, '');
    const waUrl = `https://wa.me/${cleanedWaNumber}?text=${waMessage}`;
    
    window.open(waUrl, '_blank');
    setCheckoutStep('success');

    // Sync with live WooCommerce backend if configuration is present
    const configStr = localStorage.getItem('little_birdss_woo_config');
    if (configStr) {
      try {
        const wooConfig = JSON.parse(configStr);
        if (wooConfig.syncOnCheckout && wooConfig.storeUrl && wooConfig.consumerKey && wooConfig.consumerSecret) {
          let formattedUrl = wooConfig.storeUrl.trim();
          if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
            formattedUrl = 'https://' + formattedUrl;
          }
          if (formattedUrl.endsWith('/')) {
            formattedUrl = formattedUrl.slice(0, -1);
          }
          const token = btoa(`${wooConfig.consumerKey}:${wooConfig.consumerSecret}`);
          
          const wooOrderPayload = {
            payment_method: 'cod',
            payment_method_title: 'Cash on Delivery',
            set_paid: false,
            billing: {
              first_name: formData.name.split(' ')[0] || 'Customer',
              last_name: formData.name.split(' ').slice(1).join(' ') || '',
              address_1: formData.address,
              city: formData.city,
              phone: formData.phone,
            },
            shipping: {
              first_name: formData.name.split(' ')[0] || 'Customer',
              last_name: formData.name.split(' ').slice(1).join(' ') || '',
              address_1: formData.address,
              city: formData.city,
            },
            line_items: cartItems.map(item => {
              const isWooItem = item.product.id.startsWith('woo-');
              const productId = isWooItem ? parseInt(item.product.id.replace('woo-', '')) : null;
              
              if (productId) {
                return {
                  product_id: productId,
                  quantity: item.quantity
                };
              } else {
                return {
                  name: `${item.product.name} (${item.selectedSize} / ${item.selectedColor.name})`,
                  quantity: item.quantity,
                  total: (item.product.price * item.quantity).toString()
                };
              }
            }),
            customer_note: `WhatsApp: ${formData.phone}. Instagram: ${formData.instagram}. Custom requests: ${formData.notes}`
          };

          fetch(`${formattedUrl}/wp-json/wc/v3/orders`, {
            method: 'POST',
            headers: {
              'Authorization': `Basic ${token}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(wooOrderPayload),
            mode: 'cors'
          }).then(res => {
            if (res.ok) {
              return res.json();
            }
            throw new Error(`Sync error HTTP ${res.status}`);
          }).then(data => {
            newOrder.syncStatus = 'success';
            newOrder.wooId = data.id;
            const updated = [newOrder, ...existingOrders.slice(1)];
            localStorage.setItem('little_birdss_woo_orders', JSON.stringify(updated));
          }).catch(err => {
            newOrder.syncStatus = 'failed';
            newOrder.error = err.message;
            const updated = [newOrder, ...existingOrders.slice(1)];
            localStorage.setItem('little_birdss_woo_orders', JSON.stringify(updated));
          });
        }
      } catch (err) {}
    }
  };

  const handleFinish = () => {
    onClearCart();
    setCheckoutStep('cart');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#38201E]/55 backdrop-blur-sm flex justify-end">
      
      {/* Background closer */}
      <div className="absolute inset-0 -z-10 cursor-pointer" onClick={onClose} />

      {/* Slide-over Content Container with Natural Tones details */}
      <div className="w-full max-w-md bg-[#FFF8F7] h-full shadow-2xl flex flex-col justify-between animate-fade-in-up duration-300 border-l border-[#F5E1DF]">
        
        {/* Header */}
        <div className="p-6 border-b border-[#F5E1DF] flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <ShoppingBag className="w-5 h-5 text-[#E08B81] stroke-[1.5]" />
            <span className="font-serif text-xl tracking-wide text-[#38201E]">
              {checkoutStep === 'cart' && 'Your Shopping Bag'}
              {checkoutStep === 'checkout' && 'Checkout Details'}
              {checkoutStep === 'success' && 'Order Submitted!'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#8C716F] hover:text-[#38201E] focus:outline-none hover-trigger"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step 1: Shopping Cart Item Listing */}
        {checkoutStep === 'cart' && (
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="p-4 bg-[#FFF0EE] rounded-full text-[#E08B81]">
                  <ShoppingBag className="w-8 h-8 stroke-[1.25]" />
                </div>
                <p className="font-serif text-lg text-[#38201E]">Your bag is currently empty</p>
                <p className="text-xs text-[#8C716F] font-sans max-w-[25ch] mx-auto leading-relaxed">
                  Fill it with beautiful organic hand-embroidered clothing for your little bird.
                </p>
                <button
                  onClick={onClose}
                  className="mt-2 px-6 py-3.5 bg-[#E08B81] hover:bg-[#C9766D] text-white text-xs font-sans tracking-widest uppercase transition-all rounded-full"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {cartItems.map((item, index) => (
                  <div
                    key={`${item.product.id}-${index}`}
                    className="flex items-start justify-between gap-4 pb-6 border-b border-[#F5E1DF]/40 animate-fade-in-up"
                  >
                    {/* Item Image */}
                    <div className="w-20 aspect-[4/5] bg-[#FFF0EE] overflow-hidden shrink-0 border border-[#F5E1DF] rounded-2xl">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Specifications */}
                    <div className="flex-1">
                      <h4 className="font-serif text-sm text-[#38201E] leading-tight mb-1 font-normal">
                        {item.product.name}
                      </h4>
                      <div className="flex flex-wrap items-center gap-1.5 mb-2">
                        <span className="text-[10px] font-sans text-[#E08B81] uppercase tracking-widest font-semibold">
                          {item.selectedSize} / {item.selectedColor.name}
                        </span>
                        <span className="text-[10px] font-sans text-[#6B514F] font-medium bg-[#FFF0EE] px-1.5 py-0.5 rounded border border-[#F5E1DF]/60">
                          Rs. {(item.priceAtSelection || item.product.price).toLocaleString()}
                        </span>
                      </div>

                      <div className="flex items-center space-x-1.5 mt-1.5">
                        <button
                          onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="px-2 py-0.5 border border-[#F5E1DF] text-xs disabled:opacity-35 hover:border-[#E08B81] rounded text-[#38201E] focus:outline-none"
                        >
                          -
                        </button>
                        <span className="font-sans text-xs px-2 text-[#38201E]">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                          className="px-2 py-0.5 border border-[#F5E1DF] text-xs hover:border-[#E08B81] rounded text-[#38201E] focus:outline-none"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Delete item */}
                    <div className="flex flex-col items-end justify-center h-20 shrink-0">
                      <button
                        onClick={() => onRemoveItem(index)}
                        className="p-1.5 text-[#8C716F] hover:text-red-500 transition-colors hover-trigger"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4 stroke-[1.5]" />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Gift wrapping option */}
                <div className="bg-[#FFF0EE]/45 p-4 border border-[#F5E1DF]/50 flex items-start gap-3 rounded-[20px]">
                  <Gift className="w-5 h-5 text-[#F1A499] shrink-0 mt-0.5 stroke-[1.5]" />
                  <div className="flex-1">
                    <label className="flex items-center space-x-2 text-xs font-sans text-[#38201E] font-medium hover:cursor-pointer">
                      <input
                        type="checkbox"
                        name="giftWrap"
                        checked={formData.giftWrap}
                        onChange={handleCheckboxChange}
                        className="rounded border-[#F5E1DF] text-[#F1A499] focus:ring-[#F1A499] accent-[#F1A499]"
                      />
                      <span>Request Heirloom Gift Wrap</span>
                    </label>
                    <p className="text-[10px] text-[#8C716F] font-sans mt-1 leading-relaxed">
                      Woven pinewood box packaging with custom calligraphed gift tags.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 2: Shipping/Checkout Form */}
        {checkoutStep === 'checkout' && (
          <form onSubmit={handlePlaceOrder} className="flex-1 overflow-y-auto p-6 space-y-5 animate-fade-in-up">
            <h3 className="text-xs font-sans uppercase tracking-[0.25em] text-[#E08B81] font-semibold border-b border-[#F5E1DF]/55 pb-2 mb-4">
              Shipping & Delivery Information
            </h3>

            {/* Order Reference Field */}
            <div className="space-y-1.5 bg-[#FFF0EE]/45 border border-[#F5E1DF]/65 p-4 rounded-[22px]">
              <label className="block text-[10px] font-sans uppercase tracking-widest text-[#E08B81] font-bold">
                Order Reference / Match ID <span className="text-[#F1A499]">*</span>
              </label>
              <input
                type="text"
                name="customReference"
                required
                value={formData.customReference}
                onChange={handleInputChange}
                placeholder="e.g. LBPK-12345"
                className="w-full px-4 py-2 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full font-semibold uppercase tracking-wider"
              />
              <p className="text-[10px] text-[#8C716F] font-sans leading-relaxed">
                We've generated a unique design reference for your records. Feel free to customize or provide your previous reference code to match fits. Use this code anytime in the <strong>Track Order</strong> tab!
              </p>
            </div>

            {/* Recipient Name */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                Recipient Name <span className="text-[#F1A499]">*</span>
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g. Ayesha Khan"
                className="w-full px-4 py-2.5 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full"
              />
            </div>

            {/* Phone/WhatsApp */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                WhatsApp Phone <span className="text-[#F1A499]">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="e.g. 03214567890"
                className="w-full px-4 py-2.5 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full"
              />
            </div>

            {/* City Selection (Pakistan specific) */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                City <span className="text-[#F1A499]">*</span>
              </label>
              <select
                name="city"
                required
                value={formData.city}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full cursor-pointer"
              >
                <option value="">Select City</option>
                <option value="Lahore">Lahore</option>
                <option value="Karachi">Karachi</option>
                <option value="Islamabad">Islamabad</option>
                <option value="Rawalpindi">Rawalpindi</option>
                <option value="Faisalabad">Faisalabad</option>
                <option value="Sialkot">Sialkot</option>
                <option value="Peshawar">Peshawar</option>
                <option value="Quetta">Quetta</option>
                <option value="Multan">Multan</option>
                <option value="Gujranwala">Gujranwala</option>
                <option value="Other">Other City (Specify in notes)</option>
              </select>
            </div>

            {/* Complete Address */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                Detailed Delivery Address <span className="text-[#F1A499]">*</span>
              </label>
              <textarea
                name="address"
                required
                rows={2}
                value={formData.address}
                onChange={handleInputChange}
                placeholder="House #, Street #, Sector/Area, Landmark..."
                className="w-full px-4 py-2.5 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 resize-none rounded-[16px]"
              />
            </div>

            {/* Instagram/Contact */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                Instagram / WhatsApp Secondary <span className="text-[#8C716F]/50">(Optional)</span>
              </label>
              <div className="flex">
                <span className="inline-flex items-center px-4 bg-[#FFF0EE] border border-r-0 border-[#F5E1DF] text-xs text-[#6B514F] font-sans font-medium rounded-l-full">
                  @/#
                </span>
                <input
                  type="text"
                  name="instagram"
                  value={formData.instagram}
                  onChange={handleInputChange}
                  placeholder="username or alternate contact"
                  className="w-full px-4 py-2.5 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-r-full"
                />
              </div>
            </div>

            {/* Custom Notes */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                Custom Stitching / Size Requests
              </label>
              <textarea
                name="notes"
                rows={2}
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="e.g. Customize sleeves, request floral embroidered initials, newborn fit..."
                className="w-full px-4 py-2.5 bg-white border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 resize-none rounded-[16px]"
              />
            </div>

            {/* Payment Mode Selection */}
            <div className="space-y-2.5">
              <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold">
                Payment Method
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className={`border p-3 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 rounded-[20px] ${
                  formData.paymentMethod === 'cod'
                    ? 'border-[#E08B81] bg-[#E08B81]/5'
                    : 'border-[#F5E1DF] hover:border-[#E08B81]/60'
                }`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <ShoppingBag className="w-5 h-5 text-[#E08B81] mb-1 stroke-[1.5]" />
                  <span className="text-[10px] font-sans font-medium uppercase text-[#38201E]">COD</span>
                  <span className="text-[9px] font-sans text-[#8C716F] mt-0.5">Cash on Delivery</span>
                </label>

                <label className={`border p-3 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 rounded-[20px] ${
                  formData.paymentMethod === 'bank'
                    ? 'border-[#E08B81] bg-[#E08B81]/5'
                    : 'border-[#F5E1DF] hover:border-[#E08B81]/60'
                }`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bank"
                    checked={formData.paymentMethod === 'bank'}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <CreditCard className="w-5 h-5 text-[#F1A499] mb-1 stroke-[1.5]" />
                  <span className="text-[10px] font-sans font-medium uppercase text-[#38201E]">Bank Transfer</span>
                  <span className="text-[9px] font-sans text-[#8C716F] mt-0.5">Prior Transfer</span>
                </label>
              </div>
              
              {formData.paymentMethod === 'bank' && (
                <div className="mt-4 bg-[#FFF8F7] border border-[#E08B81]/40 rounded-[24px] p-4.5 space-y-3 animate-fade-in-up">
                  <div className="flex items-center gap-2 text-[#E08B81] font-serif font-medium text-xs uppercase tracking-wider">
                    <CreditCard className="w-4 h-4 stroke-[2]" /> Preorder Payment Account
                  </div>
                  <p className="text-[11px] text-[#6B514F] leading-relaxed font-sans">
                    Please transfer the preorder deposit to the boutique account below. After completing, send a screenshot of the receipt on WhatsApp to verify your design order.
                  </p>
                  <div className="bg-white/90 p-4.5 rounded-[18px] border border-[#F5E1DF]/75 space-y-2 text-xs font-sans">
                    <div className="flex justify-between items-center pb-1.5 border-b border-[#F5E1DF]/40">
                      <span className="text-[#8C716F]">Boutique Bank / Service:</span>
                      <span className="font-semibold text-[#38201E]">{getPaymentConfig().bankName}</span>
                    </div>
                    <div className="flex justify-between items-center pb-1.5 border-b border-[#F5E1DF]/40">
                      <span className="text-[#8C716F]">Account Number:</span>
                      <span className="font-mono font-bold text-[#E08B81] tracking-wide bg-[#FFF0EE] px-2.5 py-0.5 rounded-full border border-[#F5E1DF]/40">{getPaymentConfig().accountNumber}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#8C716F]">Account Title:</span>
                      <span className="font-semibold text-[#38201E]">{getPaymentConfig().accountName}</span>
                    </div>
                  </div>
                  <div className="text-[10px] text-[#E08B81] italic flex items-center gap-1.5 font-sans justify-center bg-[#FFF0EE]/50 py-1.5 rounded-xl border border-[#F5E1DF]/30">
                    <span>💡</span> Snap a picture of payment receipt to share on WhatsApp!
                  </div>
                </div>
              )}
            </div>
          </form>
        )}

        {/* Step 3: Success Screen */}
        {checkoutStep === 'success' && (
          <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center text-center space-y-6">
            <div className="p-4 bg-emerald-50 rounded-full text-emerald-600">
              <MessageCircle className="w-10 h-10 fill-current" />
            </div>
            
            <div className="space-y-2">
              <h3 className="font-serif text-2xl text-[#38201E]">Order Template Shared!</h3>
              <p className="text-xs text-[#6B514F] font-sans leading-relaxed max-w-[30ch] mx-auto">
                We have prepared and opened your order summary over **WhatsApp**!
              </p>
            </div>

            <div className="bg-[#FFF0EE] p-4 border border-[#F5E1DF] text-left text-[11px] font-sans text-[#6B514F] space-y-1.5 rounded-[20px]">
              <p className="font-semibold text-[#38201E] uppercase tracking-wider border-b border-[#F5E1DF]/40 pb-1">What Happens Next?</p>
              <p>1. If WhatsApp didn't open, click the button below to retry.</p>
              <p>2. Send the pre-formatted text to our support representative.</p>
              <p>3. We will verify your address & custom stitch notes.</p>
              <p>4. Your package is prepared & shipped via local courier!</p>
            </div>

            <div className="w-full space-y-3 pt-4">
              <button
                onClick={() => {
                  const waMessage = generateWhatsAppMessage();
                  const cleanedWaNumber = STORE_INFO.whatsapp.replace(/[^0-9]/g, '');
                  window.open(`https://wa.me/${cleanedWaNumber}?text=${waMessage}`, '_blank');
                }}
                className="w-full py-3.5 bg-[#E08B81] text-white text-xs tracking-widest uppercase font-semibold hover:bg-[#C9766D] flex items-center justify-center space-x-2 rounded-full shadow-lg shadow-[#E08B81]/15"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.5]" />
                <span>Retry WhatsApp Direct Link</span>
              </button>

              <button
                onClick={handleFinish}
                className="w-full py-3.5 bg-transparent border border-[#F5E1DF] text-[#6B514F] text-xs tracking-widest uppercase hover:bg-black/5 rounded-full"
              >
                Return to Store
              </button>
            </div>
          </div>
        )}

        {/* Footer Billing Area & Actions (Only visible in Cart or Checkout steps) */}
        {checkoutStep !== 'success' && cartItems.length > 0 && (
          <div className="p-6 border-t border-[#F5E1DF] bg-[#FFF0EE]/30 space-y-4">
            
            {/* Real-time Luxury Billing Breakdown */}
            <div className="bg-[#FFF8F7] p-5 rounded-[24px] border border-[#F5E1DF] space-y-3 font-sans text-xs text-[#6B514F]">
              <p className="font-serif text-sm text-[#38201E] font-medium tracking-wide border-b border-[#F5E1DF]/65 pb-1.5">
                Atelier Billing Breakdown
              </p>
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-semibold text-[#38201E]">Rs. {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery (Standard PK)</span>
                <span className="font-semibold text-[#38201E]">
                  {shippingFee === 0 ? (
                    <span className="text-emerald-600 font-medium font-sans">FREE</span>
                  ) : (
                    `Rs. ${shippingFee.toLocaleString()}`
                  )}
                </span>
              </div>
              {formData.giftWrap && (
                <div className="flex justify-between text-xs text-[#E08B81]">
                  <span>🎁 Gift Wrap Packaging</span>
                  <span className="font-medium font-sans">Complimentary</span>
                </div>
              )}
              <div className="h-[1px] bg-[#F5E1DF]/60 my-1" />
              <div className="flex justify-between text-sm font-semibold text-[#38201E]">
                <span>Grand Total</span>
                <span className="text-base text-[#E08B81] font-bold">Rs. {total.toLocaleString()}</span>
              </div>
              {shippingFee > 0 && (
                <p className="text-[10px] text-[#8C716F]/80 text-right leading-none mt-1">
                  Shop Rs. {(10000 - subtotal).toLocaleString()}+ more for FREE shipping!
                </p>
              )}
            </div>

            {/* Navigation / Actions Buttons */}
            {checkoutStep === 'cart' ? (
              <button
                onClick={() => setCheckoutStep('checkout')}
                className="w-full py-4 bg-[#E08B81] hover:bg-[#C9766D] text-white text-xs tracking-widest uppercase font-semibold transition-all duration-300 flex items-center justify-center space-x-2 focus:outline-none hover-trigger rounded-full shadow-lg shadow-[#E08B81]/15"
              >
                <span>Proceed To Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('cart')}
                  className="py-3.5 border border-[#F5E1DF] text-[#6B514F] hover:bg-black/5 text-xs tracking-widest uppercase rounded-full"
                >
                  Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  className="col-span-2 py-3.5 bg-[#E08B81] hover:bg-[#C9766D] text-white text-xs tracking-widest uppercase font-semibold flex items-center justify-center space-x-1.5 hover-trigger rounded-full shadow-lg shadow-[#E08B81]/15"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Stitch & Order</span>
                </button>
              </div>
            )}

            {/* Safety badge */}
            <p className="text-[10px] text-[#8C716F] text-center tracking-wide leading-tight">
              🔒 Cash on Delivery is backed by our hassle-free exchange policy.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
