export function stripTeacherNamesFromText(text?: string): string | undefined {
  if (typeof text !== 'string' || !text) return text;
  return text
    .replace(/\s*•\s*المعلمة:\s*[^\n]+/g, '')
    .replace(/\nالمعلمة:\s*[^\n]+/g, '')
    .replace(/\s*المعلمة:\s*[^\n.]+(\.)?/g, '')
    .replace(/\s*من المعلمة\s*\(أ\/\s*[^)]+\)\.?/g, ' من المعلمة.')
    .replace(/\s*مع المعلمة\s+(?:أ\/|أ\.|Mrs\.|Ms\.)\s*[^\n.]+(\.)?/g, '')
    .replace(/\s*[-•\n]?\s*(?:المعلمة|أستاذة|أستاذ|أ\.|أ\/)\s*(?:نورهان|أماني|ألاء|آلاء|مروة|ولاء|نجلاء|مي|هاجر|روان|مرام|سارة|إيمان|إسراء|شيرين)[^\n.]*(\.)?/g, '')
    .replace(/\s*[-•\n]?\s*نورهان نبيل(?:\s*(?:ال)?سنوسي)?/g, '')
    .replace(/\s*\((?:Mrs\.|Ms\.|Mr\.)\s+[^)]+\)/g, '')
    .replace(/\s*[-•]?\s*أستاذة\s+[^\n]+/g, '')
    .replace(/\s*-\s*Teacher\s+[^\n]+/gi, '')
    .replace(/\s*with\s+Teacher\s+[A-Za-z\s]+(\.)?/gi, (m) => (m.endsWith('.') ? '.' : ''))
    .replace(/\s*with\s+(?:Mrs\.|Ms\.|Mr\.)\s+(?!Fox\b)[A-Za-z\s.]+(\.)?/gi, (m) => (m.endsWith('.') ? '.' : ''))
    .replace(/\n?Prepared by:\s*[^\n]+/gi, '')
    .replace(/\s+\./g, '.')
    .replace(/\s*&\s*$/g, '')
    .trim();
}

export function sanitizeTaskEntry<T extends { title?: string; task?: string; details?: string }>(entry: T): T {
  if (!entry || typeof entry !== 'object') return entry;
  const nextDetails = typeof entry.details === 'string' ? stripTeacherNamesFromText(entry.details) : entry.details;
  const nextTitle = typeof entry.title === 'string' ? stripTeacherNamesFromText(entry.title) : entry.title;
  const nextTask = typeof entry.task === 'string' ? stripTeacherNamesFromText(entry.task) : entry.task;
  if (nextDetails === entry.details && nextTitle === entry.title && nextTask === entry.task) {
    return entry;
  }
  return {
    ...entry,
    ...(typeof entry.details === 'string' ? { details: nextDetails } : {}),
    ...(typeof entry.title === 'string' ? { title: nextTitle } : {}),
    ...(typeof entry.task === 'string' ? { task: nextTask } : {}),
  };
}
