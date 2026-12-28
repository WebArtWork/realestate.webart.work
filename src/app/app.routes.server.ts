import { RenderMode, ServerRoute } from '@angular/ssr';
import lessonRoutes from '../data/realestate/routes.json';
export const serverRoutes: ServerRoute[] = [
	{
		path: 'theories/:slug',
		renderMode: RenderMode.Prerender,
		async getPrerenderParams() {
			return lessonRoutes;
		},
	},
	{ path: '**', renderMode: RenderMode.Prerender },
];
