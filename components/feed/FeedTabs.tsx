// components/feed/FeedTabs.tsx
'use client';

import { useState } from 'react';
import { Flame, MapPin, Clock } from 'lucide-react';

const tabs = [
  { id: 'terbaru', label: 'Terbaru', icon: <Clock className="w-4 h-4" /> },
  { id: 'terpopuler', label: 'Terpopuler', icon: <Flame className="w-4 h-4" /> },
  { id: 'terdekat', label: 'Terdekat', icon: <MapPin className="w-4 h-4" /> },
] as const;

type TabId = typeof tabs[number]['id'];

interface FeedTabsProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export default function FeedTabs({ activeTab, onTabChange }: FeedTabsProps) {
  return (
    <div className="flex border-b">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors ${
            activeTab === tab.id
              ? 'border-b-2 border-primary-600 text-primary-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
    </div>
  );
}