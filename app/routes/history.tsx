import { json } from '@remix-run/node';
import type { MetaFunction } from '@remix-run/node';
import Header from '~/components/layout/Header';
import Card from '~/components/ui/Card';
import { Search, Filter, Download, Trash2 } from 'lucide-react';
import { useState } from 'react';

export const meta: MetaFunction = () => {
  return [
    { title: 'History - AudioScribe' },
  ];
};

export default function History() {
  const [searchQuery, setSearchQuery] = useState('');

  const transcriptions = [
    { id: 1, name: 'Meeting Recording', date: '2025-10-05', duration: '45:23', mode: 'transcribe', size: '12.4 MB' },
    { id: 2, name: 'Interview Audio', date: '2025-10-04', duration: '32:15', mode: 'translate', size: '8.7 MB' },
    { id: 3, name: 'Podcast Episode', date: '2025-10-03', duration: '1:15:42', mode: 'summary', size: '24.1 MB' },
    { id: 4, name: 'Conference Call', date: '2025-10-02', duration: '28:50', mode: 'transcribe', size: '7.2 MB' },
    { id: 5, name: 'Voice Memo', date: '2025-10-01', duration: '5:12', mode: 'transcribe', size: '1.8 MB' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header />
      
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-slate-900">History</h1>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search transcriptions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Transcriptions List */}
        <Card>
          <div className="space-y-3">
            {transcriptions.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors group">
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">{item.name}</h3>
                  <div className="flex items-center gap-4 mt-1 text-sm text-slate-500">
                    <span>{item.date}</span>
                    <span>•</span>
                    <span>{item.duration}</span>
                    <span>•</span>
                    <span>{item.size}</span>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                      {item.mode}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
}