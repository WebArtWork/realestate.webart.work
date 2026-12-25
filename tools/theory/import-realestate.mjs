import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const write = (file, value) => {
	fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
	fs.writeFileSync(path.join(root, file), value);
};
const json = (file, data) => write(file, JSON.stringify(data, null, 2) + '\n');
const manifest = JSON.parse(read('content/realestate-import.json'));
const ranges = [
	[1, 20, 'Property fundamentals', 'Основи нерухомості'],
	[21, 43, 'Brokerage, sales and negotiation', 'Посередництво, продажі та переговори'],
	[44, 73, 'Investment and financing', 'Інвестиції та фінансування'],
	[74, 98, 'Property valuation', 'Оцінювання нерухомості'],
	[99, 122, 'Property management', 'Управління нерухомістю'],
	[123, 150, 'Real estate development', 'Девелопмент нерухомості'],
	[151, 169, 'Architecture and space planning', 'Архітектура та планування простору'],
	[170, 193, 'Construction fundamentals', 'Основи будівництва'],
	[194, 217, 'Property law and regulation', 'Право та регулювання нерухомості'],
	[218, 240, 'Commercial real estate', 'Комерційна нерухомість'],
	[241, 265, 'Market analysis', 'Аналіз ринку'],
	[266, 283, 'Real estate marketing', 'Маркетинг нерухомості'],
];
export const groups = ranges.map(([from, to, en, ua]) => ({
	id: String(from).padStart(3, '0'),
	from,
	to,
	title: { en, ua },
}));
const slugify = (text) =>
	text
		.toLowerCase()
		.normalize('NFKD')
		.replace(/[’']/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
export function parseTheory(file) {
	const raw = fs.readFileSync(path.join(root, 'content/realestate-theories', file.file));
	assert.equal(
		createHash('sha256').update(raw).digest('hex'),
		file.sha256,
		`Changed original: ${file.file}`,
	);
	const source = raw
		.toString('utf8')
		.replace(/^\uFEFF/, '')
		.replace(/\r\n/g, '\n');
	const title = source.match(/^## (\d{3})\. (.+?) \/ (.+)$/m);
	assert(title, `Title: ${file.file}`);
	assert.equal(Number(title[1]), file.id);
	const headings = [...source.matchAll(/^### (.+)\n/gm)];
	assert.deepEqual(
		headings.map((h) => h[1]),
		['EN — Short', 'EN — Detailed', 'UA — Коротко', 'UA — Детально', 'Sources / Джерела'],
	);
	const text = (i) =>
		source
			.slice(headings[i].index + headings[i][0].length, headings[i + 1]?.index ?? source.length)
			.trim();
	const parts = (i) => {
		const body = text(i),
			marks = [...body.matchAll(/^\*\*(.+?)\.\*\*\s*/gm)];
		assert.equal(marks.length, 4, `Detailed sections: ${file.file}`);
		assert.equal(marks[0].index, 0, `Unparsed introduction: ${file.file}`);
		return marks.map((m, j) => ({
			title: m[1],
			text: body.slice(m.index + m[0].length, marks[j + 1]?.index ?? body.length).trim(),
		}));
	};
	const references = text(4)
		.split('\n')
		.map((s) => s.trim())
		.filter(Boolean)
		.map((s) => s.replace(/^- /, ''));
	assert(
		references.length && references.every((s) => /^https:\/\/[^\s]+$/.test(s)),
		`Sources: ${file.file}`,
	);
	const group = groups.find((g) => file.id >= g.from && file.id <= g.to);
	assert(group);
	return {
		id: file.id,
		slug: `${title[1]}-${slugify(title[2])}`,
		group: group.id,
		title: { en: title[2], ua: title[3] },
		en: { short: text(0), sections: parts(1) },
		ua: { short: text(2), sections: parts(3) },
		references,
	};
}
export const theories = manifest.files.map(parseTheory).sort((a, b) => a.id - b.id);
assert.deepEqual(
	theories.map((t) => t.id),
	Array.from({ length: 283 }, (_, i) => i + 1),
);
assert.equal(new Set(theories.map((t) => t.slug)).size, 283);
json('src/data/realestate/catalog.json', {
	groups,
	theories: theories.map(({ id, slug, group, title, en, ua }) => ({
		id,
		slug,
		group,
		title,
		summary: { en: en.short, ua: ua.short },
	})),
});
json(
	'src/data/realestate/routes.json',
	theories.map(({ slug }) => ({ slug })),
);
for (const theory of theories)
	json(`src/data/realestate/lessons/${String(theory.id).padStart(3, '0')}.json`, theory);
write(
	'src/app/feature/realestate/theory.loaders.ts',
	`// Generated from unchanged Real Estate Markdown; one lazy chunk per lesson.\nexport const ESTATE_LOADERS: Record<string, () => Promise<{default: unknown}>> = {\n${theories.map((t) => ` '${t.slug}': () => import('../../../data/realestate/lessons/${String(t.id).padStart(3, '0')}.json'),`).join('\n')}\n};\n`,
);
json(
	'src/data/realestate/seo.json',
	Object.fromEntries(
		theories.map((t) => [
			'/theories/' + t.slug,
			{ title: t.title.en, description: t.en.short, image: '/seo/realestate.jpg' },
		]),
	),
);
const company = JSON.parse(read('src/data/company/company.json'));
company.description =
	'Learn property, investment and development through 283 English and Ukrainian theories, with short explanations, detailed lessons and source links.';
company.defaultSeo.description = company.description;
company.pageSeo['/'].description = company.description;
company.pageSeo['/theories'] = {
	title: 'Real Estate theories',
	description:
		'Browse 283 bilingual Real Estate theories in 12 topics: property, brokerage, investment, valuation, management, development, architecture, construction, law, commercial property, markets and marketing.',
	image: '/seo/realestate.jpg',
};
json('src/data/company/company.json', company);
console.log('Imported 283 theories, 566 language versions, 2264 detailed sections and 12 topics.');
