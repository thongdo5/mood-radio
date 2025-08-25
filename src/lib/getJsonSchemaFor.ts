import { musicSchema, quoteSchema, SuggestType } from '@/features/suggest';
import { SUGGEST_TYPES } from '@/features/suggest/consts';

export const getJsonSchemaFor = (type: SuggestType) => {
  return type === SUGGEST_TYPES[0] ? musicSchema : quoteSchema;
};
