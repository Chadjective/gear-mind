import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { useSettingsStore } from '../../stores/settingsStore';
import { askLocalModel, buildSystemPrompt, findManualPages } from '../../services/localModel';
import * as db from '../../services/db';

export function HelpChat({ deviceId, lesson, content }) {
  const { ollamaUrl, ollamaModel } = useSettingsStore();
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const abort = useRef(null);

  useEffect(() => () => abort.current?.abort(), []);

  const ask = async (e) => {
    e.preventDefault();
    const text = question.trim();
    if (!text || busy) return;

    const history = [...messages, { role: 'user', content: text }];
    setMessages(history);
    setQuestion('');
    setError(null);
    setBusy(true);
    abort.current = new AbortController();

    try {
      const device = await db.getDevice(deviceId);
      const manual = await db.getManualByDevice(deviceId);
      const system = buildSystemPrompt({
        deviceName: device?.name || 'device',
        lesson,
        content,
        pages: findManualPages(manual?.extractedText, text)
      });
      await askLocalModel({
        url: ollamaUrl,
        model: ollamaModel,
        system,
        history: history.slice(-6),
        signal: abort.current.signal,
        onText: (answer) => setMessages([...history, { role: 'assistant', content: answer }])
      });
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message);
        setMessages(messages);
        setQuestion(text);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="max-w-3xl mx-auto mt-8 p-4">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Stuck? Ask</h2>

      {!ollamaModel ? (
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Ask questions about this lesson using a model on your own computer.{' '}
          <Link to="/settings" className="text-brand-primary underline">Set it up in Settings</Link>.
        </p>
      ) : (
        <>
          <div className="space-y-3 mb-3" aria-live="polite">
            {messages.map((m, i) => (
              <p key={i} className="whitespace-pre-wrap text-sm text-gray-800 dark:text-gray-200">
                <strong>{m.role === 'user' ? 'You: ' : 'Helper: '}</strong>{m.content}
              </p>
            ))}
            {busy && messages.at(-1)?.role === 'user' && (
              <p className="text-sm text-gray-500 dark:text-gray-400">Thinking...</p>
            )}
          </div>
          {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400 mb-2">{error}</p>}
          <form onSubmit={ask} className="flex gap-2">
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="What are you stuck on?"
              aria-label="Your question"
              className="flex-1 min-w-0 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-3 py-2"
            />
            <Button type="submit" loading={busy} disabled={!question.trim()}>Ask</Button>
          </form>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            Answers come from {ollamaModel} and can be wrong. Check button names against your manual.
          </p>
        </>
      )}
    </Card>
  );
}
