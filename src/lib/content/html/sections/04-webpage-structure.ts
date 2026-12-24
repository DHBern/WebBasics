import type { CourseSectionDefinition } from '../../types.ts';
import { mcq, dragAndDrop } from '../../exercise-normalization.ts';

export const webpageStructureSection: CourseSectionDefinition = {
	id: 'webpage-structure',
	title: 'Webpage Structure',
	questions: {
		'head-header-nav': mcq({
			title: 'Home of the Navigation bar',
			question: "Where would you usually find the main navigation bar of a typical website?",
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
				'The `<head>` contains document metadata. As it appears outside the `<body>` element, it is invisible to the user.',
				'A `<header>` element, in turn, lives *inside* the `<body>`. It is rendered on the page and may contain a `<nav>` element, which is where you would usually place the main navigation.',
				'**This is not a strict rule:** If you check out the source code of this course website, you will find the `<nav>` wrapped inside an `<aside>` which is a more natural choice for a sidebar menu. And of course there are also websites with multiple navigation elements, in which case you can use multiple `<nav>` elements.'
			]
		}),
		'body-element-tree': dragAndDrop({
			title: 'Basic Website Structure',
			question: [
				'Use the provided elements to build up the given webpage structure. Put the two invisible elements to the corresponding area and all the remaining elements in the body tree.'
			],
			items: [
				{ id: 'head', text: '`<head>`' },
				{ id: 'title', text: '`<title>`' },
				{ id: 'body', text: '`<body>`' },
				{ id: 'header', text: '`<header>`' },
				{ id: 'nav', text: '`<nav>`' },
				{ id: 'footer', text: '`<footer>`' },
				{ id: 'aside', text: '`<aside>`' },
				{ id: 'main', text: '`<main>`' },
				{ id: 'article', text: '`<article>`' },
				{ id: 'section', text: '`<section>`' }
			],
			targets: [
				{ id: 'document', label: '`<html>`' },
				{
					id: 'invisible-target',
					label: 'Invisible to the user',
					parentId: 'document'
				},
				{ id: 'body-target', label: '`<body>`', parentId: 'document' },
				{ id: 'header-target', label: '`<header>`', parentId: 'body-target' },
				{ id: 'nav-target', label: '`<nav>`', parentId: 'header-target' },
				{ id: 'main-target', label: '`<main>`', parentId: 'body-target' },
				{ id: 'article-target', label: '`<article>`', parentId: 'main-target' },
				{
					id: 'section-target',
					label: '`<section>`',
					parentId: 'article-target'
				},
				{ id: 'aside-target', label: '`<aside>`', parentId: 'main-target' },
				{ id: 'footer-target', label: '`<footer>`', parentId: 'body-target' }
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
				'The `<head>` and its child element `<title>` are not displayed in the page. A `<header>` contains the site navigation; `<main>` contains one or multiple `<article>` elements, each of which can be devided into sections using `<section>`. Related material like cross-references and related links belong inside the `<aside>` or `<footer>` block.',
				'Note that `<aside>` will not automatically appear visually beside the article. By default it just sits below like any other element in the document flow. Placing it on the side is the job of CSS, not HTML.',
				'**What semantic elements give you instead is meaning:** screen readers for users with vision impairment can navigate by landmarks, and browser reading modes can tell content from clutter.',
				"**Try it yourself:** visit this [article by SRF Meteo](https://www.srf.ch/radio-srf-1/sieben-fakten-warum-nebel-hohe-toene-schluckt-und-gespenster-erscheinen-laesst) and toggle on the **Reading mode** of your browser. The ads, navigation, and asides disappear, leaving only the article — and that's thanks to `<main>`."
			]
		})
	}
};
