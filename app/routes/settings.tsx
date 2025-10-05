import { json } from '@remix-run/node';
import type { MetaFunction } from '@remix-run/node';
import Header from '~/components/layout/Header';
import Card from '~/components/ui/Card';
import Input from '~/components/ui/Input';
import Toggle from '~/components/ui/Toggle';
import Button from '~/components/ui/Button';
import { useState } from 'react';

export const meta: MetaFunction = () => {
  return [
    { title: 'Settings - AudioScribe' },
  ];
};

export default function Settings() {
  const [autoSave, setAutoSave] = useState(true);
  const [notifications, setNotifications] = useState(false);
  const [highQuality, setHighQuality] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header />
      
      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Settings</h1>

        <div className="space-y-6">
          {/* Account Settings */}
          <Card>
            <h2 className="text-xl font-bold text-slate-900 mb-6">Account Settings</h2>
            <div className="space-y-4">
              <Input label="Email" type="email" defaultValue="user@example.com" />
              <Input label="Name" type="text" defaultValue="John Doe" />
              <Button variant="primary">Save Changes</Button>
            </div>
          </Card>

          {/* Preferences */}
          <Card>
            <h2 className="text-xl font-bold text-slate-900 mb-6">Preferences</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-slate-200">
                <div>
                  <p className="font-medium text-slate-900">Auto-save transcriptions</p>
                  <p className="text-sm text-slate-500">Automatically save results to your account</p>
                </div>
                <Toggle enabled={autoSave} onChange={setAutoSave} />
              </div>
              
              <div className="flex items-center justify-between py-3 border-b border-slate-200">
                <div>
                  <p className="font-medium text-slate-900">Email notifications</p>
                  <p className="text-sm text-slate-500">Receive updates about your transcriptions</p>
                </div>
                <Toggle enabled={notifications} onChange={setNotifications} />
              </div>
              
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-slate-900">High quality processing</p>
                  <p className="text-sm text-slate-500">Use maximum quality for transcriptions</p>
                </div>
                <Toggle enabled={highQuality} onChange={setHighQuality} />
              </div>
            </div>
          </Card>

          {/* API Settings */}
          <Card>
            <h2 className="text-xl font-bold text-slate-900 mb-6">API Settings</h2>
            <div className="space-y-4">
              <Input 
                label="API Key" 
                type="password" 
                defaultValue="sk_live_xxxxxxxxxxxxxxxx" 
                readOnly
              />
              <p className="text-sm text-slate-500">Use this API key to integrate AudioScribe with your applications.</p>
              <Button variant="secondary">Regenerate API Key</Button>
            </div>
          </Card>

          {/* Danger Zone */}
          <Card>
            <h2 className="text-xl font-bold text-red-600 mb-6">Danger Zone</h2>
            <div className="space-y-4">
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="font-medium text-red-900 mb-2">Delete Account</p>
                <p className="text-sm text-red-700 mb-4">
                  Once you delete your account, there is no going back. Please be certain.
                </p>
                <Button variant="danger">Delete Account</Button>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}