import catalog from '../../../data/realestate/catalog.json';
import { ESTATE_LOADERS } from './theory.loaders';

export interface Localized {
	en: string;
	ua: string;
}
export interface EstateGroup {
	id: string;
	from: number;
	to: number;
	title: Localized;
}
export interface EstateCard {
	id: number;
	slug: string;
	group: string;
	title: Localized;
	summary: Localized;
}
export interface EstateBody {
	short: string;
	sections: { title: string; text: string }[];
}
export interface EstateTheory extends Omit<EstateCard, 'summary'> {
	en: EstateBody;
	ua: EstateBody;
	references: string[];
}
export const ESTATE_GROUPS = catalog.groups as EstateGroup[];
export const ESTATE_THEORIES = catalog.theories as EstateCard[];
export const localize = (value: Localized, language: string) =>
	language === 'ua' ? value.ua : value.en;
export const loadEstateTheory = async (slug: string): Promise<EstateTheory> =>
	(await ESTATE_LOADERS[slug]()).default as EstateTheory;
