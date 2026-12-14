'use client';

import { createElement, type ElementType } from 'react';
import { useSitePreferences } from './site-preferences';

type Props = { text: string; as?: ElementType; className?: string };

export function TranslatedText({ text, as = 'span', className }: Props) {
  const { t } = useSitePreferences();
  return createElement(as, className ? { className } : {}, t(text));
}
