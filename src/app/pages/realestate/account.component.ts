import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PreferencesComponent } from '../../components/preferences/preferences.component';
import { AuthService } from '../../feature/auth/auth.service';
import { TPipe } from '../../feature/i18n/t.pipe';
@Component({
	imports: [RouterLink, PreferencesComponent, TPipe],
	template: `<section class="estate-page mx-auto max-w-lg">
		<h1>{{ 'Account and preferences' | t }}</h1>
		@if (auth.user(); as user) {
			@if (!user.isAnonymous) {
				<p class="estate-page-intro">{{ user.displayName || user.email }}</p>
				<button
					class="ds-btn ds-btn-outline mt-6"
					type="button"
					[disabled]="pending()"
					(click)="signOut()"
				>
					{{ 'Sign out' | t }}
				</button>
			} @else {
				<a class="ds-btn ds-btn-outline mt-6" routerLink="/sign-in">{{ 'Sign in' | t }}</a>
			}
		} @else {
			<a class="ds-btn ds-btn-outline mt-6" routerLink="/sign-in">{{ 'Sign in' | t }}</a>
		}
		@if (error()) {
			<p class="mt-4 text-danger" role="alert">{{ 'Could not sign out. Try again.' | t }}</p>
		}
		<div class="mt-8"><app-preferences /></div>
	</section>`,
})
export class EstateAccountComponent {
	protected readonly auth = inject(AuthService);
	protected readonly pending = signal(false);
	protected readonly error = signal(false);
	protected async signOut() {
		this.pending.set(true);
		this.error.set(false);
		try {
			await this.auth.signOut();
		} catch {
			this.error.set(true);
		} finally {
			this.pending.set(false);
		}
	}
}
