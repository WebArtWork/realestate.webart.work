import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ESTATE_THEORIES, EstateTheory, localize } from '../../feature/realestate/theories';
import { EstateStudyService } from '../../feature/realestate/study.service';
import { I18nService } from '../../feature/i18n/i18n.service';
import { TPipe } from '../../feature/i18n/t.pipe';
import { EstateTextComponent } from './text.component';

@Component({
	imports: [RouterLink, TPipe, EstateTextComponent],
	templateUrl: './lesson.component.html',
})
export class EstateLessonComponent {
	private readonly route = inject(ActivatedRoute);
	private readonly data = toSignal(this.route.data, { initialValue: this.route.snapshot.data });
	protected readonly language = inject(I18nService).language;
	protected readonly study = inject(EstateStudyService);
	protected readonly pick = localize;
	protected readonly theory = computed(() => this.data()['theory'] as EstateTheory);
	// Expansion belongs to a lesson. Moving to a related lesson starts with its short version.
	private readonly expandedSlug = signal<string | null>(null);
	protected readonly expanded = computed(() => this.expandedSlug() === this.theory().slug);
	protected readonly body = computed(() =>
		this.language() === 'ua' ? this.theory().ua : this.theory().en,
	);
	protected readonly related = computed(() =>
		ESTATE_THEORIES.filter(
			(item) => item.group === this.theory().group && item.id !== this.theory().id,
		)
			.sort((a, b) => Math.abs(a.id - this.theory().id) - Math.abs(b.id - this.theory().id))
			.slice(0, 3),
	);
	protected readonly previous = computed(() => ESTATE_THEORIES[this.theory().id - 2]);
	protected readonly next = computed(() => ESTATE_THEORIES[this.theory().id]);
	protected readonly studied = computed(() => this.study.marked().includes(this.theory().slug));
	protected toggle() {
		this.expandedSlug.set(this.expanded() ? null : this.theory().slug);
	}
	protected print() {
		window.print();
	}
}
