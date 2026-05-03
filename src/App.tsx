/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  ShoppingBag, 
  DollarSign, 
  Package, 
  TrendingUp, 
  User, 
  ShieldCheck, 
  ChevronRight, 
  Search,
  Bell,
  Menu,
  CreditCard,
  History,
  Settings,
  Zap
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Types ---
type MenuType = 'home' | 'buy' | 'sell' | 'requests' | 'profile' | 'admin';

interface Skin {
  id: string;
  name: string;
  type: string;
  price: number;
  rarity: 'common' | 'uncommon' | 'rare' | 'mythical' | 'legendary' | 'ancient';
  image: string;
  float: string;
}

const RarityBadge = ({ rarity }: { rarity: Skin['rarity'] }) => {
  const colors = {
    common: 'bg-gray-500 text-white',
    uncommon: 'bg-blue-500 text-white',
    rare: 'bg-purple-500 text-white',
    mythical: 'bg-fuchsia-600 text-white',
    legendary: 'bg-pink-600 text-white',
    ancient: 'bg-red-600 text-white',
  };
  return (
    <span className={cn("text-[10px] px-1.5 py-0.5 rounded-sm uppercase font-black tracking-wider shadow-sm", colors[rarity] || colors.common)}>
      {rarity}
    </span>
  );
};

const EmptyState = ({ title, subtitle, icon: Icon }: { title: string, subtitle: string, icon: any }) => (
  <div className="flex flex-col items-center justify-center text-center py-20 px-6 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center border border-white/10 relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 blur-xl opacity-50" />
      <Icon className="w-10 h-10 text-white/20 group-hover:text-neon-purple/50 transition-colors" />
    </div>
    <div className="space-y-2">
      <h3 className="text-xl font-display font-black uppercase italic tracking-tight text-glow-purple">{title}</h3>
      <p className="text-sm text-white/40 max-w-[240px] mx-auto leading-relaxed">{subtitle}</p>
    </div>
    {/* Decorative element */}
    <div className="flex gap-1 mt-4">
      <div className="w-12 h-0.5 bg-blue-500/30 rounded-full" />
      <div className="w-4 h-0.5 bg-red-500/30 rounded-full" />
      <div className="w-12 h-0.5 bg-green-500/30 rounded-full" />
    </div>
  </div>
);

// --- Components ---

const Header = ({ activeMenu, setMenu }: { activeMenu: MenuType, setMenu: (m: MenuType) => void }) => (
  <header className="sticky top-0 z-50 w-full px-4 py-4 flex items-center justify-between glass-card border-b border-white/5">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-purple to-neon-blue p-[2px] flex items-center justify-center shadow-lg shadow-neon-purple/20">
        <div className="w-full h-full rounded-full bg-dark-bg flex items-center justify-center overflow-hidden text-glow-purple">
           <Zap className="w-5 h-5 text-white" />
        </div>
      </div>
      <div>
        <h1 className="font-display font-bold text-lg tracking-tight leading-none uppercase italic">Skinlar Bozori</h1>
        <p className="text-[10px] text-white/40 uppercase tracking-[2px] mt-1 flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse" /> Global Marketplace
        </p>
      </div>
    </div>
    <div className="flex items-center gap-2">
      <button className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-colors relative">
        <Bell className="w-5 h-5 text-white/70" />
        <span className="absolute top-2 right-2 w-2 h-2 bg-neon-blue rounded-full" />
      </button>
      <button 
        onClick={() => setMenu('profile')}
        className={cn(
          "w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border transition-all",
          activeMenu === 'profile' ? "border-neon-purple bg-neon-purple/10" : "border-white/10 hover:bg-neon-purple/20 hover:border-neon-purple/50 text-white/70"
        )}
      >
        <User className="w-5 h-5" />
      </button>
    </div>
  </header>
);

const Navbar = ({ activeMenu, setMenu }: { activeMenu: MenuType, setMenu: (m: MenuType) => void }) => {
  const items = [
    { id: 'home', icon: Home, label: 'Asosiy' },
    { id: 'buy', icon: ShoppingBag, label: 'Sotib olish' },
    { id: 'sell', icon: DollarSign, label: 'Sotish' },
    { id: 'requests', icon: History, label: 'Arizalar' },
    { id: 'profile', icon: User, label: 'Profil' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 pt-2 bg-gradient-to-t from-black via-black/95 to-transparent">
      <div className="max-w-md mx-auto flex items-center justify-around glass-card rounded-3xl p-2 border-white/10 shadow-2xl">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setMenu(item.id as MenuType)}
            className={cn(
              "relative flex flex-col items-center justify-center w-14 h-14 rounded-2xl transition-all duration-300",
              activeMenu === item.id ? "text-neon-purple" : "text-white/40 hover:text-white/60"
            )}
          >
            {activeMenu === item.id && (
              <motion.div 
                layoutId="nav-bg"
                className="absolute inset-0 bg-neon-purple/10 rounded-2xl border border-neon-purple/20"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            <item.icon className={cn("w-5 h-5 mb-1 relative z-10", activeMenu === item.id && "drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]")} />
            <span className="text-[8px] font-bold uppercase tracking-tighter relative z-10">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

// --- Pages ---

const HomeView = ({ setMenu }: { setMenu: (m: MenuType) => void }) => (
  <div className="space-y-6 pb-32">
    {/* Hero Section */}
    <div className="relative h-56 rounded-3xl overflow-hidden group border border-white/5 shadow-2xl">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-transparent to-neon-purple/30 z-10" />
      <div className="absolute inset-0 bg-black/60 z-0" />
      <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover grayscale opacity-30 transition-transform duration-1000 group-hover:scale-110" alt="Hero" />
      
      <div className="relative z-20 p-8 h-full flex flex-col justify-end">
        <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/10">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-widest text-white/80">Skinlar Bozori | Live</span>
        </div>
        <h2 className="text-4xl font-display font-black uppercase italic tracking-tighter leading-none mb-4">CS2 Skinlar <br/> Olamiga Xush <br/> Kelibsiz</h2>
        <div className="flex gap-3">
          <button onClick={() => setMenu('buy')} className="px-6 py-3 bg-neon-purple text-white text-[10px] font-black rounded-xl uppercase tracking-[2px] shadow-lg shadow-neon-purple/20 hover:scale-105 transition-all">Boshlash</button>
          <button onClick={() => setMenu('admin')} className="px-6 py-3 bg-white/5 backdrop-blur-md text-white text-[10px] font-black rounded-xl border border-white/10 uppercase tracking-[2px] hover:bg-white/10 transition-all">Admin panel</button>
        </div>
      </div>
    </div>

    {/* Uzbekistan Banner */}
    <div className="relative overflow-hidden p-6 rounded-3xl glass-card border-white/5">
       <div className="absolute top-0 left-0 w-full h-1 flex">
          <div className="flex-1 bg-blue-400/50" />
          <div className="w-4 bg-red-400/50" />
          <div className="flex-1 bg-white/20" />
          <div className="w-4 bg-red-400/50" />
          <div className="flex-1 bg-green-400/50" />
       </div>
       <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-display font-black uppercase italic italic tracking-wider mb-1">O'zbekiston Bo'ylab</h4>
            <p className="text-[10px] text-white/40 uppercase tracking-widest">Ishonchli va tezkor savdo tizimi</p>
          </div>
          <Zap className="w-8 h-8 text-neon-blue/40" />
       </div>
    </div>

    {/* Big Menu Buttons */}
    <div className="grid grid-cols-2 gap-4">
      <MenuCard 
        title="Market" 
        subtitle="Sotib olish" 
        icon={ShoppingBag} 
        color="from-neon-blue" 
        onClick={() => setMenu('buy')}
      />
      <MenuCard 
        title="Sotish" 
        subtitle="Skin qo'shish" 
        icon={DollarSign} 
        color="from-neon-purple" 
        onClick={() => setMenu('sell')}
      />
      <MenuCard 
        title="Arizalar" 
        subtitle="Status" 
        icon={History} 
        color="from-yellow-400" 
        onClick={() => setMenu('requests')}
      />
      <MenuCard 
        title="Profil" 
        subtitle="Balans" 
        icon={User} 
        color="from-emerald-400" 
        onClick={() => setMenu('profile')}
      />
    </div>
  </div>
);

const MenuCard = ({ title, subtitle, icon: Icon, color, onClick }: any) => (
  <button 
    onClick={onClick}
    className="relative h-32 rounded-3xl glass-card p-5 flex flex-col justify-between items-start text-left group overflow-hidden border-white/5 hover:border-white/20 transition-all shadow-lg active:scale-95"
  >
    <div className={cn("absolute -top-10 -right-10 w-28 h-28 bg-gradient-to-br opacity-5 blur-3xl rounded-full group-hover:opacity-20 transition-opacity", color)} />
    <div className={cn("w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 group-hover:border-white/20 transition-all", color)}>
      <Icon className="w-6 h-6 text-white/80" />
    </div>
    <div>
      <p className="text-[9px] uppercase font-bold text-white/30 tracking-[1.5px] mb-1">{subtitle}</p>
      <h3 className="text-base font-display font-black uppercase italic tracking-tight">{title}</h3>
    </div>
  </button>
);

const BuyView = ({ skins, isLoading }: { skins: Skin[], isLoading: boolean }) => (
  <div className="space-y-6 pb-32">
     <div className="flex items-center justify-between px-2">
        <h2 className="text-3xl font-display font-black uppercase italic tracking-tighter text-glow-blue">Sotib olish</h2>
        <div className="flex gap-2">
          <button className="p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            <Search className="w-5 h-5 text-white/60" />
          </button>
          <button className="p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            <Menu className="w-5 h-5 text-white/60" />
          </button>
        </div>
     </div>

     {isLoading ? (
       <div className="space-y-4 px-2">
         {[1, 2, 3].map(i => (
           <div key={i} className="h-40 glass-card rounded-3xl border-white/5 animate-pulse flex items-center p-6 gap-6">
              <div className="w-24 h-24 bg-white/5 rounded-2xl" />
              <div className="flex-1 space-y-3">
                 <div className="h-4 w-3/4 bg-white/5 rounded" />
                 <div className="h-3 w-1/2 bg-white/5 rounded opacity-50" />
                 <div className="h-6 w-1/4 bg-white/5 rounded pt-2" />
              </div>
           </div>
         ))}
       </div>
     ) : skins.length === 0 ? (
       <EmptyState 
         title="Hozircha skinlar mavjud emas" 
         subtitle="Tez orada marketda yangi skinlar qo'shiladi. Bizni kuzatib boring!" 
         icon={ShoppingBag} 
       />
     ) : (
       <div className="grid grid-cols-1 gap-4 px-2">
          {skins.map((skin) => (
            <div key={skin.id} className="relative glass-card rounded-[32px] p-4 border-white/5 hover:border-neon-blue/30 transition-all group flex items-center gap-6 shadow-xl">
               <div className="relative w-32 h-24 flex-shrink-0 bg-white/5 rounded-2xl flex items-center justify-center p-2 overflow-hidden group-hover:bg-white/10 transition-colors">
                  <img 
                    src={skin.image} 
                    className="w-full h-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-110" 
                    alt={skin.name} 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
               </div>
               
               <div className="flex-1 min-w-0 pr-2">
                  <div className="flex items-center gap-2 mb-1.5">
                    <RarityBadge rarity={skin.rarity} />
                  </div>
                  <h4 className="text-sm font-black text-white truncate uppercase italic italic tracking-tight">{skin.name}</h4>
                  <div className="flex items-end justify-between mt-3">
                    <p className="text-lg font-display font-black text-neon-blue leading-none">${skin.price.toLocaleString()}</p>
                    <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-neon-purple hover:border-neon-purple hover:text-white transition-all shadow-lg active:scale-95">Sotish</button>
                  </div>
               </div>
            </div>
          ))}
       </div>
     )}
  </div>
);

const SellView = () => (
  <div className="space-y-6 pb-32">
     <h2 className="text-3xl font-display font-black uppercase italic tracking-tighter px-2">Sotish</h2>
     <EmptyState 
       title="Hozircha sotish tizimi yopiq" 
       subtitle="Skinlaringizni sotish tizimi tez orada faollashadi. Admin panel orqali skin qo'shish imkoniyatini kuting." 
       icon={DollarSign} 
     />
  </div>
);

const RequestsView = () => (
  <div className="space-y-6 pb-32">
     <h2 className="text-3xl font-display font-black uppercase italic tracking-tighter px-2">Mening arizalarim</h2>
     <EmptyState 
       title="Arizalar mavjud emas" 
       subtitle="Siz hali skin sotib olish yoki sotish uchun ariza bermagansiz." 
       icon={History} 
     />
  </div>
);

const ProfileView = ({ setMenu }: { setMenu: (m: MenuType) => void }) => (
  <div className="space-y-6 pb-32 px-2">
     <div className="relative rounded-[40px] glass-card p-10 border-white/10 overflow-hidden flex flex-col items-center">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-red-400 to-green-400" />
        <div className="relative mb-6">
           <div className="w-28 h-28 rounded-full border-[6px] border-neon-purple p-1 bg-dark-bg rotate-3 hover:rotate-0 transition-transform">
             <div className="w-full h-full rounded-full bg-white/10 flex items-center justify-center text-4xl font-display font-black uppercase italic">SA</div>
           </div>
           <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-2xl bg-neon-blue flex items-center justify-center border-4 border-dark-bg shadow-lg shadow-neon-blue/20">
             <Zap className="w-5 h-5 text-white" />
           </div>
        </div>
        <h2 className="text-2xl font-display font-black uppercase italic mb-1">Foydalanuvchi</h2>
        <p className="text-[10px] text-white/40 uppercase tracking-[4px] mb-8">Skinlar Bozori | Member</p>
        
        <div className="w-full grid grid-cols-2 gap-4 mb-8">
           <div className="bg-white/5 rounded-3xl p-5 border border-white/5 text-center">
              <p className="text-[9px] text-white/30 uppercase font-black tracking-widest mb-1">ID raqami</p>
              <p className="text-lg font-mono font-bold text-white/80">#00001</p>
           </div>
           <div className="bg-white/5 rounded-3xl p-5 border border-white/5 text-center">
              <p className="text-[9px] text-white/30 uppercase font-black tracking-widest mb-1">Status</p>
              <p className="text-lg font-display font-black text-neon-blue uppercase italic italic">Active</p>
           </div>
        </div>

        <button className="w-full py-4 bg-white text-black font-black uppercase tracking-[4px] text-xs rounded-2xl hover:bg-neon-purple hover:text-white transition-all shadow-xl active:scale-95">
          Botdan foydalanish
        </button>
     </div>

     <div className="space-y-3">
        <ProfileItem icon={CreditCard} label="To'lov tizimi" subLabel="Balansni to'ldirish" />
        <ProfileItem icon={ShieldCheck} label="Xavfsizlik" subLabel="2FA bog'lash" />
        <ProfileItem icon={Settings} label="Sozlamalar" subLabel="Interfeysni sozlash" />
        <ProfileItem icon={ShieldCheck} label="Admin Panel" subLabel="Boshqaruv oynasi" onClick={() => setMenu('admin')} />
     </div>
  </div>
);

const ProfileItem = ({ icon: Icon, label, subLabel, color = "text-white/70", onClick }: any) => (
  <button 
    onClick={onClick}
    className="flex items-center justify-between p-5 glass-card rounded-3xl border-white/5 hover:border-white/20 transition-all text-left shadow-lg active:scale-[0.98]"
  >
    <div className="flex items-center gap-5">
      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5">
        <Icon className={cn("w-6 h-6", color)} />
      </div>
      <div>
        <p className="text-sm font-black text-white uppercase italic italic tracking-tight">{label}</p>
        <p className="text-[9px] text-white/30 uppercase font-bold tracking-widest">{subLabel}</p>
      </div>
    </div>
    <ChevronRight className="w-5 h-5 text-white/10" />
  </button>
);

const AdminView = () => {
  const [view, setView] = useState<'dashboard' | 'skins' | 'users' | 'requests' | 'buys' | 'sells'>('dashboard');
  const [stats, setStats] = useState<any>(null);
  const [data, setData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/admin/stats');
      const json = await res.json();
      setStats(json);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchData = async (type: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/admin/${type}`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (view === 'dashboard') fetchStats();
    else if (view === 'skins') fetchAdminSkins();
    else fetchData(view);
  }, [view]);

  const fetchAdminSkins = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/inventory');
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (view === 'dashboard') {
    return (
      <div className="space-y-6 pb-32">
        <div className="px-2 flex items-center justify-between">
           <div>
              <h2 className="text-3xl font-display font-black uppercase italic tracking-tighter text-glow-purple">Admin Dashboard</h2>
              <p className="text-[10px] text-white/40 uppercase tracking-[2px] mt-1">Bozor boshqaruv tizimi</p>
           </div>
           <button onClick={() => setView('skins')} className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
              <Package className="w-6 h-6 text-neon-blue" />
           </button>
        </div>
        
        <div className="grid grid-cols-2 gap-4 px-2">
           <div className="glass-card rounded-3xl p-6 border-neon-purple/20 shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:scale-125 transition-transform">
                 <TrendingUp className="w-10 h-10" />
              </div>
              <p className="text-[10px] text-white/40 uppercase font-black mb-2 tracking-widest">Jami Savdo</p>
              <h3 className="text-2xl font-display font-black tracking-tighter text-neon-blue">${stats?.totalSales?.toLocaleString() || '0'}</h3>
           </div>
           <div className="glass-card rounded-3xl p-6 border-neon-blue/20 shadow-lg relative overflow-hidden group" onClick={() => setView('users')}>
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:scale-125 transition-transform">
                 <User className="w-10 h-10" />
              </div>
              <p className="text-[10px] text-white/40 uppercase font-black mb-2 tracking-widest">Foydalanuvchilar</p>
              <h3 className="text-2xl font-display font-black tracking-tighter text-neon-purple">{stats?.users || '0'} ta</h3>
           </div>
        </div>

        <div className="grid grid-cols-2 gap-3 px-2">
           <button onClick={() => setView('requests')} className="glass-card rounded-2xl p-4 border-white/5 flex items-center justify-between text-left">
              <div>
                 <p className="text-[8px] text-white/30 uppercase font-black tracking-widest mb-0.5">Arizalar</p>
                 <p className="text-sm font-display font-black leading-none">{stats?.activeRequests || '0'}</p>
              </div>
              <History className="w-5 h-5 text-neon-blue" />
           </button>
           <button onClick={() => setView('buys')} className="glass-card rounded-2xl p-4 border-white/5 flex items-center justify-between text-left">
              <div>
                 <p className="text-[8px] text-white/30 uppercase font-black tracking-widest mb-0.5">Sotilganlar</p>
                 <p className="text-sm font-display font-black leading-none">{stats?.historyCount || '0'}</p>
              </div>
              <ShoppingBag className="w-5 h-5 text-neon-purple" />
           </button>
        </div>

        <div className="px-2 pt-4">
           <div className="p-8 glass-card border-white/10 rounded-[40px] text-center space-y-4">
              <ShieldCheck className="w-12 h-12 text-neon-blue mx-auto opacity-50" />
              <p className="text-[10px] text-white/40 uppercase font-black tracking-widest">Tizim xavfsizligi faol</p>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-32">
      <div className="px-2 flex items-center gap-4">
        <button onClick={() => setView('dashboard')} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
            <ChevronRight className="w-5 h-5 rotate-180" />
        </button>
        <div>
          <h2 className="text-2xl font-display font-black uppercase italic tracking-tighter">{view}</h2>
          <p className="text-[10px] text-white/40 uppercase tracking-[2px]">Admin Panel / {view}</p>
        </div>
      </div>

      <div className="px-2 space-y-4">
        {isLoading ? (
          <div className="py-20 text-center animate-pulse">Yuklanmoqda...</div>
        ) : data.length === 0 ? (
          <EmptyState title="Ma'lumot topilmadi" subtitle="Ushbu bo'limda hozircha hech qanday ma'lumot mavjud emas." icon={Package} />
        ) : view === 'skins' ? (
           <div className="grid grid-cols-1 gap-4">
             {data.map((skin) => (
               <div key={skin.id} className="relative glass-card rounded-[32px] p-4 border-white/5 flex items-center gap-6 shadow-xl">
                  <div className="w-24 h-20 bg-white/5 rounded-2xl flex items-center justify-center p-2">
                     <img src={skin.image} className="w-full h-full object-contain" alt={skin.name} referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 min-w-0">
                     <p className="text-[8px] text-white/30 uppercase font-bold mb-1 tracking-widest">{skin.rarity}</p>
                     <h4 className="text-sm font-black text-white truncate uppercase italic italic">{skin.name}</h4>
                     <p className="text-xs font-display font-black text-neon-blue mt-2">${skin.price}</p>
                  </div>
               </div>
             ))}
           </div>
        ) : view === 'users' ? (
           <div className="space-y-3">
             {data.map((user) => (
               <div key={user.id} className="glass-card rounded-2xl p-4 border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-neon-purple/10 flex items-center justify-center text-xs font-black border border-neon-purple/20">
                       {user.first_name?.[0]?.toUpperCase() || '?'}
                    </div>
                    <div>
                       <p className="text-xs font-black uppercase italic italic">@{user.username || 'noma\'lum'}</p>
                       <p className="text-[10px] text-white/40">{user.first_name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                     <p className="text-xs font-display font-black text-neon-blue">${user.balance || '0'}</p>
                     <p className="text-[8px] text-white/20 uppercase font-bold">Balans</p>
                  </div>
               </div>
             ))}
           </div>
        ) : (
          data.map((item, idx) => (
            <div key={idx} className="glass-card rounded-2xl p-4 border-white/5 text-[10px]">
               <pre className="whitespace-pre-wrap font-mono text-white/70 overflow-hidden">{JSON.stringify(item, null, 2)}</pre>
            </div>
          ))
        )}
      </div>
    </div>
  );
};


const AdminTinyCard = ({ icon: Icon, label, value }: any) => (
  <div className="glass-card rounded-2xl p-4 border-white/5 flex items-center justify-between">
     <div>
        <p className="text-[8px] text-white/30 uppercase font-black tracking-widest mb-0.5">{label}</p>
        <p className="text-sm font-display font-black leading-none">{value}</p>
     </div>
     <Icon className="w-5 h-5 text-white/10" />
  </div>
);

// --- Main App ---

export default function App() {
  const [activeMenu, setMenu] = useState<MenuType>('home');
  const [skins, setSkins] = useState<Skin[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    document.body.style.overscrollBehavior = 'none';
    return () => {
      document.body.style.overscrollBehavior = 'auto';
    };
  }, []);

  const fetchInventory = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/inventory');
      const data = await response.json();
      if (Array.isArray(data)) {
        setSkins(data);
      }
    } catch (error) {
      console.error('Failed to fetch inventory:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (activeMenu === 'buy') {
      fetchInventory();
    }
  }, [activeMenu]);

  return (
    <div className="min-h-screen max-w-lg mx-auto bg-dark-bg selection:bg-neon-purple selection:text-white pb-20">
      <Header activeMenu={activeMenu} setMenu={setMenu} />

      <main className="px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMenu}
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeMenu === 'home' && <HomeView setMenu={setMenu} />}
            {activeMenu === 'buy' && <BuyView skins={skins} isLoading={isLoading} />}
            {activeMenu === 'sell' && <SellView />}
            {activeMenu === 'requests' && <RequestsView />}
            {activeMenu === 'profile' && <ProfileView setMenu={setMenu} />}
            {activeMenu === 'admin' && <AdminView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Navbar activeMenu={activeMenu} setMenu={setMenu} />
      
      {/* Background Glows */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[5%] -left-[10%] w-[50%] h-[40%] bg-neon-purple/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[5%] -right-[10%] w-[50%] h-[40%] bg-neon-blue/10 blur-[150px] rounded-full" />
      </div>
    </div>
  );
}
