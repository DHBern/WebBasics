import type { CourseSectionDefinition } from '../../types.ts';
import { mcq, dragAndDrop } from '../../exercise-normalization.ts';

export const webpageStructureSection: CourseSectionDefinition = {
	id: 'webpage-structure',
	title: 'Webpage Structure',
	questions: {
		'head-header-nav': mcq({
			title: 'The main navigation of a website lives inside…',
			options: [
				{
					id: 'head',
					text: '`<head>`',
					correct: false
				},
				{
					id: 'header',
					text: '`<header>`',
					correct: true
				},
				{
					id: 'nav',
					text: '`<nav>`',
					correct: true
				}
			],
			feedback: [
				'The `<head>` contains document metadata and is invisible to the user.',
				'A `<header>`, in turn, is rendered on the page and may contain a `<nav>` element. This is where you usually would place the main navigation.'
			]
		}),
		'body-element-tree': dragAndDrop({
			title: 'Basic Website Structure',
			question: [
				'Use the provided elements to build up the given webpage structure. Put invisible elements to the corresponding area and all the remaining elements in the body tree.'
			],
			items: [
				{ id: 'head', text: '<head>' },
				{ id: 'title', text: '<title>' },
				{ id: 'body', text: '<body>' },
				{ id: 'header', text: '<header>' },
				{ id: 'nav', text: '<nav>' },
				{ id: 'footer', text: '<footer>' },
				{ id: 'aside', text: '<aside>' },
				{ id: 'main', text: '<main>' },
				{ id: 'article', text: '<article>' },
				{ id: 'section', text: '<section>' }
			],
			targets: [
				{ id: 'document', label: '<html>' },
				{
					id: 'invisible-target',
					label: 'Invisible to the user',
					parentId: 'document'
				},
				{ id: 'body-target', label: '<body>', parentId: 'document' },
				{ id: 'header-target', label: '<header>', parentId: 'body-target' },
				{ id: 'nav-target', label: '<nav>', parentId: 'header-target' },
				{ id: 'main-target', label: '<main>', parentId: 'body-target' },
				{ id: 'article-target', label: '<article>', parentId: 'main-target' },
				{
					id: 'section-target',
					label: '<section>',
					parentId: 'article-target'
				},
				{ id: 'aside-target', label: '<aside>', parentId: 'main-target' },
				{ id: 'footer-target', label: '<footer>', parentId: 'body-target' }
			],
			answerKey: {
				head: 'invisible-target',
				title: 'invisible-target',
				body: 'body-target',
				header: 'header-target',
				nav: 'nav-target',
				main: 'main-target',
				article: 'article-target',
				section: 'section-target',
				aside: 'aside-target',
				footer: 'footer-target'
			},
			feedback: [
				'The `<head>` and `<title>` are not displayed in the page. A `<header>` contains the site navigation; `<main>` contains one or multiple `<article>` elements, each of which can be devided into sections using `<section>`. Related material like cross-references and related links belong inside the `<aside>` or `<footer>` block.',
				"Note that `<aside>` will not automatically appear beside the article — by default it just sits below like any other element. Placing it on the side is CSS's job, not HTML's. What semantic elements give you instead is meaning: screen readers for visually impaired users can navigate by landmarks, and browser reading modes can tell content from clutter.",
				"**Try it yourself:** visit this [article by SRF Meteo](https://www.srf.ch/radio-srf-1/sieben-fakten-warum-nebel-hohe-toene-schluckt-und-gespenster-erscheinen-laesst) and toggle on the **Reading mode** of your browser. The ads, navigation, and asides disappear, leaving only the article — and that's thanks to `<main>`."
			]
		})
	}
};
