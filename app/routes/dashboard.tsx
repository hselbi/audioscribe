import { json } from '@remix-run/node';
import type { MetaFunction } from '@remix-run/node';
import Header from '~/components/layout/Header';
import Card from '~/components/ui/Card';
import { BarChart3, FileAudio, Clock, TrendingUp } from 'lucide-react';

export const meta: MetaFunction = () => {
  return [
    { title: 'Dashboard - AudioScribe' },
  ];
};

export default function Dashboard() {
  const stats = [
    { label: 'Total Transcriptions', value: '127', icon: FileAudio, color: 'blue' },
    { label: 'Hours Processed', value: '48.5', icon: Clock, color: 'purple' },
    { label: 'Average Accuracy', value: '96%', icon: TrendingUp, color: 'green' },
    { label: 'This Month', value: '24', icon: BarChart3, color: 'orange' },
  ];

  const recentTranscriptions = [
    { id: 1, name: 'Meeting Recording', date: '2025-10-05', duration: '45:23', mode: 'transcribe' },
    { id: 2, name: 'Interview Audio', date: '2025-10-04', duration: '32:15', mode: 'translate' },
    { id: 3, name: 'Podcast Episode', date: '2025-10-03', duration: '1:15:42', mode: 'summary' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header />
      
      <main className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <Card key={label} padding="md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">{label}</p>
                  <p className="text-2xl font-bold text-slate-900">{value}</p>
                </div>
                <div className={`w-12 h-12 bg-${color}-100 rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 text-${color}-600`} />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Recent Activity */}
        <Card>
          <h2 className="text-xl font-bold text-slate-900 mb-6">Recent Transcriptions</h2>
          <div className="space-y-4">
            {recentTranscriptions.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileAudio className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{item.name}</p>
                    <p className="text-sm text-slate-500">{item.date} • {item.duration}</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                  {item.mode}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
}