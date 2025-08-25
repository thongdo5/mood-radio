import { SuggestType } from '@/features/suggest';
import { openai } from './client';
import { getJsonSchemaFor } from '@/lib/getJsonSchemaFor';

export const suggestFromAI = async (
  mood: string,
  type: SuggestType,
  options?: { avoid?: string[] }
) => {
  const avoids = (options?.avoid ?? []).slice(-50).join('\n');
  const content = {
    system: 'Return only valid JSON for music or quote.',
    user:
      `mood=${mood}, type=${type}.\n` +
      (avoids
        ? `Do NOT return any of these items (already used):\n${avoids}\n`
        : '') +
      `Respond only with JSON.`,
  };
  const r = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    temperature: 0.7,
    messages: [
      { role: 'system', content: content.system },
      { role: 'user', content: content.user },
    ],
    response_format: {
      type: 'json_schema',
      json_schema: getJsonSchemaFor(type),
    },
  });

  return JSON.parse(r.choices[0]?.message?.content ?? '{}');
};
