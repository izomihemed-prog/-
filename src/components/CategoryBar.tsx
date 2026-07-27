import React from 'react';
import { 
  Sun, 
  Car, 
  Home, 
  Smartphone, 
  Armchair, 
  Briefcase, 
  ShoppingBag, 
  Tractor,
  Grid
} from 'lucide-react';
import { CATEGORIES } from '../data/syriaData';

interface CategoryBarProps {
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Sun: <Sun className="w-4 h-4 text-amber-400" />,
  Car: <Car className="w-4 h-4 text-blue-400" />,
  Home: <Home className="w-4 h-4 text-emerald-400" />,
  Smartphone: <Smartphone className="w-4 h-4 text-purple-400" />,
  Armchair: <Armchair className="w-4 h-4 text-orange-400" />,
  Briefcase: <Briefcase className="w-4 h-4 text-teal-400" />,
  ShoppingBag: <ShoppingBag className="w-4 h-4 text-pink-400" />,
  Tractor: <Tractor className="w-4 h-4 text-green-400" />
};

export const CategoryBar: React.FC<CategoryBarProps> = ({
  selectedCategory,
  onSelectCategory
}) => {
  return (
    <div className="bg-[#0b0b0b] border-b border-[#1f1f1f] py-3 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none scroll-smooth">
          
          {/* 'All' Category Option */}
          <button
            onClick={() => onSelectCategory('all')}
            className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition border ${
              selectedCategory === 'all'
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-extrabold shadow-md shadow-amber-500/10'
                : 'bg-[#141414] text-slate-300 border-[#282828] hover:bg-[#1f1f1f] hover:text-white'
            }`}
          >
            <Grid className={`w-4 h-4 ${selectedCategory === 'all' ? 'text-slate-950' : 'text-amber-400'}`} />
            <span>جميع الأقسام</span>
          </button>

          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition border ${
                  isSelected
                    ? 'bg-amber-500/15 text-amber-300 border-amber-500/50 ring-1 ring-amber-500/30'
                    : 'bg-[#141414] text-slate-300 border-[#282828] hover:bg-[#1c1c1c] hover:border-[#383838]'
                }`}
              >
                <span>{iconMap[cat.icon]}</span>
                <span>{cat.nameAr}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  isSelected ? 'bg-amber-500 text-slate-950 font-black' : 'bg-[#222222] text-slate-400'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
