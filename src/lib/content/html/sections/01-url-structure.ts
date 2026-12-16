import type { CourseSection } from '../../types.ts';
import { dragAndDrop, input, mcq, option, sort } from '../../exercise-builders.ts';

export const urlStructureSection: CourseSection = {
	id: 'url-structure',
	title: 'URLs',
	questions: [
		dragAndDrop({
			answerKey: {
				protocol: 'url-protocol',
				subdomain: 'url-subdomain',
				domain: 'url-domain',
				tld: 'url-tld',
				path: 'url-path',
				fragment: 'url-fragment'
			},
			slug: 'url-parts',
			title: 'Identify the parts of and URL.',
			question:
				"URLs consists of different parts with different functions and names. Let's analyse [https://en.wikipedia.org/wiki/Digital_humanities#Digital_archives](https://en.wikipedia.org/wiki/Digital_humanities#Digital_archives). Do you know what each part stands for and how it's called?",
			items: [
				{ id: 'protocol', text: 'Protocol' },
				{ id: 'subdomain', text: 'Subdomain' },
				{ id: 'domain', text: 'Domain' },
				{ id: 'tld', text: 'Top-level domain' },
				{ id: 'path', text: 'Path' },
				{ id: 'fragment', text: 'Fragment' }
			],
			targets: [
				{
					id: 'url-protocol',
					label: 'Protocol',
					displayText: 'https',
					suffix: '://'
				},
				{
					id: 'url-subdomain',
					label: 'Subdomain',
					displayText: 'en',
					suffix: '.'
				},
				{
					id: 'url-domain',
					label: 'Domain',
					displayText: 'wikipedia',
					suffix: '.'
				},
				{ id: 'url-tld', label: 'Top-level domain', displayText: 'org' },
				{
					id: 'url-path',
					label: 'Path',
					displayText: '/wiki/Digital_humanities'
				},
				{
					id: 'url-fragment',
					label: 'Fragment',
					prefix: '#',
					displayText: 'Digital_archives'
				}
			],
			feedback: [
				'The complete answer, from left to right, is `https` (protocol), `en` (subdomain), `wikipedia` (domain), `org` (top-level domain), `/wiki/Digital_humanities` (path), and `Digital_archives` (fragment).',
				'Formally, `https` is the URL scheme, often called its protocol. The path is one URL component; its `wiki` and `Digital_humanities` segments can be described as a route and subroute. The `#` symbol starts the fragment, and `Digital_archives` is its value. A fragment can identify a location within a page.'
			]
		}),
		dragAndDrop({
			slug: 'url-query-params',
			title: 'Query parameters',
			question: [
				'Consider the following URL for a simple web search: `https://duckduckgo.com/?q=Digital%20Humanities&df=d&ia=web`',
				'After the `?` it contains three so called *query parameters*, separated by an `&`. Each of them carries information about the search. Read each query parameter as a name/value pair (written `name=value`). Can you guess the meaning of each query parameter?'
			],
			items: [
				{ id: 'search-term', text: 'Search term' },
				{ id: 'date-filter', text: 'Date filter' },
				{ id: 'search-type', text: 'Search type' }
			],
			targets: [
				{
					id: 'query-search-term',
					label: 'Search term parameter',
					prefix: 'https://duckduckgo.com/?',
					displayText: 'q=Digital%20Humanities',
					suffix: '&'
				},
				{
					id: 'query-date-filter',
					label: 'Date filter parameter',
					displayText: 'df=d',
					suffix: '&'
				},
				{
					id: 'query-search-type',
					label: 'Search type parameter',
					displayText: 'ia=web'
				}
			],
			answerKey: {
				'search-term': 'query-search-term',
				'date-filter': 'query-date-filter',
				'search-type': 'query-search-type'
			},
			feedback:
				'Each query parameter is a name/value pair. `q=Digital%20Humanities` uses the name `q` for the search term, whose value decodes to “Digital Humanities.” `df=d` uses `df` to request results from the past day. `ia=web` selects web results. The `?` starts the query string, `=` separates a name from its value, and `&` separates one parameter pair from the next. These are URL query parameters, not HTML attributes.'
		}),
		{
			id: 'url-encoding',
			prompt: 'URL Encodings.',
			type: 'drag-n-drop',
			instructions: [
				'The search term in the last exercise contains `Digital%20Humanities`. This is beause whitespaces are not allowed as part of URLs, so they must be encoded with `%20`. Use this [URL Encoder/Decoder Tool](https://www.urlencoder.io/) to find what the encoded symbols represent, then match each code to its decoded character.'
			],
			items: [
				{ id: 'encoded-space', text: '%20' },
				{ id: 'encoded-slash', text: '%2F' },
				{ id: 'encoded-question', text: '%3F' },
				{ id: 'encoded-ampersand', text: '%26' },
				{ id: 'encoded-equals', text: '%3D' }
			],
			targets: [
				{ id: 'decoded-space', label: 'Space', displayText: 'space' },
				{ id: 'decoded-slash', label: 'Slash', displayText: '/' },
				{ id: 'decoded-question', label: 'Question mark', displayText: '?' },
				{ id: 'decoded-ampersand', label: 'Ampersand', displayText: '&' },
				{ id: 'decoded-equals', label: 'Equals sign', displayText: '=' }
			],
			answerKey: {
				'encoded-space': 'decoded-space',
				'encoded-slash': 'decoded-slash',
				'encoded-question': 'decoded-question',
				'encoded-ampersand': 'decoded-ampersand',
				'encoded-equals': 'decoded-equals'
			},
			feedback:
				'In `Digital%20Humanities`, `%20` decodes to a space, producing “Digital Humanities.” Other useful examples are `%2F` for `/`, `%3F` for `?`, `%26` for `&`, and `%3D` for `=`. These percent-encoded forms represent a byte using `%` followed by two hexadecimal digits. Encoding reserved characters inside a value keeps them from being mistaken for URL separators: for example, `&` separates query parameters and `=` separates each name from its value.'
		}
	]
};
