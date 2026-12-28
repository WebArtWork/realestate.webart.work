import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const manifest = JSON.parse(read('content/realestate-import.json'));
const catalog = JSON.parse(read('src/data/realestate/catalog.json'));
const company = JSON.parse(read('src/data/company/company.json'));
const verifyBuilt = process.argv.includes('--built');
const normalize = (text) => text.replace(/\s+/g, ' ').trim();
const clean = (text) => normalize(text.replace(/\*\*/g, ''));
const plainHtml = (html) =>
	normalize(
		html
			.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
			.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
			.replace(/<[^>]+>/g, '')
			.replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
			.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
			.replace(/&quot;/g, '"')
			.replace(/&#39;|&apos;/g, "'")
			.replace(/&lt;/g, '<')
			.replace(/&gt;/g, '>')
			.replace(/&nbsp;/g, ' ')
			.replace(/&amp;/g, '&'),
	);
function verifyShareImage(html, image, route) {
	const tags = html.match(/<meta\b[^>]*>/g) ?? [];
	for (const key of ['og:image', 'twitter:image']) {
		assert(
			tags.some((tag) => tag.includes(`="${key}"`) && tag.includes(`content="${company.siteUrl}${image}"`)),
			`${key} missing: ${route}`,
		);
	}
}

if (verifyBuilt) {
	for (const [route, seo] of Object.entries(company.pageSeo)) {
		const html = read(`dist/app/browser${route === '/' ? '' : route}/index.html`);
		assert.match(html, /<html\b[^>]*\blang="uk"/i, `Rendered language changed: ${route}`);
		verifyShareImage(html, seo.image, route);
		assert(
			fs.statSync(path.join(root, 'dist/app/browser', seo.image)).size < 300_000,
			`Share image exceeds 300 KB: ${route}`,
		);
	}
}
assert.equal(manifest.files.length, 283);
assert.deepEqual(
	catalog.theories.map((t) => t.id),
	Array.from({ length: 283 }, (_, i) => i + 1),
);
assert.equal(catalog.groups.length, 12);
let detailedParts = 0;
for (const card of catalog.theories) {
	const provenance = manifest.files.find((f) => f.id === card.id);
	const raw = fs.readFileSync(path.join(root, 'content/realestate-theories', provenance.file));
	assert.equal(
		createHash('sha256').update(raw).digest('hex'),
		provenance.sha256,
		`Original changed: ${provenance.file}`,
	);
	const source = raw
		.toString('utf8')
		.replace(/^\uFEFF/, '')
		.replace(/\r\n/g, '\n');
	const lesson = JSON.parse(
		read(`src/data/realestate/lessons/${String(card.id).padStart(3, '0')}.json`),
	);
	assert.equal(lesson.slug, card.slug);
	assert.deepEqual(lesson.title, card.title);
	const sourceParts = source
		.split(/^### .+\n/gm)
		.slice(1)
		.map((p) => p.trim());
	assert.equal(sourceParts.length, 5);
	for (const [language, shortIndex, detailIndex] of [
		['en', 0, 1],
		['ua', 2, 3],
	]) {
		const body = lesson[language];
		assert.equal(body.short, sourceParts[shortIndex]);
		assert.equal(body.sections.length, 4);
		assert.equal(
			normalize(body.sections.map((s) => `**${s.title}.** ${s.text}`).join('\n')),
			normalize(sourceParts[detailIndex]),
			`Missing or altered detailed text: ${card.id} ${language}`,
		);
		assert.equal(card.summary[language], body.short);
		detailedParts += body.sections.length;
	}
	assert.deepEqual(
		lesson.references,
		sourceParts[4]
			.split('\n')
			.map((p) => p.trim())
			.filter(Boolean)
			.map((p) => p.replace(/^- /, '')),
	);
	const group = catalog.groups.find((g) => g.id === card.group);
	assert(group && card.id >= group.from && card.id <= group.to);
	if (verifyBuilt) {
		const html = read(`dist/app/browser/theories/${card.slug}/index.html`),
			text = plainHtml(html);
		assert.match(html, /<html\b[^>]*\blang="uk"/i, `Rendered language changed: ${card.id}`);
		assert(text.includes(clean(lesson.title.ua)), `Rendered title missing: ${card.id}`);
		assert(text.includes(clean(lesson.ua.short)), `Rendered short text missing: ${card.id}`);
		const metaDescription = html.match(/<meta name="description" content="([^"]*)"/);
		assert(metaDescription, `Description metadata missing: ${card.id}`);
		assert.equal(
			clean(plainHtml(metaDescription[1])),
			clean(lesson.ua.short),
			`Description metadata changed: ${card.id}`,
		);
		assert(
			plainHtml(html.match(/<title>(.*?)<\/title>/s)?.[1] ?? '').includes(lesson.title.ua),
			`Lesson title metadata missing: ${card.id}`,
		);
		for (const part of lesson.ua.sections) {
			assert(text.includes(clean(part.title)), `Rendered section title missing: ${card.id}`);
			assert(
				text.includes(clean(part.text)),
				`Rendered detailed content missing: ${card.id}: ${part.title}`,
			);
		}
		assert(
			html.includes(`https://realestate.webart.work/theories/${card.slug}`),
			`Canonical missing: ${card.id}`,
		);
		verifyShareImage(html, company.pageSeo['/theories'].image, card.slug);
		for (const url of lesson.references)
			assert(
				html.includes(url.replaceAll('&', '&amp;')) || html.includes(url),
				`Source link missing: ${card.id}`,
			);
	}
}
assert.equal(detailedParts, 2264);
console.log(
	`Verified 283 unchanged originals, 566 language versions, 2264 detailed sections, source links and 12 topic groups${verifyBuilt ? ', plus all 283 prerendered lessons and 11 page share images' : ''}.`,
);
