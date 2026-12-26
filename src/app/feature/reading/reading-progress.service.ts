import { computed, inject, Service } from '@angular/core';
import { PracticeProgressService } from '../practice/practice-progress.service';
import { EstateStudyService } from '../realestate/study.service';

/** The lessons the user has read: marked as studied, or with a practice result. */
@Service()
export class ReadingProgressService {
	private readonly _practice = inject(PracticeProgressService);
	private readonly _study = inject(EstateStudyService);

	/** Slugs the user marked as read. */
	readonly marked = this._study.marked;
	/** Slugs the user marked or practiced. */
	readonly read = computed(() => new Set([...this.marked(), ...Object.keys(this._practice.scores())]));

	isRead(slug: string): boolean {
		return this.read().has(slug);
	}

	toggle(slug: string) {
		this._study.toggle(slug);
	}
}
