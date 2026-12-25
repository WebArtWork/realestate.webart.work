import { NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TPipe } from '../../feature/i18n/t.pipe';

@Component({
	imports: [NgOptimizedImage, RouterLink, TPipe],
	templateUrl: './realestate.component.html',
})
export class RealEstateComponent {
	protected readonly mode = inject(ActivatedRoute).snapshot.data['mode'] as string;
	protected readonly paths = [
		{
			id: '01',
			slug: 'property',
			topic: '001',
			title: 'Property fundamentals',
			description:
				'Residential and commercial property, architecture and construction fundamentals.',
			topics: ['Property types', 'Buildings and floor plans', 'Market analysis'],
		},
		{
			id: '02',
			slug: 'investment',
			topic: '044',
			title: 'Investment and valuation',
			description:
				'Understand the assumptions behind a property decision, from financing to investment risk.',
			topics: ['Valuation methods', 'Financing', 'Investment comparisons'],
		},
		{
			id: '03',
			slug: 'transactions',
			topic: '021',
			title: 'Sales and negotiations',
			description:
				'Explore the transaction process, negotiation choices and the role of legal regulations.',
			topics: ['Sales process', 'Negotiations', 'Contracts and regulations'],
		},
		{
			id: '04',
			slug: 'management',
			topic: '099',
			title: 'Management and development',
			description:
				'Connect day-to-day property operations with renovation and development planning.',
			topics: ['Property management', 'Renovation planning', 'Development projects'],
		},
	];
	protected readonly tools = [
		{
			title: 'Valuation and financing',
			description: 'Property valuation calculators and mortgage simulations.',
		},
		{
			title: 'Markets and portfolios',
			description: 'Market analysis maps and investment portfolio management.',
		},
		{
			title: 'Contracts and transactions',
			description: 'Guided contract reviews and negotiation exercises.',
		},
		{
			title: 'Plans and projects',
			description: 'Floor-plan builders, renovation planning and construction scenarios.',
		},
	];
}
