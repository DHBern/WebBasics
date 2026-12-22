import { Marked, Renderer, type RendererObject } from 'marked';
import Prism from 'prismjs';
import 'prismjs/components/prism-markup.js';
import 'prismjs/components/prism-css.js';

const renderer: RendererObject = {
	link(token) {
		return Renderer.prototype.link
			.call(this, token)
			.replace('<a ', '<a target="_blank" rel="noopener noreferrer" ');
	},
	code({ text, lang }) {
		const language = lang?.split(/\s+/)[0].toLowerCase();
		if (!language || !Object.hasOwn(Prism.languages, language)) return false;
		const grammar = Prism.languages[language];
		if (!grammar || typeof grammar !== 'object') return false;
		return `<pre class="language-${language}"><code class="language-${language}">${Prism.highlight(text, grammar, language)}</code></pre>\n`;
	}
};

const marked = new Marked({ renderer });
const dashboardMarkdown = new Marked({
	renderer: {
		...renderer,
		link(token) {
			const base = 'https://webbasics.invalid/';
			if (
				!URL.canParse(token.href, base) ||
				!['http:', 'https:', 'mailto:'].includes(new URL(token.href, base).protocol)
			) {
				return this.parser.parseInline(token.tokens);
			}
			return Renderer.prototype.link
				.call(this, token)
				.replace('<a ', '<a target="_blank" rel="noopener noreferrer" ');
		},
		html({ text }) {
			return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
		}
	}
});

export function renderMarkdown(source: string): string {
	return (marked.parse(source, { async: false }) as string).replace(
		/<p>(?=<strong>Bonus(?:\b|:))/g,
		'<p class="feedback-bonus">'
	);
}

export function renderInline(source: string): string {
	return marked.parseInline(source, { async: false }) as string;
}

export function renderHighlightedInline(source: string): string {
	const raw = source.replace(/^`/, '').replace(/`$/, '');
	const trimmed = raw.trim();
	const isHtml = /^<[^>]+>/.test(trimmed);
	const language = isHtml ? 'html' : 'css';
	const grammar =
		(isHtml ? Prism.languages.html : Prism.languages.css) ??
		(isHtml ? Prism.languages.markup : undefined);
	if (!grammar) return `<code>${raw}</code>`;
	return `<code class="language-${language}">${Prism.highlight(
		raw,
		grammar,
		isHtml ? 'markup' : 'css'
	)}</code>`;
}

export function renderMixedInline(source: string): string {
	const segments = source.split(/(`[^`]+`)/g);
	return segments
		.map((segment) => {
			if (!segment) return '';
			if (segment.startsWith('`') && segment.endsWith('`')) {
				return renderHighlightedInline(segment);
			}
			return renderInline(segment);
		})
		.join('');
}

export function renderCodeBlock(source: string, language: 'html' | 'css'): string {
	const grammarLanguage = language === 'html' ? 'markup' : 'css';
	const grammar = Prism.languages[grammarLanguage];
	if (!grammar || typeof grammar !== 'object') {
		return `<pre class="language-${language}"><code class="language-${language}">${source
			.replaceAll('&', '&amp;')
			.replaceAll('<', '&lt;')
			.replaceAll('>', '&gt;')}</code></pre>`;
	}
	return `<pre class="language-${language}"><code class="language-${language}">${Prism.highlight(
		source,
		grammar,
		grammarLanguage
	)}</code></pre>`;
}

export function renderDashboardMarkdown(source: string): string {
	return dashboardMarkdown.parse(source, { async: false }) as string;
}
