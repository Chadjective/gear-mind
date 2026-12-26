import { useState } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { useSettingsStore } from '../../stores/settingsStore';
import { listModels } from '../../services/assistant';
import { GEMINI_MODELS } from '../../utils/constants';

const field = 'w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-3 py-2';
const label = 'block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1';
const note = 'text-sm text-gray-600 dark:text-gray-400 mb-3';
const link = 'text-brand-primary underline';

export function ChatSettings() {
  const { chatProvider, saveSetting } = useSettingsStore();

  return (
    <Card className="p-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">Help Chat</h2>
      <p className={note}>Lessons and the Connect page have a question box. Courses work without it.</p>
      <label htmlFor="chat-provider" className={label}>Answered by</label>
      <select
        id="chat-provider"
        value={chatProvider}
        onChange={(e) => saveSetting('chatProvider', e.target.value)}
        className={`${field} mb-4`}
      >
        <option value="ollama">Ollama on my computer (no key)</option>
        <option value="gemini">Google Gemini (my own key)</option>
      </select>
      {chatProvider === 'gemini' ? <GeminiSettings /> : <OllamaSettings />}
    </Card>
  );
}

function GeminiSettings() {
  const { geminiKey, geminiModel, saveSetting } = useSettingsStore();
  const [key, setKey] = useState(geminiKey);

  return (
    <>
      <p className={note}>
        Get a key at{' '}
        <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" className={link}>Google AI Studio</a>.
        It stays in this browser, is left out of backups and is sent only to Google. Your questions, the
        lesson text and matching manual pages go to Google too; check its terms for how free-tier use is treated.
      </p>
      <label htmlFor="gemini-key" className={label}>Gemini API key</label>
      <div className="flex gap-2 mb-3">
        <input id="gemini-key" type="password" autoComplete="off" value={key} onChange={(e) => setKey(e.target.value)} className={field} />
        <Button onClick={() => saveSetting('geminiKey', key.trim())} disabled={key.trim() === geminiKey}>
          {geminiKey && key.trim() === geminiKey ? 'Saved' : 'Save'}
        </Button>
      </div>
      <label htmlFor="gemini-model" className={label}>Model</label>
      <select id="gemini-model" value={geminiModel} onChange={(e) => saveSetting('geminiModel', e.target.value)} className={field}>
        {GEMINI_MODELS.map(m => <option key={m.id} value={m.id}>{m.label}</option>)}
      </select>
    </>
  );
}

function OllamaSettings() {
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
    <>
      <p className={note}>
        Install{' '}
        <a href="https://ollama.com" target="_blank" rel="noopener noreferrer" className={link}>Ollama</a>{' '}
        on your computer. On the public site, set <code>OLLAMA_ORIGINS</code> to{' '}
        <code>{window.location.origin}</code> and restart Ollama.
      </p>
      <label htmlFor="ollama-url" className={label}>Ollama address</label>
      <div className="flex gap-2 mb-3">
        <input id="ollama-url" value={url} onChange={(e) => setUrl(e.target.value)} className={field} />
        <Button onClick={test} loading={testing}>Connect</Button>
      </div>
      {options.length > 0 && (
        <>
          <label htmlFor="ollama-model" className={label}>Model</label>
          <select id="ollama-model" value={ollamaModel} onChange={(e) => setOllama(url.trim(), e.target.value)} className={field}>
            {options.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </>
      )}
      {status && <p role="status" className="text-sm text-gray-600 dark:text-gray-400 mt-3">{status}</p>}
    </>
  );
}
