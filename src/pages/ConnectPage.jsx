import { useState } from 'react';
import { Card } from '../components/common/Card';
import { AskBox } from '../components/common/AskBox';
import { connectionNotes, connectionBasics } from '../data/connections';
import { buildConnectPrompt } from '../services/assistant';

const names = Object.keys(connectionNotes);

export function ConnectPage() {
  const [chosen, setChosen] = useState(names);

  const toggle = (name) => setChosen(prev =>
    prev.includes(name) ? prev.filter(n => n !== name) : names.filter(n => n === name || prev.includes(n))
  );

  return (
    <div className="animate-fade-in max-w-3xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Connect My Gear</h1>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        Pick what you want to wire together, then ask how.
      </p>

      <fieldset className="flex flex-wrap gap-x-4 gap-y-2">
        <legend className="sr-only">Instruments</legend>
        {names.map(name => (
          <label key={name} className="flex items-center gap-2 text-sm text-gray-800 dark:text-gray-200">
            <input type="checkbox" checked={chosen.includes(name)} onChange={() => toggle(name)} />
            {name}
          </label>
        ))}
      </fieldset>

      <AskBox
        title="Ask about connections"
        placeholder="How do I sync these two?"
        intro="Ask how your instruments connect to each other."
        buildSystem={async () => buildConnectPrompt(chosen, connectionNotes, connectionBasics)}
      />

      {chosen.map(name => (
        <Card key={name} className="p-4">
          <h2 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">{name}</h2>
          <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">
            {connectionNotes[name].map(note => <li key={note}>{note}</li>)}
          </ul>
        </Card>
      ))}

      <Card className="p-4">
        <h2 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Basics</h2>
        <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">
          {connectionBasics.map(note => <li key={note}>{note}</li>)}
        </ul>
      </Card>
    </div>
  );
}
