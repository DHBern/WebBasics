import type { CourseSection } from '../../types.ts';
import { dragAndDrop, input, mcq, option, sort } from '../../exercise-builders.ts';

export const listsTablesSection: CourseSection = {
	id: 'lists-tables',
	title: 'Lists and Tables',
	questions: [
		dragAndDrop({
			answerKey: {
				ul: 'list-category',
				td: 'table-category',
				ol: 'list-category',
				th: 'table-category',
				table: 'table-category',
				tr: 'table-category',
				li: 'list-category',
				caption: 'table-category'
			},
			slug: 'list-table-elements',
			title: 'Place the elements into table elements, list elements, both, or neither.',
			question: 'Each element belongs in the category describing its HTML role.',
			items: [
				{ id: 'ul', text: '<ul>' },
				{ id: 'td', text: '<td>' },
				{ id: 'ol', text: '<ol>' },
				{ id: 'th', text: '<th>' },
				{ id: 'table', text: '<table>' },
				{ id: 'tr', text: '<tr>' },
				{ id: 'li', text: '<li>' },
				{ id: 'caption', text: '<caption>' }
			],
			targets: [
				{ id: 'table-category', label: 'Table elements' },
				{ id: 'list-category', label: 'List elements' },
				{ id: 'both-category', label: 'Both' },
				{ id: 'neither-category', label: 'Neither' }
			],
			feedback: [
				'List elements include `<ul>`, `<ol>`, and `<li>`. Table elements include `<table>`, `<caption>`, `<tr>`, `<th>`, and `<td>`.',
				'<h3>List Elements</h3>\n<table>\n  <thead>\n    <tr>\n      <th scope="col">Tag</th>\n      <th scope="col">What it does</th>\n      <th scope="col">Example</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>ul</td>\n      <td>Unordered (bulleted) list</td>\n      <td>&lt;ul&gt;&lt;li&gt;A&lt;/li&gt;&lt;/ul&gt;</td>\n    </tr>\n    <tr>\n      <td>ol</td>\n      <td>Ordered (numbered) list</td>\n      <td>&lt;ol&gt;&lt;li&gt;First&lt;/li&gt;&lt;/ol&gt;</td>\n    </tr>\n    <tr>\n      <td>li</td>\n      <td>A single list item</td>\n      <td>&lt;li&gt;Item&lt;/li&gt;</td>\n    </tr>\n  </tbody>\n</table>\n\n**Nesting.** You can nest lists by inserting a full `<ul>` or `<ol>` block inside a `<li>` element. Like so you can also mix ordered and unordered lists.',
				'<h3>Table Elements</h3>\n<table>\n  <thead>\n    <tr>\n      <th scope="col">Tag</th>\n      <th scope="col">What it does</th>\n      <th scope="col">Example</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>table</td>\n      <td>Wraps the whole table</td>\n      <td>&lt;table&gt;...&lt;/table&gt;</td>\n    </tr>\n    <tr>\n      <td>caption</td>\n      <td>A title for the table</td>\n      <td>&lt;caption&gt;Prices&lt;/caption&gt;</td>\n    </tr>\n    <tr>\n      <td>thead / tbody / tfoot</td>\n      <td>Head, body, and footer groups</td>\n      <td>&lt;tbody&gt;...&lt;/tbody&gt;</td>\n    </tr>\n    <tr>\n      <td>tr</td>\n      <td>A table row</td>\n      <td>&lt;tr&gt;...&lt;/tr&gt;</td>\n    </tr>\n    <tr>\n      <td>th</td>\n      <td>A header cell with a scope</td>\n      <td>&lt;th scope="col"&gt;Name&lt;/th&gt;</td>\n    </tr>\n    <tr>\n      <td>td</td>\n      <td>A data cell; can span cells</td>\n      <td>&lt;td colspan="2" rowspan="2"&gt;X&lt;/td&gt;</td>\n    </tr>\n  </tbody>\n</table>'
			]
		})
	]
};
