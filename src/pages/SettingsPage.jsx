import { useState } from 'react';
import { Download, Upload, Key, Eye, EyeOff } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { useSettingsStore } from '../stores/settingsStore';
import { exportAllData, importData } from '../services/db';
import { toast } from '../components/common/Toast';
import { ChatSettings } from '../components/common/ChatSettings';

export function SettingsPage() {
  const { theme, setTheme, textSize, setTextSize, apiKey, setApiKey } = useSettingsStore();
  const [keyInput, setKeyInput] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);
  const [importing, setImporting] = useState(false);

  const handleSaveKey = async () => {
    await setApiKey(keyInput.trim());
    toast.success('API key saved.');
  };

  const handleExport = async () => {
    try {
      const data = await exportAllData();
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `gearmind-backup-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Backup downloaded!');
    } catch (err) {
      toast.error('Export failed.');
    }
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true);
    try {
      const text = await file.text();
      const result = await importData(text);
      toast.success(`Backup restored: ${result.devices} devices, ${result.curricula} curricula.`);
    } catch (err) {
      toast.error('Import failed. Check that the file is a valid GearMind backup.');
    } finally {
      setImporting(false);
      e.target.value = '';
    }
  };

  return (
    <div className="animate-fade-in max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Settings</h1>

      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Appearance</h2>

        <div className="space-y-4">
          <div>
            <label htmlFor="theme-select" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Theme
            </label>
            <select
              id="theme-select"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-3 py-2"
            >
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>

          <div>
            <label htmlFor="textsize-select" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Text Size
            </label>
            <select
              id="textsize-select"
              value={textSize}
              onChange={(e) => setTextSize(e.target.value)}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-3 py-2"
            >
              <option value="normal">Normal</option>
              <option value="large">Large</option>
              <option value="xlarge">Extra Large</option>
            </select>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
          <Key className="w-5 h-5 inline mr-2" />
          API Key
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          To generate lessons, or to ask Claude questions, you need an Anthropic API key.{' '}
          <a
            href="https://console.anthropic.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-primary hover:underline"
          >
            Get one here
          </a>.
          Your key is stored locally and never sent anywhere except Anthropic.
        </p>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <input
              type={showKey ? 'text' : 'password'}
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="sk-ant-..."
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-3 py-2 pr-10"
              aria-label="Anthropic API key"
            />
            <button
              onClick={() => setShowKey(!showKey)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
              aria-label={showKey ? 'Hide API key' : 'Show API key'}
            >
              {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          <Button onClick={handleSaveKey} disabled={keyInput.trim() === apiKey}>
            Save
          </Button>
        </div>
      </Card>

      <ChatSettings />

      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Data</h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="secondary" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" /> Export Backup
          </Button>
          <label>
            <Button variant="secondary" as="span" loading={importing}>
              <Upload className="w-4 h-4 mr-2" /> Import Backup
            </Button>
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              className="hidden"
            />
          </label>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
          Export saves devices, curricula, and progress as JSON. Your API keys and PDF files are not included in backups.
        </p>
      </Card>

      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">About GearMind</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          GearMind helps musicians master their equipment through structured, AI-generated
          learning paths. Upload a manual, get a curriculum, learn at your own pace.
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Version 1.0.0</p>
      </Card>
    </div>
  );
}
