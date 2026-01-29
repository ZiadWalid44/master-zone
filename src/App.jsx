import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { 
  ShieldCheck, Activity, BarChart3, ArrowRight, CheckCircle2, 
  AlertTriangle, Clock, FileText, Menu, X, Building2, User, 
  Package, Gavel, Bell, LogOut, TrendingUp, Plus, Save, Search, 
  Lock, Zap, Check, ChevronRight, LayoutDashboard, CreditCard,
  Play, MessageSquare, Headphones, HelpCircle, Calendar, Settings, 
  Cpu, Network, Layers, Loader2, UploadCloud, Trash2
} from 'lucide-react';

// --- CONSTANTS & DATA ---
const COLORS = ['#10b981', '#f59e0b', '#ef4444'];
const CHART_DATA = [
  { name: 'Jan', value: 4000 }, { name: 'Feb', value: 3000 }, { name: 'Mar', value: 2000 },
  { name: 'Apr', value: 2780 }, { name: 'May', value: 1890 }, { name: 'Jun', value: 2390 },
  { name: 'Jul', value: 3490 }, { name: 'Aug', value: 4000 }, { name: 'Sep', value: 3000 },
  { name: 'Oct', value: 4500 }, { name: 'Nov', value: 3800 }, { name: 'Dec', value: 5200 },
];

const INDUSTRY_PRESETS = {
  Restaurant: [
    { id: 101, name: "Premium Angus Beef", sku: "MT-101", stock: 150, unit: "Kg", status: "In Stock", expiry: "2026-02-10", category: "Raw Material" },
    { id: 102, name: "Sunflower Oil", sku: "OL-550", stock: 15, unit: "Liters", status: "Low Stock", expiry: "2026-12-01", category: "Pantry" },
    { id: 103, name: "Fresh Vegetables Mix", sku: "VG-200", stock: 500, unit: "Kg", status: "In Stock", expiry: "2026-01-30", category: "Fresh" },
  ],
  Electronics: [
    { id: 201, name: "Microchip XZ-90", sku: "CH-9920", stock: 12000, unit: "Units", status: "In Stock", expiry: "N/A", category: "Components" },
    { id: 202, name: "Lithium Battery 5000mAh", sku: "BT-5500", stock: 0, unit: "Units", status: "Out of Stock", expiry: "2027-05-20", category: "Power" },
    { id: 203, name: "OLED Screen 6.5inch", sku: "SC-300", stock: 450, unit: "Units", status: "Low Stock", expiry: "N/A", category: "Displays" },
  ],
  Retail: [
    { id: 301, name: "Cotton T-Shirt", sku: "TS-001", stock: 500, unit: "Pcs", status: "In Stock", expiry: "N/A", category: "Apparel" },
    { id: 302, name: "Denim Jeans", sku: "JN-202", stock: 45, unit: "Pcs", status: "Low Stock", expiry: "N/A", category: "Apparel" },
  ]
};

// --- COMPONENT: CALCULATOR ---
const CalculatorWidget = () => {
  const [services, setServices] = useState({ risk: false, shipping: false, compliance: false, consulting: false });
  const [duration, setDuration] = useState(1);
  const toggleService = (key) => setServices({ ...services, [key]: !services[key] });
  const calculateTotal = () => {
    let base = 0;
    if (services.risk) base += 200;
    if (services.shipping) base += 150;
    if (services.compliance) base += 300;
    if (services.consulting) base += 500;
    return duration === 12 ? (base * 10) : (base * duration);
  };

  return (
    <div className="bg-[#1e293b] p-8 rounded-2xl border border-[#334155] max-w-4xl mx-auto shadow-2xl">
      <div className="text-center mb-8"><h3 className="text-2xl font-bold text-white mb-2">Or Build Your Custom Plan</h3><p className="text-slate-400">Select specific modules tailored to your needs.</p></div>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-3">
          {[{ id: 'risk', name: 'Risk Detection', price: '$200', icon: AlertTriangle }, { id: 'shipping', name: 'Shipping Optimization', price: '$150', icon: Package }, { id: 'compliance', name: 'Compliance Auto', price: '$300', icon: ShieldCheck }, { id: 'consult', name: 'Premium Consulting', price: '$500', icon: Headphones }].map((item) => (
            <div key={item.id} onClick={() => toggleService(item.id)} className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${services[item.id] ? 'bg-[#10b981]/10 border-[#10b981]' : 'bg-[#0f172a] border-[#334155] hover:border-slate-500'}`}>
              <div className="flex items-center gap-3"><item.icon size={20} className={services[item.id] ? 'text-[#10b981]' : 'text-slate-500'} /><span className={services[item.id] ? 'text-white font-medium' : 'text-slate-300'}>{item.name}</span></div><span className="text-sm text-slate-400">{item.price}/mo</span>
            </div>
          ))}
        </div>
        <div className="bg-gradient-to-br from-[#064e3b] to-[#065f46] rounded-xl p-6 flex flex-col justify-between text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10"><CreditCard size={100} color="white"/></div>
          <div><h4 className="text-emerald-100 font-medium mb-4">Estimated Total</h4><div className="text-5xl font-bold text-white mb-2">${calculateTotal()}</div><p className="text-emerald-200 text-sm">{duration === 12 ? 'Billed Annually' : 'Billed Monthly'}</p></div>
          <div className="bg-black/20 p-1 rounded-lg flex mt-6"><button onClick={() => setDuration(1)} className={`flex-1 py-2 rounded-md text-sm font-bold transition-colors ${duration === 1 ? 'bg-white text-emerald-900' : 'text-emerald-100'}`}>Monthly</button><button onClick={() => setDuration(12)} className={`flex-1 py-2 rounded-md text-sm font-bold transition-colors ${duration === 12 ? 'bg-white text-emerald-900' : 'text-emerald-100'}`}>Yearly (-20%)</button></div>
        </div>
      </div>
    </div>
  );
};

// --- REUSABLE UI COMPONENTS ---
const Notification = ({ message, onClose }) => (
  <motion.div initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 100, opacity: 0 }} className="fixed top-6 right-6 z-[100] bg-[#1e293b] border border-[#10b981] text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4">
    <div className="bg-[#10b981]/20 p-2 rounded-full"><CheckCircle2 size={24} className="text-[#10b981]" /></div>
    <div><h4 className="font-bold text-sm">System Update</h4><p className="text-slate-400 text-xs">{message}</p></div>
    <button onClick={onClose} className="ml-4 text-slate-500 hover:text-white"><X size={16}/></button>
  </motion.div>
);

const Modal = ({ isOpen, onClose, title, children }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/80 backdrop-blur-sm"/>
        <motion.div initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }} className="relative bg-[#1e293b] border border-[#334155] w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden z-10">
          <div className="bg-[#0f172a] p-5 flex justify-between items-center border-b border-[#334155]">
            <h3 className="text-white font-bold text-lg flex items-center gap-2">{title}</h3>
            <button onClick={onClose} className="text-slate-400 hover:text-white bg-[#1e293b] p-1.5 rounded-full transition-colors"><X size={18}/></button>
          </div>
          <div className="p-6">{children}</div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const StatCard = ({ title, value, subtext, icon: Icon, trend }) => (
  <motion.div whileHover={{ y: -5 }} className="bg-[#1e293b] p-6 rounded-2xl border border-[#334155] shadow-lg relative overflow-hidden group">
    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Icon size={64} className="text-[#10b981]" /></div>
    <div className="flex items-center gap-3 mb-2"><div className="p-2 bg-[#0f172a] rounded-lg text-slate-400 group-hover:text-[#10b981] transition-colors"><Icon size={20} /></div><span className="text-sm font-semibold text-slate-400">{title}</span></div>
    <div className="text-3xl font-bold text-white mb-1">{value}</div>
    {trend && (<div className="flex items-center gap-1 text-xs font-medium text-[#10b981]"><TrendingUp size={14} /> {trend}</div>)}
    <div className="text-xs text-slate-500 mt-1">{subtext}</div>
  </motion.div>
);

// --- SUPPORT WIDGET ---
const SupportWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const handleSend = (e) => { e.preventDefault(); setIsSent(true); setTimeout(() => { setIsSent(false); setIsOpen(false); }, 3000); };
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.9 }} className="bg-[#1e293b] border border-[#334155] shadow-2xl rounded-2xl w-80 overflow-hidden origin-bottom-right">
            <div className="bg-[#10b981] p-4 flex justify-between items-center text-[#064e3b]"><span className="font-bold flex items-center gap-2"><Headphones size={18}/> Support</span><button onClick={() => setIsOpen(false)}><X size={18}/></button></div>
            <div className="p-4">{isSent ? (<div className="text-center py-6 animate-pulse"><div className="w-12 h-12 bg-[#10b981]/20 rounded-full flex items-center justify-center mx-auto mb-3"><Check className="text-[#10b981]"/></div><h4 className="font-bold text-white">Ticket #8922 Sent</h4></div>) : (<form onSubmit={handleSend} className="space-y-3"><select className="w-full text-sm border border-[#334155] rounded-lg p-2.5 outline-none bg-[#0f172a] text-white focus:border-[#10b981]"><option>Technical Issue</option><option>Billing Question</option></select><textarea required placeholder="How can we help?" className="w-full text-sm border border-[#334155] rounded-lg p-2.5 h-24 resize-none outline-none focus:border-[#10b981] bg-[#0f172a] text-white"></textarea><button type="submit" className="w-full bg-[#10b981] text-white font-bold py-2 rounded-lg hover:bg-[#059669] text-sm transition-colors">Send Request</button></form>)}</div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setIsOpen(!isOpen)} className="bg-[#10b981] hover:bg-[#059669] text-white p-4 rounded-full shadow-lg shadow-[#10b981]/30 z-50">{isOpen ? <X size={24} /> : <MessageSquare size={24} />}</motion.button>
    </div>
  );
};

// --- AUTH SCREEN ---
const AuthScreen = ({ onComplete }) => {
  const [formData, setFormData] = useState({ name: '', company: '', industry: 'Electronics' });
  return (
    <div className="min-h-screen bg-[#0b1120] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#10b981]/10 rounded-full blur-[100px]"></div>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-[#1e293b] w-full max-w-md rounded-3xl shadow-2xl overflow-hidden z-10 border border-[#334155]">
        <div className="bg-[#0f172a] p-10 text-center relative overflow-hidden border-b border-[#334155]"><div className="relative z-10 inline-flex items-center justify-center bg-[#1e293b] p-4 rounded-2xl mb-6 ring-1 ring-[#334155] shadow-lg"><ShieldCheck className="text-[#10b981] h-10 w-10" /></div><h2 className="relative z-10 text-3xl font-bold text-white mb-2">Secure Login</h2><p className="relative z-10 text-slate-400 text-sm">Access your Procurement Control Tower</p></div>
        <form onSubmit={(e) => { e.preventDefault(); onComplete(formData); }} className="p-10 space-y-5">
          <div><label className="text-xs font-bold text-slate-400 ml-1 mb-1 block">FULL NAME</label><input required type="text" className="w-full px-4 py-3.5 rounded-xl bg-[#0f172a] border border-[#334155] text-white focus:border-[#10b981] outline-none transition-colors" placeholder="John Doe" onChange={(e) => setFormData({...formData, name: e.target.value})} /></div>
          <div><label className="text-xs font-bold text-slate-400 ml-1 mb-1 block">COMPANY</label><input required type="text" className="w-full px-4 py-3.5 rounded-xl bg-[#0f172a] border border-[#334155] text-white focus:border-[#10b981] outline-none transition-colors" placeholder="Acme Corp" onChange={(e) => setFormData({...formData, company: e.target.value})} /></div>
          <div className="relative"><label className="text-xs font-bold text-slate-400 ml-1 mb-1 block">INDUSTRY</label><select className="w-full px-4 py-3.5 rounded-xl bg-[#0f172a] border border-[#334155] text-white focus:border-[#10b981] outline-none cursor-pointer appearance-none" onChange={(e) => setFormData({...formData, industry: e.target.value})} value={formData.industry}><option value="Electronics">Electronics & Tech</option><option value="Restaurant">Food & Beverage</option><option value="Retail">Retail & Fashion</option></select><Building2 className="absolute right-4 top-[38px] text-slate-500 h-5 w-5 pointer-events-none" /></div>
          <button type="submit" className="w-full bg-[#10b981] hover:bg-[#059669] text-white font-bold py-4 rounded-xl shadow-lg shadow-[#10b981]/20 flex justify-center items-center gap-2 mt-4 transition-all hover:scale-[1.02]">Initialize System <ArrowRight size={20} /></button>
        </form>
      </motion.div>
    </div>
  );
};

// --- DASHBOARD SYSTEM ---
const Dashboard = ({ userData, plan, onLogout }) => {
  const [activeTab, setActiveTab] = useState('analytics');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('product'); 
  const [notification, setNotification] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [renewId, setRenewId] = useState(null);

  // --- LOCAL STORAGE LOGIC FOR INVENTORY ---
  const [inventory, setInventory] = useState(() => {
    // Attempt to load from localStorage
    const saved = localStorage.getItem('masterzone_inventory');
    if (saved) return JSON.parse(saved);
    // If empty, use presets
    return INDUSTRY_PRESETS[userData.industry] || INDUSTRY_PRESETS.Electronics;
  });

  useEffect(() => {
    localStorage.setItem('masterzone_inventory', JSON.stringify(inventory));
  }, [inventory]);

  // --- LOCAL STORAGE LOGIC FOR CONTRACTS ---
  const [contracts, setContracts] = useState(() => {
    const saved = localStorage.getItem('masterzone_contracts');
    if (saved) return JSON.parse(saved);
    // Default contracts
    return [
      { id: 1, name: "Global Logistics SLA", expiry: "2026-02-01", status: "Critical", risk: "High" },
      { id: 2, name: "RawMat Supply Agreement", expiry: "2026-02-15", status: "Warning", risk: "Medium" }
    ];
  });

  useEffect(() => {
    localStorage.setItem('masterzone_contracts', JSON.stringify(contracts));
  }, [contracts]);

  // --- RESET DEMO FUNCTION ---
  const resetDemo = () => {
    localStorage.removeItem('masterzone_inventory');
    localStorage.removeItem('masterzone_contracts');
    window.location.reload();
  };

  const stockStats = useMemo(() => {
    const inStock = inventory.filter(i => i.status === 'In Stock').length;
    const lowStock = inventory.filter(i => i.status === 'Low Stock').length;
    const outStock = inventory.filter(i => i.status === 'Out of Stock').length;
    return [{ name: 'In Stock', value: inStock }, { name: 'Low Stock', value: lowStock }, { name: 'Out of Stock', value: outStock }];
  }, [inventory]);

  // Handle Form Submissions
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    if (modalType === 'product') {
        const newItem = {
          id: Date.now(),
          name: formData.get('name'), sku: formData.get('sku'), stock: parseInt(formData.get('stock')), unit: formData.get('unit'),
          status: parseInt(formData.get('stock')) > 20 ? 'In Stock' : parseInt(formData.get('stock')) === 0 ? 'Out of Stock' : 'Low Stock',
          expiry: formData.get('expiry') || 'N/A', category: 'New Arrival'
        };
        setInventory([newItem, ...inventory]);
        setIsModalOpen(false);
        showNotification(`${newItem.name} added successfully.`);

    } else if (modalType === 'contract') {
        const file = formData.get('contractFile');
        if (!file || file.size === 0) { alert("Please select a file first."); return; }
        setIsAnalyzing(true);
        setTimeout(() => {
            const newContract = {
                id: Date.now(),
                name: file.name,
                expiry: "2027-01-01",
                status: "Risk Detected",
                risk: "High"
            };
            setContracts([newContract, ...contracts]);
            setIsAnalyzing(false);
            setIsModalOpen(false);
            showNotification(`Analyzed ${file.name}: 2 Risks Found!`);
        }, 2500);

    } else if (modalType === 'renew') {
        const years = parseInt(formData.get('renewDuration'));
        setContracts(contracts.map(c => {
            if (c.id === renewId) {
                const currentYear = new Date().getFullYear();
                const newYear = currentYear + years;
                return { ...c, expiry: `${newYear}-02-01`, status: "Active", risk: "Low" };
            }
            return c;
        }));
        setIsModalOpen(false);
        showNotification(`Contract renewed for ${years} year(s).`);
    }
  };

  const openRenewModal = (id) => {
      setRenewId(id);
      setModalType('renew');
      setIsModalOpen(true);
  };

  const showNotification = (msg) => { setNotification(msg); setTimeout(() => setNotification(null), 3000); };

  // Sub-Views
  const AnalyticsView = () => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total SKUs" value={inventory.length} subtext="Across all zones" icon={Package} trend="+5.2%" />
        <StatCard title="Stock Value" value="$128.4k" subtext="Real-time valuation" icon={Activity} trend="+12%" />
        <StatCard title="Low Stock" value={stockStats[1].value} subtext="Items below threshold" icon={AlertTriangle} />
        <StatCard title="Health Score" value="94/100" subtext="Supply chain efficiency" icon={ShieldCheck} trend="+2%" />
      </div>
      <div className="grid md:grid-cols-3 gap-6 h-96">
        <div className="md:col-span-2 bg-[#1e293b] p-6 rounded-2xl border border-[#334155] shadow-lg">
          <h3 className="font-bold text-white mb-6 flex items-center gap-2"><BarChart3 className="text-[#10b981]" size={20}/> Consumption Trends</h3>
          <div className="h-72 w-full"><ResponsiveContainer><AreaChart data={CHART_DATA}><defs><linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/><stop offset="95%" stopColor="#10b981" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" axisLine={false} tickLine={false} /><YAxis axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={{backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff', borderRadius: '8px'}} /><Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" /></AreaChart></ResponsiveContainer></div>
        </div>
        <div className="bg-[#1e293b] p-6 rounded-2xl border border-[#334155] shadow-lg flex flex-col items-center justify-center relative">
          <h3 className="font-bold text-white mb-2 w-full text-left">Inventory Status</h3>
          <div className="h-64 w-full relative"><ResponsiveContainer><PieChart><Pie data={stockStats} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">{stockStats.map((entry, index) => (<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />))}</Pie><RechartsTooltip contentStyle={{backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff', borderRadius: '8px'}} /></PieChart></ResponsiveContainer><div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none"><div className="text-3xl font-extrabold text-white">{inventory.length}</div><div className="text-xs text-slate-400 uppercase tracking-widest">Items</div></div></div>
        </div>
      </div>
    </motion.div>
  );

  const InventoryView = () => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[#1e293b] rounded-2xl border border-[#334155] shadow-lg flex flex-col h-[calc(100vh-140px)]">
      <div className="p-6 border-b border-[#334155] flex justify-between items-center bg-[#0f172a]/50">
        <div><h2 className="text-xl font-bold text-white">{userData.industry} Inventory</h2><p className="text-sm text-slate-400">Real-time stock management</p></div>
        <div className="flex gap-3"><div className="relative"><Search className="absolute left-3 top-3 text-slate-500" size={16} /><input type="text" placeholder="Search SKU..." className="pl-10 pr-4 py-2.5 border border-[#334155] bg-[#0f172a] text-white rounded-lg text-sm focus:border-[#10b981] outline-none w-64" /></div><button onClick={() => { setModalType('product'); setIsModalOpen(true); }} className="bg-[#10b981] hover:bg-[#059669] text-white px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg active:scale-95 transition-all"><Plus size={18} /> Add Item</button></div>
      </div>
      <div className="flex-1 overflow-auto">
        <table className="w-full text-left">
          <thead className="bg-[#0f172a] text-slate-400 sticky top-0 z-10"><tr><th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Product</th><th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">SKU</th><th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Category</th><th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Stock</th><th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Status</th><th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-right">Actions</th></tr></thead>
          <tbody className="divide-y divide-[#334155]">
            {inventory.length === 0 ? (<tr><td colSpan="6" className="text-center py-20 text-slate-500">No items found.</td></tr>) : (
              inventory.map((item) => (
                <tr key={item.id} className="hover:bg-[#334155]/50 transition-colors group">
                  <td className="px-6 py-4"><div className="font-bold text-white">{item.name}</div><div className="text-xs text-slate-500">Exp: {item.expiry}</div></td>
                  <td className="px-6 py-4 font-mono text-sm text-slate-400">{item.sku}</td>
                  <td className="px-6 py-4 text-sm text-slate-400"><span className="bg-[#0f172a] border border-[#334155] px-2 py-1 rounded-lg text-xs">{item.category}</span></td>
                  <td className="px-6 py-4 font-bold text-white">{item.stock} <span className="text-xs font-normal text-slate-500">{item.unit}</span></td>
                  <td className="px-6 py-4"><span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${item.status === 'In Stock' ? 'bg-[#10b981]/10 text-[#10b981]' : item.status === 'Low Stock' ? 'bg-amber-500/10 text-amber-500' : 'bg-red-500/10 text-red-500'}`}><span className={`w-1.5 h-1.5 rounded-full ${item.status === 'In Stock' ? 'bg-[#10b981]' : item.status === 'Low Stock' ? 'bg-amber-500' : 'bg-red-500'}`}></span>{item.status}</span></td>
                  <td className="px-6 py-4 text-right"><button className="text-slate-400 hover:text-[#10b981] p-2 hover:bg-[#0f172a] rounded-lg transition-colors"><ChevronRight size={18}/></button></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );

  const LegalView = () => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 h-full">
      <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-6 text-white relative overflow-hidden shadow-lg"><div className="absolute top-0 right-0 w-64 h-64 bg-[#10b981]/5 rounded-full blur-3xl"></div><div className="relative z-10 flex justify-between items-center"><div><h3 className="font-bold text-lg flex items-center gap-2"><Zap className="text-[#10b981]" size={20}/> AI Contract Scan</h3><p className="text-slate-400 text-sm mt-1">Scanning {contracts.length} active documents for compliance risks...</p></div><div className="flex gap-2">{[1,2,3].map(i => <motion.div key={i} animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, delay: i*0.2, repeat: Infinity }} className="w-2 h-2 rounded-full bg-[#10b981]"></motion.div>)}</div></div></div>
      <div className="grid md:grid-cols-2 gap-6">
         <div className="bg-[#1e293b] rounded-2xl border border-[#334155] p-6 shadow-sm">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2"><Clock size={20} className="text-amber-500"/> Expiring Soon</h3>
            <div className="space-y-3">
                {contracts.map((c) => (
                    <div key={c.id} className={`flex justify-between items-center p-3 rounded-lg border transition-all ${c.status === 'Active' ? 'bg-[#10b981]/10 border-[#10b981]/30' : 'bg-amber-900/10 border-amber-900/30'}`}>
                        <div><div className="font-bold text-white text-sm">{c.name}</div><div className={`text-xs font-medium ${c.status === 'Active' ? 'text-[#10b981]' : 'text-amber-500'}`}>Exp: {c.expiry} • {c.status}</div></div>
                        {c.status !== 'Active' ? (<button onClick={() => openRenewModal(c.id)} className="text-xs bg-[#0f172a] border border-amber-900/30 text-amber-500 px-3 py-1.5 rounded font-bold hover:bg-amber-900/20 active:scale-95 transition-all">Renew</button>) : (<span className="text-xs bg-[#10b981]/10 text-[#10b981] px-3 py-1.5 rounded font-bold border border-[#10b981]/30 flex items-center gap-1"><Check size={12}/> Renewed</span>)}
                    </div>
                ))}
            </div>
         </div>
         <div className="bg-[#1e293b] rounded-2xl border border-[#334155] p-6 shadow-sm">
             <div className="flex justify-between items-center mb-4"><h3 className="font-bold text-white flex items-center gap-2"><Lock size={20} className="text-slate-400"/> Secure Vault</h3><button onClick={() => { setModalType('contract'); setIsModalOpen(true); }} className="text-xs bg-[#10b981] text-white px-3 py-1.5 rounded-lg font-bold hover:bg-[#059669]">Upload</button></div>
             <div className="space-y-2 max-h-[300px] overflow-y-auto">
                 {contracts.map((c) => (
                     <div key={c.id} className="flex items-center gap-3 p-2 hover:bg-[#0f172a] rounded-lg cursor-pointer transition-colors border border-transparent hover:border-[#334155]">
                         <FileText className={c.risk === 'High' ? "text-red-500" : "text-slate-500"} size={18}/>
                         <span className="text-sm text-slate-300 flex-1 truncate">{c.name}</span>
                         <span className={`text-xs px-2 py-0.5 rounded ${c.risk === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-[#10b981]/10 text-[#10b981]'}`}>{c.risk} Risk</span>
                     </div>
                 ))}
             </div>
         </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-[#0b1120] flex font-sans text-white">
      <AnimatePresence>{notification && <Notification message={notification} onClose={() => setNotification(null)} />}</AnimatePresence>
      <SupportWidget />
      
      {/* Modal System */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} 
             title={modalType === 'product' ? 'Add Inventory Item' : modalType === 'contract' ? 'Upload Contract' : 'Renew Contract'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {modalType === 'product' && (
            <><input required name="name" className="w-full bg-[#0f172a] border border-[#334155] rounded-lg px-3 py-2 outline-none text-white focus:border-[#10b981]" placeholder="Item Name"/><div className="grid grid-cols-2 gap-4"><input required name="sku" className="w-full bg-[#0f172a] border border-[#334155] rounded-lg px-3 py-2 outline-none text-white focus:border-[#10b981]" placeholder="SKU"/><input required name="stock" type="number" className="w-full bg-[#0f172a] border border-[#334155] rounded-lg px-3 py-2 outline-none text-white focus:border-[#10b981]" placeholder="Stock"/></div><div className="grid grid-cols-2 gap-4"><select name="unit" className="w-full bg-[#0f172a] border border-[#334155] rounded-lg px-3 py-2 text-white"><option>Pieces</option><option>Kg</option><option>Box</option></select><input name="expiry" type="date" className="w-full bg-[#0f172a] border border-[#334155] rounded-lg px-3 py-2 text-white"/></div></>
          )}

          {modalType === 'contract' && (
             <div className="text-center py-8 bg-[#0f172a] rounded-xl border-2 border-dashed border-[#334155]">
                {isAnalyzing ? (
                    <div className="flex flex-col items-center justify-center py-4"><Loader2 className="animate-spin text-[#10b981] mb-2" size={32} /><p className="text-slate-400 text-sm">AI Scanning in progress...</p></div>
                ) : (
                    <div className="flex flex-col items-center"><UploadCloud size={48} className="text-[#334155] mb-4" /><label className="cursor-pointer bg-[#1e293b] text-white px-4 py-2 rounded-lg border border-[#334155] hover:border-[#10b981] transition-colors"><span>Select PDF</span><input type="file" name="contractFile" accept=".pdf" className="hidden" /></label><p className="text-slate-500 text-xs mt-2">Max Size: 10MB</p></div>
                )}
             </div>
          )}

          {modalType === 'renew' && (
              <div className="space-y-4">
                  <p className="text-slate-400 text-sm">Select renewal duration for this contract:</p>
                  <div className="grid grid-cols-3 gap-3">
                      {[1, 2, 5].map(year => (
                        <label key={year} className="cursor-pointer">
                          <input type="radio" name="renewDuration" value={year} className="peer hidden" defaultChecked={year === 1} />
                          <div className="text-center p-4 rounded-xl border border-[#334155] bg-[#0f172a] peer-checked:border-[#10b981] peer-checked:bg-[#10b981]/10 transition-all"><div className="font-bold text-white">{year} Year{year > 1 && 's'}</div></div>
                        </label>
                      ))}
                  </div>
              </div>
          )}

          <button disabled={isAnalyzing} type="submit" className="w-full bg-[#10b981] text-white font-bold py-3 rounded-xl hover:bg-[#059669] transition-colors flex items-center justify-center gap-2 mt-4 disabled:opacity-50 disabled:cursor-not-allowed">
              {isAnalyzing ? 'Processing...' : modalType === 'renew' ? 'Confirm Renewal' : <><Save size={18}/> Save</>}
          </button>
        </form>
      </Modal>

      <aside className="w-72 bg-[#0f172a] text-white fixed h-full z-40 hidden lg:flex flex-col shadow-xl border-r border-[#334155]">
        <div className="p-6 border-b border-[#334155] flex items-center gap-3"><div className="bg-[#10b981] p-2 rounded-lg"><ShieldCheck size={24} color="#064e3b"/></div><div><h1 className="font-bold text-xl tracking-tight">MasterZone</h1></div></div>
        <nav className="flex-1 p-6 space-y-2">
          {[{ id: 'analytics', icon: LayoutDashboard, label: 'Control Tower' }, { id: 'inventory', icon: Package, label: 'Inventory' }, { id: 'legal', icon: Gavel, label: 'Legal Vault' }].map(item => (
            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all ${activeTab === item.id ? 'bg-[#1e293b] text-[#10b981] border border-[#334155]' : 'text-slate-400 hover:bg-[#1e293b]'}`}><item.icon size={20} /> <span className="font-medium">{item.label}</span></button>
          ))}
        </nav>
        <div className="p-6 border-t border-[#334155] bg-[#0b1120]">
            <div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 rounded-full bg-[#10b981] flex items-center justify-center font-bold text-[#064e3b] shadow-lg">{userData.name.charAt(0)}</div><div className="overflow-hidden"><div className="text-sm font-bold truncate text-white">{userData.name}</div><div className="text-xs text-slate-500 truncate">{userData.company}</div></div></div>
            <button onClick={resetDemo} className="w-full flex items-center justify-center gap-2 text-slate-400 hover:text-red-400 text-sm py-2 mb-2"><Trash2 size={16}/> Reset Demo</button>
            <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 text-slate-400 hover:text-white text-sm py-2"><LogOut size={16}/> Sign Out</button>
        </div>
      </aside>

      <main className="flex-1 lg:ml-72 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <div><h1 className="text-2xl font-bold text-white capitalize">{activeTab.replace('-', ' ')} Overview</h1><p className="text-slate-400 text-sm mt-1">Managed by <span className="font-bold text-[#10b981]">{userData.company}</span></p></div>
          <div className="hidden md:block bg-[#1e293b] text-[#10b981] px-4 py-1.5 rounded-full text-xs font-bold border border-[#334155] shadow-lg">{plan.name} Plan</div>
        </header>
        {activeTab === 'analytics' && <AnalyticsView />}
        {activeTab === 'inventory' && <InventoryView />}
        {activeTab === 'legal' && <LegalView />}
      </main>
    </div>
  );
};

// --- LANDING PAGE (Dark Mode) ---
const LandingPage = ({ onStart }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-white selection:bg-[#10b981] selection:text-[#064e3b] scroll-smooth">
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0b1120]/90 backdrop-blur-md shadow-lg py-4 border-b border-[#334155]' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight"><ShieldCheck className="text-[#10b981]"/> MasterZone</div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400"><a href="#features" className="hover:text-[#10b981] transition-colors">Features</a><a href="#how" className="hover:text-[#10b981] transition-colors">How it Works</a><a href="#pricing" className="hover:text-[#10b981] transition-colors">Pricing</a></div>
          <button onClick={() => onStart()} className="bg-[#10b981] text-white px-6 py-2.5 rounded-full font-bold hover:bg-[#059669] transition-colors shadow-lg shadow-[#10b981]/20">Launch Demo</button>
        </div>
      </nav>

      <header className="pt-40 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[50%] h-[600px] bg-[#10b981]/5 blur-[120px] rounded-full -z-10"></div>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
           <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
             <div className="inline-block bg-[#10b981]/10 text-[#10b981] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 border border-[#10b981]/20">AI-Powered Risk Management</div>
             <h1 className="text-6xl font-extrabold leading-tight text-white mb-6">Stay in control before <span className="text-[#10b981]">problems</span> appear.</h1>
             <p className="text-xl text-slate-400 mb-8 leading-relaxed">Predict supply chain disruptions before they impact your bottom line. Trusted by CFOs worldwide.</p>
             <div className="flex gap-4"><button onClick={() => onStart()} className="bg-[#10b981] hover:bg-[#059669] text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-2 shadow-xl shadow-[#10b981]/30 transition-transform hover:-translate-y-1">Start Free Pilot <ArrowRight size={20}/></button><button className="px-8 py-4 rounded-xl font-bold text-slate-300 border border-[#334155] hover:bg-[#1e293b] flex items-center gap-2 transition-colors"><Play size={20}/> Watch Video</button></div>
           </motion.div>
           <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.8 }} className="relative"><div className="absolute -inset-1 bg-gradient-to-r from-[#10b981] to-blue-600 rounded-2xl blur opacity-20 animate-pulse"></div><div className="relative bg-[#1e293b] rounded-2xl p-2 shadow-2xl border border-[#334155]"><div className="bg-[#0f172a] rounded-xl overflow-hidden border border-[#334155] p-6 flex flex-col items-center justify-center h-80 relative"><div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5"></div><Activity className="text-[#10b981] mx-auto mb-4 animate-float" size={64} /><h3 className="text-white font-bold text-2xl mb-1">System Protected</h3><p className="text-slate-500">Scanning 1,240 Data Points...</p><div className="w-full max-w-xs h-1 bg-[#334155] mt-6 rounded-full overflow-hidden"><motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2, repeat: Infinity }} className="h-full bg-[#10b981]"></motion.div></div></div></div></motion.div>
        </div>
      </header>

      <section id="features" className="py-24 bg-[#0f172a] border-t border-[#334155]">
         <div className="max-w-7xl mx-auto px-6"><div className="text-center max-w-2xl mx-auto mb-16"><h2 className="text-3xl font-bold text-white">Why Traditional Methods Fail</h2></div><div className="grid md:grid-cols-3 gap-8">{[{ icon: AlertTriangle, title: "Reactive Firefighting", desc: "Solving problems late costs 10x more." }, { icon: Clock, title: "Manual Data Entry", desc: "Wasting 40% of time updating excel sheets." }, { icon: Lock, title: "Compliance Blindspots", desc: "Unverified vendors put business at risk." }].map((f, i) => (<div key={i} className="bg-[#1e293b] p-8 rounded-2xl shadow-lg border border-[#334155] hover:border-[#10b981] transition-colors group"><div className="w-12 h-12 bg-[#0f172a] rounded-xl flex items-center justify-center mb-6 text-slate-400 group-hover:text-[#10b981] transition-colors"><f.icon size={24}/></div><h3 className="text-xl font-bold text-white mb-3">{f.title}</h3><p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p></div>))}</div></div>
      </section>

      <section id="how" className="py-24 bg-[#0b1120] relative">
         <div className="max-w-7xl mx-auto px-6">
           <div className="text-center mb-16"><h2 className="text-3xl font-bold text-white">From Data to Decision in 4 Steps</h2><p className="text-slate-400 mt-4">Our AI engine works silently in the background.</p></div>
           <div className="relative grid md:grid-cols-4 gap-8"><div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-[#10b981]/0 via-[#10b981]/50 to-[#10b981]/0 -z-10"></div>{[{ step: "01", title: "Connect", desc: "Sync with your ERP & APIs.", icon: Network }, { step: "02", title: "Analyze", desc: "AI scans for patterns.", icon: Cpu }, { step: "03", title: "Detect", desc: "Identify risks early.", icon: Layers }, { step: "04", title: "Resolve", desc: "Automated alerts sent.", icon: CheckCircle2 }].map((s, i) => (<div key={i} className="text-center group relative"><div className="w-24 h-24 mx-auto bg-[#1e293b] rounded-full border-4 border-[#0b1120] flex items-center justify-center mb-6 shadow-xl relative z-10 group-hover:border-[#10b981] transition-colors"><s.icon size={32} className="text-[#10b981]" /><span className="absolute -top-2 -right-2 w-8 h-8 bg-[#10b981] rounded-full flex items-center justify-center text-[#064e3b] font-bold text-sm">{s.step}</span></div><h3 className="text-xl font-bold text-white mb-2">{s.title}</h3><p className="text-slate-400 text-sm">{s.desc}</p></div>))}</div>
         </div>
      </section>

      <section id="pricing" className="py-24 bg-[#0f172a] border-t border-[#334155]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16"><h2 className="text-3xl font-bold text-white">Choose Your Plan</h2><p className="text-slate-400 mt-4">Start for free, scale when you need to.</p></div>
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-[#1e293b] p-8 rounded-2xl border border-[#334155] hover:border-[#10b981] transition-all flex flex-col"><div className="mb-4 text-[#10b981] font-bold text-sm uppercase tracking-wide">Starter</div><h3 className="text-3xl font-bold text-white mb-2">Free</h3><p className="text-slate-400 text-sm mb-6">Perfect for small teams to try the platform.</p><div className="text-4xl font-bold text-white mb-6">$0<span className="text-lg text-slate-500 font-normal">/mo</span></div><ul className="space-y-3 mb-8 flex-1"><li className="flex gap-2 text-sm text-slate-300"><Check size={16} className="text-[#10b981]"/> 50 SKUs Limit</li><li className="flex gap-2 text-sm text-slate-300"><Check size={16} className="text-[#10b981]"/> Basic Dashboard</li><li className="flex gap-2 text-sm text-slate-300"><Check size={16} className="text-[#10b981]"/> 1 User Account</li></ul><button onClick={() => onStart({name: 'Free Starter'})} className="w-full py-3 rounded-xl border border-[#334155] text-white hover:bg-[#334155] font-bold transition-colors">Start for Free</button></div>
            <div className="bg-[#1e293b] p-8 rounded-2xl border-2 border-[#10b981] shadow-2xl shadow-[#10b981]/20 relative flex flex-col transform md:-translate-y-4"><div className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#10b981] text-[#064e3b] px-4 py-1 rounded-b-lg text-xs font-bold uppercase tracking-wide">Most Popular</div><div className="mb-4 text-[#10b981] font-bold text-sm uppercase tracking-wide mt-4">Growth</div><h3 className="text-3xl font-bold text-white mb-2">Standard</h3><p className="text-slate-400 text-sm mb-6">For growing businesses needing AI insights.</p><div className="text-4xl font-bold text-white mb-6">$499<span className="text-lg text-slate-500 font-normal">/mo</span></div><ul className="space-y-3 mb-8 flex-1"><li className="flex gap-2 text-sm text-slate-300"><Check size={16} className="text-[#10b981]"/> Unlimited SKUs</li><li className="flex gap-2 text-sm text-slate-300"><Check size={16} className="text-[#10b981]"/> AI Risk Predictions</li><li className="flex gap-2 text-sm text-slate-300"><Check size={16} className="text-[#10b981]"/> 5 User Accounts</li><li className="flex gap-2 text-sm text-slate-300"><Check size={16} className="text-[#10b981]"/> Priority Support</li></ul><button onClick={() => onStart({name: 'Standard Growth'})} className="w-full py-3 rounded-xl bg-[#10b981] text-white hover:bg-[#059669] font-bold transition-colors">Get Started</button></div>
            <div className="bg-[#1e293b] p-8 rounded-2xl border border-[#334155] hover:border-[#10b981] transition-all flex flex-col"><div className="mb-4 text-[#10b981] font-bold text-sm uppercase tracking-wide">Enterprise</div><h3 className="text-3xl font-bold text-white mb-2">Custom</h3><p className="text-slate-400 text-sm mb-6">Tailored solutions for global organizations.</p><div className="text-4xl font-bold text-white mb-6">Contact Us</div><ul className="space-y-3 mb-8 flex-1"><li className="flex gap-2 text-sm text-slate-300"><Check size={16} className="text-[#10b981]"/> Dedicated Server</li><li className="flex gap-2 text-sm text-slate-300"><Check size={16} className="text-[#10b981]"/> Custom API Access</li><li className="flex gap-2 text-sm text-slate-300"><Check size={16} className="text-[#10b981]"/> SSO & Advanced Security</li></ul><button className="w-full py-3 rounded-xl border border-[#334155] text-white hover:bg-[#334155] font-bold transition-colors">Contact Sales</button></div>
          </div>
        </div>
      </section>

      <section id="calculator" className="py-24 bg-[#0b1120] relative">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[#10b981]/5 blur-[150px] rounded-full -z-10"></div>
         <div className="max-w-7xl mx-auto px-6"><CalculatorWidget /></div>
      </section>

      <footer className="bg-[#0f172a] py-12 text-center text-slate-500 text-sm border-t border-[#334155]">
        <p className="mb-4 flex justify-center items-center gap-2"><ShieldCheck size={16}/> MasterZone AI Platform</p>
        © 2026 Master Your Zone AI. All rights reserved.
      </footer>
    </div>
  );
};

// --- MAIN APP ENTRY ---
const App = () => {
  const [view, setView] = useState('landing');
  const [userData, setUserData] = useState(null);
  const [plan, setPlan] = useState(null);

  const handleStart = (selectedPlan = null) => { 
    if (selectedPlan) setPlan(selectedPlan);
    window.scrollTo(0,0); 
    setView('auth'); 
  };
  const handleLogin = (data) => { 
    // التعديل السحري: امسح الداتا القديمة فوراً عند الدخول
    localStorage.removeItem('masterzone_inventory');
    localStorage.removeItem('masterzone_contracts');
    
    setUserData(data); 
    setView('dashboard'); 
  };
  const handleLogout = () => { setUserData(null); setView('landing'); };

  if (view === 'auth') return <AuthScreen onComplete={handleLogin} />;
  if (view === 'dashboard') return <Dashboard userData={userData} plan={plan || { name: 'Professional' }} onLogout={handleLogout} />;
  return <LandingPage onStart={handleStart} />;
};

export default App;
