import { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { buildRouteMeta } from '@wawjs/ngx-default';
import { companyProfile } from './feature/company/company.data';
import { ESTATE_LOADERS } from './feature/realestate/theory.loaders';
import type { EstateTheory } from './feature/realestate/theories';

const loadEstate = () =>
	import('./pages/realestate/realestate.component').then((m) => m.RealEstateComponent);
const page = (path: string, mode: string) => ({ mode, meta: buildRouteMeta(companyProfile, path) });
export const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		loadComponent: loadEstate,
		data: {
			...page('/', 'home'),
			meta: {
				...buildRouteMeta(companyProfile, '/'),
				title: companyProfile.title,
				titleSuffix: '',
			},
		},
	},
	{
		path: 'theories',
		loadComponent: () =>
			import('./pages/estate-theory/catalog.component').then((m) => m.EstateCatalogComponent),
		data: page('/theories', 'theories'),
	},
	{
		path: 'theories/:slug',
		canMatch: [(_route, segments) => Object.hasOwn(ESTATE_LOADERS, segments[1]?.path ?? '')],
		loadComponent: () =>
			import('./pages/estate-theory/lesson.component').then((m) => m.EstateLessonComponent),
		resolve: {
			theory: (route: ActivatedRouteSnapshot) => ESTATE_LOADERS[route.paramMap.get('slug')!]().then((m) => m.default),
			meta: async (route: ActivatedRouteSnapshot) => {
				const slug = route.paramMap.get('slug')!;
				const lesson = (await ESTATE_LOADERS[slug]()).default as EstateTheory;
				return {
					...buildRouteMeta(companyProfile, '/theories/' + slug),
					title: lesson.title.en,
					description: lesson.en.short,
				};
			},
		},
	},
	{ path: 'practices', loadComponent: loadEstate, data: page('/practices', 'practices') },
	{ path: 'simulator', loadComponent: loadEstate, data: page('/simulator', 'simulator') },
	{ path: 'tools', loadComponent: loadEstate, data: page('/tools', 'tools') },
	{ path: 'glossary', loadComponent: loadEstate, data: page('/glossary', 'glossary') },
	{ path: 'about', loadComponent: loadEstate, data: page('/about', 'about') },
	{
		path: 'privacy',
		loadComponent: () =>
			import('./pages/privacy/privacy.component').then((m) => m.PrivacyComponent),
		data: page('/privacy', 'privacy'),
	},
	{
		path: 'licenses',
		loadComponent: () =>
			import('./pages/realestate/credits.component').then((m) => m.EstateCreditsComponent),
		data: page('/licenses', 'licenses'),
	},
	{
		path: 'sign-in',
		loadComponent: () => import('./pages/sign-in/sign-in.component').then((m) => m.SignInComponent),
		data: {
			meta: {
				...buildRouteMeta(companyProfile, '/sign-in'),
				title: 'Sign in',
				robots: 'noindex, nofollow',
			},
		},
	},
	{
		path: 'profile',
		loadComponent: () =>
			import('./pages/realestate/account.component').then((m) => m.EstateAccountComponent),
		data: {
			meta: {
				...buildRouteMeta(companyProfile, '/profile'),
				title: 'Account and preferences',
				robots: 'noindex, nofollow',
			},
		},
	},
	{ path: 'dashboard', redirectTo: '', pathMatch: 'full' },
	{ path: 'theory', redirectTo: 'theories', pathMatch: 'full' },
	{ path: 'practice', redirectTo: 'practices', pathMatch: 'full' },
	{
		path: '**',
		loadComponent: loadEstate,
		data: { mode: 'not-found', meta: { title: 'Page not found', robots: 'noindex, follow' } },
	},
];
