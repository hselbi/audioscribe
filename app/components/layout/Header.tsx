import { Volume2 } from 'lucide-react';
import { Link } from '@remix-run/react';

export default function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <Volume2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">AudioScribe</h1>
              <p className="text-xs text-slate-500">AI-Powered Transcription</p>
            </div>
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link to="/dashboard" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
              Dashboard
            </Link>
            <Link to="/history" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
              History
            </Link>
            <Link to="/settings" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
              Settings
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}