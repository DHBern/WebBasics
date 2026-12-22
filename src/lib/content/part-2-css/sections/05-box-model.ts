import type { CourseSectionDefinition } from '../../types.ts';
import { mcq, sort } from '../../exercise-normalization.ts';

export const boxModelSection: CourseSectionDefinition = {
	id: 'box-model',
	title: 'Box Model',
	questions: {
		'box-model-layers': sort({
			title: 'Order the box-model layers',
			question:
				'The CSS box model has four main areas. Place them in the correct order from the inside of an element to the outside.',
			items: [
				{ id: 'content', text: 'Content' },
				{ id: 'padding', text: 'Padding' },
				{ id: 'border', text: 'Border' },
				{ id: 'margin', text: 'Margin' }
			],
			targets: [
				{ id: 'position-1', label: 'Innermost' },
				{ id: 'position-2', label: '2' },
				{ id: 'position-3', label: '3' },
				{ id: 'position-4', label: 'Outermost' }
			],
			answerKey: {
				content: 'position-1',
				padding: 'position-2',
				border: 'position-3',
				margin: 'position-4'
			},
			feedback:
				'Padding creates space inside the border around the content. Margin creates space outside the border, separating the element from neighboring elements.'
		}),
		'box-model-sizing': mcq({
			title: 'Box sizing and total width',
			question: [
				'Consider the following declaration. Which statements are correct?',
				'```css\n.box {\n  width: 200px;\n  padding: 20px;\n  border: 5px solid black;\n}\n```'
			],
			options: [
				{
					id: 'total-200',
					text: 'The element has a total outer width of `200px`, including padding and border.',
					correct: false
				},
				{
					id: 'content-150',
					text: 'The content area is `150px` wide.',
					correct: false
				},
				{
					id: 'content-200',
					text: 'The content area is `200px` wide.',
					correct: true
				},
				{
					id: 'margin-included',
					text: 'The margin is included in the `200px` total width.',
					correct: false
				},
				{
					id: 'padding-doubles',
					text: 'Padding is added twice because there is padding on both the left and right.',
					correct: true
				}
			],
			feedback:
				[
					'By default, the declared `width: 200px` includes only the content-box. If the element has any padding and border, they are added to the content width, so the total *element width* is `200px + 20px + 20px + 5px + 5px = 250px`.',
					'You can change this behavior by declaring `box-sizing: border-box`. In this case, the total element width is `200px`. The `40px` of horizontal padding and `10px` of horizontal border are subtracted from the total width, so the available *content width* is `200px - 20px - 20px - 5px - 5px = 150px`.',
					'Margin is always outside the border and is not included.',
					'If this feels still confusing to you, you can read more about the [Box Model](https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model) and the [CSS box-sizing property](https://developer.mozilla.org/en-US/docs/Web/CSS/box-sizing) in the MDN documentation.'
				]
		}),
		'padding-margin-choice': mcq({
			title: 'Padding or margin?',
			question: [
				'In practice you always have to choose between different spacing strategies. Often the question comes down to whether to use padding or margin for spacing.',
				'Which spacing strategy do you think is the clearest in this multi-paragraph layout?'
			],
			blocks: [
				{
					type: 'component',
					component: 'padding-margin-strategies'
				}
			],
			options: [
				{
					id: 'strategy-1',
					text: 'Strategy (1) is to be preferred, since it separates the spacing at the section edges from the spacing between paragraphs.',
					correct: true
				},
				{
					id: 'strategy-2',
					text: 'Strategy (2) is to be preferred, since it uses the least CSS code.',
					correct: false
				},
				{
					id: 'strategy-3',
					text: 'Strategy (3) is to be preferred, since it uses padding for paragraph spacing.',
					correct: false
				},
				{
					id: 'adjacent-siblings',
					text: 'In (1), `section p + p` matches only the second paragraph because it has two siblings.',
					correct: false
				},
				{
					id: 'margin-collapse',
					text: 'In (2), the visualisation is wrong because the vertical margins between paragraphs add up to `2rem`.',
					correct: false
				},
				{
					id: 'padding-affects-box',
					text: 'In (3), the vertical paddings between paragraphs add up to `1rem`, and the first top and last bottom padding are removed.',
					correct: true
				}
			],
			feedback:
				[
				'Strategy (1) is a clear choice because section padding controls the edge spacing, while paragraph margins control the spacing between siblings. This clear separation of concerns makes the layout easier to understand and maintain. Shorter CSS alone does not make (2) preferable. Using padding does not automatically make (3) preferable. As soon as you give the paragraphs a border or background-color, the padding will visibly affect the layout.',
				'The selector `section p + p` matches every paragraph immediately preceded by another paragraph with the same parent: both the second and third paragraphs in this example.',
				'In (2) it may be counterintuitive at first, but adjacent vertical paragraph margins collapse, so the two `1rem` margins between paragraphs produce a `1rem` gap, not `2rem`. Read more about [margin collapsing on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Margin_collapsing).',
				'Importantly, margin collapsing does not apply to paddings. So in (3), adjacent `0.5rem` paddings indeed add up to `1rem`.'
				]
			})
	}
};
