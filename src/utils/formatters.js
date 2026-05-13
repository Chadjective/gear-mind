import DOMPurify from 'dompurify';

export function formatLessonContent(text) {
  if (!text) return '';

  const html = text
    .replace(/\*\*\[([^\]]+)\]\*\*/g, '<strong class="text-brand-primary dark:text-brand-secondary">[$1]</strong>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\n\n/g, '</p><p class="mt-4">')
    .replace(/^/, '<p>')
    .replace(/$/, '</p>');

  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['p', 'strong', 'em', 'br'],
    ALLOWED_ATTR: ['class']
  });
}

export function truncate(text, maxLength = 100) {
  if (!text || text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + '...';
}
