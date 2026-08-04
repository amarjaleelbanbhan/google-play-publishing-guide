import React, { useState } from 'react';
import { RESOURCES_DATA } from '../../data/resourcesData';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import {
  Library,
  ExternalLink,
  ShieldAlert,
  LayoutDashboard,
  Binary,
  Cpu,
  Users,
  FileText,
  Trash2,
  Palette,
  Activity,
  Star,
  CreditCard,
  Building2,
} from 'lucide-react';

export const ResourcesView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = Array.from(new Set(RESOURCES_DATA.map((r) => r.category)));

  const filteredResources = RESOURCES_DATA.filter((r) =>
    selectedCategory === 'all' ? true : r.category === selectedCategory
  );

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert':
        return <ShieldAlert className="w-5 h-5 text-rose-500" />;
      case 'LayoutDashboard':
        return <LayoutDashboard className="w-5 h-5 text-blue-500" />;
      case 'Binary':
        return <Binary className="w-5 h-5 text-indigo-500" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-emerald-500" />;
      case 'Users':
        return <Users className="w-5 h-5 text-amber-500" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-cyan-500" />;
      case 'Trash2':
        return <Trash2 className="w-5 h-5 text-rose-400" />;
      case 'Palette':
        return <Palette className="w-5 h-5 text-purple-500" />;
      case 'Activity':
        return <Activity className="w-5 h-5 text-emerald-400" />;
      case 'Star':
        return <Star className="w-5 h-5 text-amber-400" />;
      case 'CreditCard':
        return <CreditCard className="w-5 h-5 text-blue-400" />;
      case 'Building2':
        return <Building2 className="w-5 h-5 text-zinc-400" />;
      default:
        return <Library className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-3">
        <Badge variant="blue" icon={<Library className="w-3.5 h-3.5" />}>
          Developer Resource Hub
        </Badge>
        <h1 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          Official Google Play & Android Resources
        </h1>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
          Direct links to official Play Console portals, policy specifications, NDK guides, graphic templates, and compliance forms.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            selectedCategory === 'all'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
          }`}
        >
          All Resources ({RESOURCES_DATA.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Resource Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((res) => (
          <a
            key={res.id}
            href={res.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
          >
            <Card hoverEffect={true} className="h-full flex flex-col justify-between group-hover:border-blue-500/50">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/60">
                    {getIcon(res.iconName)}
                  </div>
                  {res.badge && <Badge variant="blue">{res.badge}</Badge>}
                </div>

                <h3 className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {res.title}
                </h3>
                <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {res.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/60 flex items-center justify-between text-xs font-semibold text-blue-600 dark:text-blue-400">
                <span>{res.category}</span>
                <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </Card>
          </a>
        ))}
      </div>
    </div>
  );
};
