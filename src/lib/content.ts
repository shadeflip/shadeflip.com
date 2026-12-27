import { getEntry, type CollectionEntry } from 'astro:content';
import type { Language } from './site';

export type Ui = CollectionEntry<'ui'>['data'];

async function entry<C extends 'ui' | 'home' | 'pages'>(collection: C, id: string) {
  const found = await getEntry(collection, id);
  if (!found) throw new Error(`src/content/${collection}/${id} is missing`);
  return found as CollectionEntry<C>;
}

export const getUi = async (language: Language) => (await entry('ui', language.folder)).data;
export const getHome = async (language: Language) => (await entry('home', language.folder)).data;
export const getPage = (language: Language, page: string) => entry('pages', `${language.folder}/${page}`);
