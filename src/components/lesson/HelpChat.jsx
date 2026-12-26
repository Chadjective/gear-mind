import { AskBox } from '../common/AskBox';
import { buildSystemPrompt, findManualPages } from '../../services/assistant';
import * as db from '../../services/db';

export function HelpChat({ deviceId, lesson, content }) {
  const buildSystem = async (question) => {
    const device = await db.getDevice(deviceId);
    const manual = await db.getManualByDevice(deviceId);
    return buildSystemPrompt({
      deviceName: device?.name || 'device',
      lesson,
      content,
      pages: findManualPages(manual?.extractedText, question)
    });
  };

  return (
    <AskBox
      title="Stuck? Ask"
      placeholder="What are you stuck on?"
      intro="Ask questions about this lesson."
      buildSystem={buildSystem}
    />
  );
}
