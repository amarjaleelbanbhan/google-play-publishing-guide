import { useMemo, useState } from 'react';
import { GUIDE_STEPS } from '../data/guideSteps';
import { FAQ_DATA } from '../data/faqData';
import { RESOURCES_DATA } from '../data/resourcesData';

export interface SearchResultItem {
  type: 'step' | 'faq' | 'resource';
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  category: string;
  targetId: string;
}

export function useSearch() {
  const [query, setQuery] = useState('');

  const searchIndex = useMemo(() => {
    const list: SearchResultItem[] = [];

    // Index Guide Steps
    GUIDE_STEPS.forEach((step) => {
      list.push({
        type: 'step',
        id: `search-step-${step.id}`,
        title: step.title,
        subtitle: step.summary,
        badge: step.badgeText || `Step ${step.stepNumber}`,
        category: step.phaseTitle,
        targetId: step.id,
      });
    });

    // Index FAQs
    FAQ_DATA.forEach((faq) => {
      list.push({
        type: 'faq',
        id: `search-faq-${faq.id}`,
        title: faq.question,
        subtitle: faq.answer,
        badge: 'FAQ',
        category: faq.category,
        targetId: faq.relatedStepId || faq.id,
      });
    });

    // Index Resources
    RESOURCES_DATA.forEach((res) => {
      list.push({
        type: 'resource',
        id: `search-res-${res.id}`,
        title: res.title,
        subtitle: res.description,
        badge: res.badge || 'Resource',
        category: res.category,
        targetId: res.url,
      });
    });

    return list;
  }, []);

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    return searchIndex.filter((item) => {
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchSubtitle = item.subtitle.toLowerCase().includes(q);
      const matchCategory = item.category.toLowerCase().includes(q);
      return matchTitle || matchSubtitle || matchCategory;
    }).slice(0, 15);
  }, [query, searchIndex]);

  return {
    query,
    setQuery,
    results: filteredResults,
  };
}
