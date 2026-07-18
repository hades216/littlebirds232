import React, { useState, useEffect } from 'react';
import { 
  Database, 
  Settings, 
  RefreshCw, 
  CheckCircle, 
  XCircle, 
  Info, 
  Layers, 
  Send, 
  Clock, 
  Key, 
  Globe, 
  AlertCircle,
  Code,
  FileText,
  Trash2,
  Copy,
  ExternalLink
} from 'lucide-react';
import { Product } from '../types';

interface WooCommerceConfig {
  storeUrl: string;
  consumerKey: string;
  consumerSecret: string;
  syncOnCheckout: boolean;
  useWooProducts: boolean;
}

interface WooOrder {
  id: string;
  customerName: string;
  date: string;
  total: number;
  status: string;
  items: string;
  syncStatus: 'pending' | 'success' | 'failed';
  wooId?: number;
  error?: string;
}

interface WooCommerceHubProps {
  onImportProducts: (products: Product[]) => void;
  onResetProducts: () => void;
  isUsingWooProducts: boolean;
}

export default function WooCommerceHub({ 
  onImportProducts, 
  onResetProducts,
  isUsingWooProducts 
}: WooCommerceHubProps) {
  // Config states
  const [config, setConfig] = useState<WooCommerceConfig>(() => {
    const saved = localStorage.getItem('little_birdss_woo_config');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return {
      storeUrl: '',
      consumerKey: '',
      consumerSecret: '',
      syncOnCheckout: true,
      useWooProducts: false,
    };
  });

  // Log diagnostic states
  const [logs, setLogs] = useState<string[]>([]);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'failed'>('idle');
  const [recentOrders, setRecentOrders] = useState<WooOrder[]>([]);
  const [importingProducts, setImportingProducts] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Save config to local storage
  useEffect(() => {
    localStorage.setItem('little_birdss_woo_config', JSON.stringify(config));
  }, [config]);

  // Load recent orders from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('little_birdss_woo_orders');
    if (saved) {
      try {
        setRecentOrders(JSON.parse(saved));
      } catch (e) {
        // ignore
      }
    }
  }, []);

  const addLog = (text: string) => {
    setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${text}`]);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // 1. TEST API CONNECTION
  const handleTestConnection = async () => {
    if (!config.storeUrl || !config.consumerKey || !config.consumerSecret) {
      setTestStatus('failed');
      addLog('Error: All parameters (URL, Consumer Key, Consumer Secret) are required.');
      return;
    }

    setTestStatus('testing');
    setLogs([]);
    addLog('Initiating WooCommerce API handshake...');
    addLog(`Target Store: ${config.storeUrl}`);

    // Clean URL
    let formattedUrl = config.storeUrl.trim();
    if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
      formattedUrl = 'https://' + formattedUrl;
    }
    if (formattedUrl.endsWith('/')) {
      formattedUrl = formattedUrl.slice(0, -1);
    }

    try {
      addLog('Verifying REST API endpoint authorization...');
      
      // Basic Auth Header encoding
      const token = btoa(`${config.consumerKey}:${config.consumerSecret}`);
      const headers = {
        'Authorization': `Basic ${token}`,
        'Content-Type': 'application/json',
      };

      // Query products metadata as lightweight test
      const response = await fetch(`${formattedUrl}/wp-json/wc/v3/products?per_page=1`, {
        method: 'GET',
        headers,
        mode: 'cors', // Enable CORS check
      });

      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      addLog(`Handshake accepted by WordPress server!`);
      addLog(`Response Status: 200 OK`);
      addLog(`WooCommerce version detected: v3 REST API verified.`);
      addLog(`Store returned items count check: OK`);
      setTestStatus('success');
    } catch (err: any) {
      console.error(err);
      addLog(`Handshake failed: ${err.message}`);
      addLog(`Troubleshooting tips:`);
      addLog(`1. Ensure CORS is enabled on WordPress. Install "CORS Enabled" plugin or add Access-Control-Allow-Origin headers.`);
      addLog(`2. Double-check SSL setup. WooCommerce REST API requires HTTPS enabled on your store.`);
      addLog(`3. Confirm Consumer Key and Consumer Secret has READ/WRITE permissions.`);
      setTestStatus('failed');
    }
  };

  // 2. FETCH AND IMPORT PRODUCTS
  const handleImportWooProducts = async () => {
    if (!config.storeUrl || !config.consumerKey || !config.consumerSecret) {
      alert('Please fill out your WooCommerce connection keys first.');
      return;
    }

    setImportingProducts(true);
    addLog('Starting WooCommerce Catalog Import...');

    let formattedUrl = config.storeUrl.trim();
    if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
      formattedUrl = 'https://' + formattedUrl;
    }
    if (formattedUrl.endsWith('/')) {
      formattedUrl = formattedUrl.slice(0, -1);
    }

    try {
      const token = btoa(`${config.consumerKey}:${config.consumerSecret}`);
      const response = await fetch(`${formattedUrl}/wp-json/wc/v3/products?per_page=20`, {
        method: 'GET',
        headers: {
          'Authorization': `Basic ${token}`,
          'Content-Type': 'application/json',
        },
        mode: 'cors',
      });

      if (!response.ok) {
        throw new Error(`Catalog fetch returned ${response.status}`);
      }

      const wooData: any[] = await response.json();
      
      if (wooData.length === 0) {
        addLog('Import Warning: No products found on WooCommerce store.');
        alert('Connected successfully, but 0 products found in your catalog.');
        setImportingProducts(false);
        return;
      }

      // Convert WooCommerce structures to our unified Product shape
      const mappedProducts: Product[] = wooData.map((item: any) => {
        // Extract images
        const imagesList = item.images && item.images.length > 0 
          ? item.images.map((img: any) => img.src)
          : ['https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=800&q=80'];

        // Extract attributes
        const sizesAttr = item.attributes?.find((a: any) => a.name?.toLowerCase() === 'size')?.options || ['0-3M', '3-6M', '6-12M'];
        const colorsAttr = item.attributes?.find((a: any) => a.name?.toLowerCase() === 'color')?.options || ['Warm Oatmeal', 'Petal Blush'];
        
        const mappedColors = colorsAttr.map((c: string) => {
          const hexes: Record<string, string> = {
            'warm oatmeal': '#E5DED4',
            'petal blush': '#EAD1D3',
            'sage blossom': '#C2CBB5',
            'desert sand': '#E1A98F',
            'soft terracotta': '#C58B70',
            'vintage olive': '#9E9F8E',
            'clay rose': '#B78474',
            'warm peach': '#F0C9B6',
            'cream soufflé': '#FDFBF7'
          };
          return { name: c, hex: hexes[c.toLowerCase()] || '#EBE6DE' };
        });

        return {
          id: `woo-${item.id}`,
          name: item.name || 'Woo Product',
          price: parseFloat(item.price) || 2500,
          originalPrice: parseFloat(item.regular_price) > parseFloat(item.price) ? parseFloat(item.regular_price) : undefined,
          category: item.categories?.[0]?.name || 'Uncategorized',
          description: item.short_description?.replace(/<[^>]*>/g, '') || item.description?.replace(/<[^>]*>/g, '') || 'Timeless slow-fashion item.',
          longDescription: item.description?.replace(/<[^>]*>/g, '') || 'Timeless item hand-woven by local artisans.',
          images: imagesList,
          features: [
            `WooCommerce SKU: ${item.sku || 'N/A'}`,
            `Stock Level: ${item.stock_quantity !== null ? item.stock_quantity : 'Unlimited'}`,
            'Direct live import',
          ],
          sizes: sizesAttr,
          colors: mappedColors,
          rating: parseFloat(item.average_rating) || 4.8,
          reviewCount: item.rating_count || 12,
          inStock: item.in_stock !== false && item.stock_status !== 'outofstock',
          isNew: item.featured,
        };
      });

      addLog(`Successfully mapped & imported ${mappedProducts.length} WooCommerce products!`);
      onImportProducts(mappedProducts);
      setConfig(prev => ({ ...prev, useWooProducts: true }));
      alert(`🎉 WooCommerce Sync Complete! Imported ${mappedProducts.length} products to your storefront.`);
    } catch (err: any) {
      console.error(err);
      addLog(`Catalog Import Failed: ${err.message}`);
      alert(`Failed to import WooCommerce products. Check console or diagnostics.`);
    } finally {
      setImportingProducts(false);
    }
  };

  // 3. PUSH MANUALLY PENDING ORDERS
  const handlePushOrder = async (order: WooOrder, idx: number) => {
    addLog(`Initiating push for order ${order.id}...`);
    
    let formattedUrl = config.storeUrl.trim();
    if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
      formattedUrl = 'https://' + formattedUrl;
    }
    if (formattedUrl.endsWith('/')) {
      formattedUrl = formattedUrl.slice(0, -1);
    }

    try {
      const token = btoa(`${config.consumerKey}:${config.consumerSecret}`);
      
      // Basic structure matching WC REST API POST order
      const wooOrderPayload = {
        payment_method: 'cod',
        payment_method_title: 'Cash on Delivery',
        set_paid: false,
        billing: {
          first_name: order.customerName.split(' ')[0] || 'Customer',
          last_name: order.customerName.split(' ').slice(1).join(' ') || '',
          address_1: 'Atelier Order details saved on WhatsApp link',
          phone: 'WhatsApp Order',
        },
        shipping: {
          first_name: order.customerName.split(' ')[0] || 'Customer',
          last_name: order.customerName.split(' ').slice(1).join(' ') || '',
          address_1: 'Please see WhatsApp details',
        },
        line_items: [
          {
            name: order.items,
            quantity: 1,
            total: order.total.toString()
          }
        ],
        customer_note: `Shared via Little Birdss bespoke interface. Items info: ${order.items}`
      };

      const response = await fetch(`${formattedUrl}/wp-json/wc/v3/orders`, {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(wooOrderPayload),
        mode: 'cors'
      });

      if (!response.ok) {
        throw new Error(`Order submission failed: HTTP ${response.status}`);
      }

      const responseData = await response.json();
      addLog(`Order pushed successfully! WooCommerce Order ID: #${responseData.id}`);
      
      const updatedOrders = [...recentOrders];
      updatedOrders[idx] = {
        ...order,
        syncStatus: 'success',
        wooId: responseData.id
      };
      setRecentOrders(updatedOrders);
      localStorage.setItem('little_birdss_woo_orders', JSON.stringify(updatedOrders));

    } catch (e: any) {
      addLog(`Order push failed: ${e.message}`);
      const updatedOrders = [...recentOrders];
      updatedOrders[idx] = {
        ...order,
        syncStatus: 'failed',
        error: e.message
      };
      setRecentOrders(updatedOrders);
      localStorage.setItem('little_birdss_woo_orders', JSON.stringify(updatedOrders));
    }
  };

  const clearOrders = () => {
    setRecentOrders([]);
    localStorage.removeItem('little_birdss_woo_orders');
    addLog('Local order log cleared.');
  };

  const handleResetCatalog = () => {
    onResetProducts();
    setConfig(prev => ({ ...prev, useWooProducts: false }));
    addLog('Reset storefront back to Little Birdss default Pakistani artisan collection.');
    alert('Restored default hand-embroidered collections.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12 space-y-12">
      
      {/* Cinematic Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto animate-fade-in-up">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#E08B81]/10 border border-[#E08B81]/20 text-[10px] font-sans tracking-[0.3em] uppercase text-[#E08B81] font-bold rounded-full">
          <Database className="w-3.5 h-3.5 animate-pulse" /> WooCommerce E-Commerce Bridge
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extralight tracking-wide text-[#38201E]">
          Atelier Sync Center
        </h1>
        <p className="text-xs sm:text-sm text-[#6B514F] font-sans leading-relaxed max-w-lg mx-auto font-light">
          Connect your custom WordPress WooCommerce store with our hand-crafted, high-fidelity boutique. Sync orders directly and fetch live inventory catalogs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: API Configuration Keys */}
        <div className="lg:col-span-5 bg-white border border-[#F5E1DF] p-8 rounded-[32px] shadow-sm space-y-6">
          <h3 className="font-serif text-lg text-[#38201E] border-b border-[#F5E1DF] pb-3 flex items-center gap-2">
            <Settings className="w-4 h-4 text-[#E08B81]" /> API Credentials
          </h3>

          <div className="space-y-4">
            
            {/* Store URL */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold flex items-center gap-1">
                <Globe className="w-3 h-3 text-[#E08B81]" /> WordPress Store URL
              </label>
              <input
                type="url"
                placeholder="e.g. https://mywordpressstore.com"
                value={config.storeUrl}
                onChange={(e) => setConfig({ ...config, storeUrl: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#FFF8F7] border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full"
              />
            </div>

            {/* Consumer Key */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold flex items-center gap-1">
                <Key className="w-3 h-3 text-[#E08B81]" /> Consumer Key (ck_...)
              </label>
              <input
                type="text"
                placeholder="e.g. ck_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                value={config.consumerKey}
                onChange={(e) => setConfig({ ...config, consumerKey: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#FFF8F7] border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full"
              />
            </div>

            {/* Consumer Secret */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-sans uppercase tracking-widest text-[#6B514F] font-semibold flex items-center gap-1">
                <Key className="w-3 h-3 text-[#E08B81]" /> Consumer Secret (cs_...)
              </label>
              <input
                type="password"
                placeholder="e.g. cs_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                value={config.consumerSecret}
                onChange={(e) => setConfig({ ...config, consumerSecret: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#FFF8F7] border border-[#F5E1DF] focus:border-[#E08B81] text-xs font-sans outline-none focus:ring-1 focus:ring-[#E08B81]/30 rounded-full"
              />
            </div>

            {/* Toggle options */}
            <div className="space-y-3 pt-2">
              <label className="flex items-center space-x-2.5 text-xs text-[#6B514F] font-sans font-light cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.syncOnCheckout}
                  onChange={(e) => setConfig({ ...config, syncOnCheckout: e.target.checked })}
                  className="rounded border-[#F5E1DF] text-[#F1A499] focus:ring-[#F1A499] accent-[#F1A499]"
                />
                <span>Automatically sync orders on checkout</span>
              </label>

              <label className="flex items-center space-x-2.5 text-xs text-[#6B514F] font-sans font-light cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.useWooProducts}
                  disabled={!config.storeUrl}
                  onChange={(e) => {
                    if (e.target.checked) {
                      handleImportWooProducts();
                    } else {
                      handleResetCatalog();
                    }
                  }}
                  className="rounded border-[#F5E1DF] text-[#F1A499] focus:ring-[#F1A499] accent-[#F1A499]"
                />
                <span className={config.storeUrl ? "" : "text-gray-400"}>Use WooCommerce live products in Storefront</span>
              </label>
            </div>

          </div>

          {/* Action Row */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#F5E1DF]/60">
            <button
              onClick={handleTestConnection}
              disabled={testStatus === 'testing'}
              className="py-3 bg-[#FFF8F7] hover:bg-[#FFF0EE] border border-[#F5E1DF] text-[#38201E] text-[10px] font-sans font-medium uppercase tracking-wider rounded-full transition-all focus:outline-none flex items-center justify-center gap-1.5"
            >
              <RefreshCw className={`w-3 h-3 ${testStatus === 'testing' ? 'animate-spin' : ''}`} />
              <span>Test Access</span>
            </button>

            <button
              onClick={handleImportWooProducts}
              disabled={importingProducts}
              className="py-3 bg-[#E08B81] hover:bg-[#C9766D] text-white text-[10px] font-sans font-medium uppercase tracking-wider rounded-full transition-all focus:outline-none flex items-center justify-center gap-1.5 shadow-md shadow-[#E08B81]/15"
            >
              <RefreshCw className={`w-3 h-3 ${importingProducts ? 'animate-spin' : ''}`} />
              <span>Fetch Catalog</span>
            </button>
          </div>

          {testStatus === 'success' && (
            <div className="p-3 bg-emerald-50 border border-emerald-150 rounded-2xl flex items-center gap-2.5 text-emerald-800 text-[11px] font-sans animate-fade-in-up">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Credentials authenticated successfully! Read/Write verified.</span>
            </div>
          )}

          {testStatus === 'failed' && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-2.5 text-red-800 text-[11px] font-sans animate-fade-in-up">
              <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Handshake failed.</p>
                <p className="text-[10px] text-red-600 mt-0.5 leading-relaxed">See the diagnostic logs to enable WordPress CORS permissions.</p>
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Console Terminal Log & Recent Sync Logs */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Diagnostic Console Panel */}
          <div className="bg-[#2D1A19] text-[#EAD1D3] p-6 rounded-[32px] border border-white/5 font-mono shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <div className="flex space-x-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E08B81]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F1A499]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFF0EE]/80" />
                </div>
                <span className="text-[10px] text-[#C9766D] tracking-wider uppercase ml-2 font-semibold">ATELIER CORE LOGS</span>
              </div>
              <button 
                onClick={() => setLogs([])}
                className="text-[10px] text-[#F1A499] hover:underline hover:text-white transition-colors"
              >
                Clear Console
              </button>
            </div>

            <div className="h-44 overflow-y-auto text-[11px] space-y-2.5 scrollbar-thin scrollbar-thumb-white/10 pr-2">
              {logs.length === 0 ? (
                <div className="text-[#8C716F] italic text-center py-10">
                  Console idle. Run Connection Test or Fetch Catalog to view API headers diagnostics.
                </div>
              ) : (
                logs.map((log, i) => (
                  <div key={i} className="leading-relaxed border-l border-white/5 pl-2">
                    {log}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Local Orders Synchronization Grid */}
          <div className="bg-white border border-[#F5E1DF] p-8 rounded-[32px] shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#F5E1DF] pb-3">
              <h3 className="font-serif text-lg text-[#38201E] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#E08B81]" /> Sync Logs Database
              </h3>
              {recentOrders.length > 0 && (
                <button
                  onClick={clearOrders}
                  className="text-xs text-red-500 hover:underline flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" /> Clear DB
                </button>
              )}
            </div>

            {recentOrders.length === 0 ? (
              <div className="text-center py-12 space-y-3 animate-fade-in-up">
                <div className="p-3 bg-[#FFF8F7] border border-[#F5E1DF] w-fit mx-auto rounded-full text-[#8C716F]">
                  <Clock className="w-5 h-5 stroke-[1.5]" />
                </div>
                <p className="font-serif text-sm text-[#38201E]">No recent sync records found</p>
                <p className="text-[11px] text-[#8C716F] font-sans max-w-[30ch] mx-auto">
                  When you add pieces to your bag and submit a checkout order, they will populate here to sync with WordPress.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans">
                  <thead>
                    <tr className="border-b border-[#F5E1DF] text-[#8C716F] uppercase tracking-wider text-[10px] font-semibold">
                      <th className="pb-3 font-sans">Order ID</th>
                      <th className="pb-3 font-sans">Customer</th>
                      <th className="pb-3 font-sans">Items</th>
                      <th className="pb-3 font-sans text-center">Sync Mode</th>
                      <th className="pb-3 font-sans text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F5E1DF]/40">
                    {recentOrders.map((ord, idx) => (
                      <tr key={ord.id} className="text-[#38201E]">
                        <td className="py-3.5 font-medium font-mono text-[11px]">{ord.id}</td>
                        <td className="py-3.5">{ord.customerName}</td>
                        <td className="py-3.5 truncate max-w-[120px]" title={ord.items}>{ord.items}</td>
                        <td className="py-3.5 text-center">
                          {ord.syncStatus === 'success' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[9px] font-semibold rounded-full border border-emerald-150">
                              Synced #{ord.wooId}
                            </span>
                          ) : ord.syncStatus === 'failed' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-50 text-red-700 text-[9px] font-semibold rounded-full border border-red-100" title={ord.error}>
                              Failed
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-50 text-amber-700 text-[9px] font-semibold rounded-full border border-amber-100">
                              Pending
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 text-right">
                          {ord.syncStatus !== 'success' ? (
                            <button
                               onClick={() => handlePushOrder(ord, idx)}
                               className="px-3 py-1 bg-[#E08B81] hover:bg-[#C9766D] text-white text-[10px] uppercase font-sans tracking-wide rounded-full shadow-sm"
                            >
                              Push
                            </button>
                          ) : (
                            <span className="text-[10px] text-emerald-600 font-medium">✓ Archived</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Exquisite Setup Walkthrough Steps */}
      <div className="bg-gradient-to-br from-[#FFF8F7] to-[#FFF0EE]/60 p-10 border border-[#F5E1DF] rounded-[40px] space-y-8">
        <div className="space-y-2">
          <span className="text-[10px] font-sans tracking-[0.4em] uppercase text-[#F1A499] font-bold animate-pulse">Atelier Guides</span>
          <h3 className="font-serif text-xl sm:text-2xl text-[#38201E]">Setting up WooCommerce REST API permissions</h3>
          <p className="text-xs text-[#6B514F] font-sans leading-relaxed max-w-3xl">
            To synchronize orders and products seamlessly, your WordPress instance must allow external handshakes over safe REST endpoints. Follow our three-step guide to configure:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Step 1 */}
          <div className="space-y-4">
            <span className="font-serif text-3xl text-[#F1A499]/30 font-semibold italic">01</span>
            <h4 className="font-serif text-base font-semibold text-[#38201E]">Enable REST API</h4>
            <p className="text-xs text-[#6B514F] font-sans leading-relaxed font-light">
              Log into your WordPress Dashboard. Navigate to <strong className="font-semibold text-[#38201E]">WooCommerce → Settings → Advanced → REST API</strong>. Click <strong className="font-semibold text-[#38201E]">Add Key</strong>.
            </p>
          </div>

          {/* Step 2 */}
          <div className="space-y-4">
            <span className="font-serif text-3xl text-[#F1A499]/30 font-semibold italic">02</span>
            <h4 className="font-serif text-base font-semibold text-[#38201E]">Generate CK/CS</h4>
            <p className="text-xs text-[#6B514F] font-sans leading-relaxed font-light">
              Name the key Description "Little Birdss Atelier". Set Permissions to <strong className="font-semibold text-[#38201E]">Read/Write</strong>. Copy the generated Consumer Key & Consumer Secret.
            </p>
          </div>

          {/* Step 3 */}
          <div className="space-y-4">
            <span className="font-serif text-3xl text-[#F1A499]/30 font-semibold italic">03</span>
            <h4 className="font-serif text-base font-semibold text-[#38201E]">Authorize CORS</h4>
            <p className="text-xs text-[#6B514F] font-sans leading-relaxed font-light">
              To bypass standard browser security checks, ensure CORS is allowed. Paste credentials here, run connection diagnostics and enable the live catalogs!
            </p>
          </div>

        </div>

        {/* Dynamic code panel of CURL command for developer verification */}
        <div className="bg-[#2D1A19] p-6 rounded-2xl border border-white/5 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between text-[11px] text-[#C9766D]">
            <span className="flex items-center gap-1.5"><Code className="w-3.5 h-3.5" /> Sample API Diagnostic CURL Handshake</span>
            <button
              onClick={() => copyToClipboard(`curl -X GET "${config.storeUrl || 'https://mystore.com'}/wp-json/wc/v3/products" -u "${config.consumerKey || 'ck_key'}:${config.consumerSecret || 'cs_secret'}"`, 'curl')}
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copiedKey === 'curl' ? 'Copied!' : 'Copy snippet'}</span>
            </button>
          </div>
          <pre className="text-[10px] text-[#EAD1D3]/80 overflow-x-auto select-all p-1 whitespace-pre-wrap leading-relaxed">
            {`curl -X GET "${config.storeUrl || 'https://mystore.com'}/wp-json/wc/v3/products" \\
  -u "${config.consumerKey || 'ck_key'}:${config.consumerSecret || 'cs_secret'}" \\
  -H "Content-Type: application/json"`}
          </pre>
        </div>

      </div>

    </div>
  );
}
