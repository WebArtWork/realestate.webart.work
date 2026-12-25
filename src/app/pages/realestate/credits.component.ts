import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TPipe } from '../../feature/i18n/t.pipe';
@Component({
	imports: [RouterLink, TPipe],
	template: `<article class="estate-page estate-article">
		<h1>{{ 'Licenses and credits' | t }}</h1>
		<p class="estate-page-intro">
			{{
				'Real Estate is free software under the General Public License, version 3 or later. Third-party packages retain their own licenses.'
					| t
			}}
		</p>
		<h2>{{ 'Design and type' | t }}</h2>
		<p>
			{{
				'Marigold light and Lumen Dark provide the selected Better Design foundations. Inter uses the SIL Open Font License. Solar icons by 480 Design use the Creative Commons Attribution 4.0 license.'
					| t
			}}
		</p>
		<p>
			<a
				class="estate-content-link"
				href="https://www.figma.com/community/file/1166831539721848736"
				>Solar icons, 480 Design</a
			>
			·
			<a class="estate-content-link" href="https://creativecommons.org/licenses/by/4.0/"
				>Creative Commons Attribution 4.0</a
			>
		</p>
		<h2>{{ 'Brand imagery' | t }}</h2>
		<p>
			{{
				'The generic architectural photograph was generated with AI. It represents the learning platform and is not a property listing.'
					| t
			}}
		</p>
		<a class="estate-content-link mt-8" routerLink="/">{{ 'Back to Real Estate' | t }}</a>
	</article>`,
})
export class EstateCreditsComponent {}
