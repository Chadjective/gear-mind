import { useState } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { useSettingsStore } from '../../stores/settingsStore';
import { listModels } from '../../services/localModel';

const field = 'w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-3 py-2';

export function LocalModelSettings() {
  const { ollamaUrl, ollamaModel, setOllama } = useSettingsStore();
  const [url, setUrl] = useState(ollamaUrl);
  const [models, setModels] = useState([]);
  const [testing, setTesting] = useState(false);
  const [status, setStatus] = useState(null);

  const test = async () => {
    setTesting(true);
    setStatus(null);
    try {
      const found = await listModels(url);
      setModels(found);
      if (!found.length) {
        setStatus('Connected, but no models are installed yet.');
        return;
      }
      const model = found.includes(ollamaModel) ? ollamaModel : found[0];
      await setOllama(url.trim(), model);
      setStatus(`Connected. Using ${model}.`);
    } catch (err) {
      setModels([]);
      setStatus(err.message);
    } finally {
      setTesting(false);
    }
  };

  const options = models.length ? models : [ollamaModel].filter(Boolean);

  return (
    <Card className="p-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">Help Chat (local model)</h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Lessons have a question box that uses{' '}
        <a href="https://ollama.com" target="_blank" rel="noopener noreferrer" className="text-brand-primary underline">Ollama</a>{' '}
        on your own computer. No API key, and courses work without it. On the public site, set{' '}
        <code>OLLAMA_ORIGINS</code> to <code>{window.location.origin}</code> and restart Ollama.
      </p>
      <label htmlFor="ollama-url" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Ollama address</label>
      <div className="flex gap-2 mb-3">
        <input id="ollama-url" value={url} onChange={(e) => setUrl(e.target.value)} className={field} />
        <Button onClick={test} loading={testing}>Connect</Button>
      </div>
      {options.length > 0 && (
        <>
          <label htmlFor="ollama-model" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Model</label>
          <select id="ollama-model" value={ollamaModel} onChange={(e) => setOllama(url.trim(), e.target.value)} className={field}>
            {options.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </>
      )}
      {status && <p role="status" className="text-sm text-gray-600 dark:text-gray-400 mt-3">{status}</p>}
    </Card>
  );
}
