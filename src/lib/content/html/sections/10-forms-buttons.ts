import type { CourseSectionDefinition } from '../../types.ts';
export const formsButtonsSection: CourseSectionDefinition = {
	id: 'forms-buttons',
	title: 'Forms and Buttons',
	questions: [
		{
			slug: 'form-control-terminology',
			type: 'multiple-choice',
			title: 'Checkboxes and Radio buttons',
			question: 'Choose the correct statements.',
			options: [
				{
					id: 'radio-multiple',
					text: 'A group of radio buttons can have multiple checked items.',
					correct: false
				},
				{
					id: 'checkbox-multiple',
					text: 'A group of checkboxes can have multiple checked items.',
					correct: true
				},
				{
					id: 'radio-input',
					text: 'A radio button is an `<input type="radio">`, not a `<button>` element.',
					correct: true
				}
			]
		},
		{
			slug: 'form-needs-server',
			type: 'multiple-choice',
			title: 'Servers',
			question: '“For a form to work, we need a web server.”',
			options: [
				{
					id: 'true',
					text: 'True',
					correct: false
				},
				{
					id: 'false',
					text: 'False',
					correct: true
				}
			],
			feedback: [
				'If you clicked *yes* this is absolutely fine, since for common GET and POST forms, a server usually handles the request. However, a form can also use a `mailto:` action to open an email client with a prefilled address, subject, and message. This works without a server and you are going to use this in the *Mini project*.'
			]
		},
		{
			slug: 'form-submit-behavior',
			type: 'multiple-choice',
			title: 'Form submit behavior',
			question: 'Choose the correct statements.',
			options: [
				{
					id: 'action-reload',
					text: 'After submission, the page navigates/reloads at the route specified by the form’s `action`.',
					correct: true
				},
				{
					id: 'button-submit',
					text: 'A button inside a form submits it by default unless its type says otherwise.',
					correct: true
				},
				{
					id: 'explicit-required',
					text: 'A form with multiple buttons requires one to explicitly use `type="submit"` for any button to submit.',
					correct: false
				}
			],
			feedback:
				'Buttons inside forms default to `type="submit"`. Set `type="button"` for a button that should *not* submit. Setting `type="reset"` resets the form.'
		},
		{
			slug: 'boolean-disabled',
			type: 'multiple-choice',
			title: 'Disabling Buttons',
			question:
				'Compare `<button disabled=true>` and `<button disabled>`. Which statements are correct?',
			options: [
				{
					id: 'same-behavior',
					text: 'Both buttons behave the same.',
					correct: true
				},
				{
					id: 'value-required',
					text: 'The `disabled` attribute must have a value.',
					correct: false
				},
				{
					id: 'cannot-click',
					text: 'The user cannot activate the disabled button.',
					correct: true
				},
				{
					id: 'cannot-hover',
					text: 'The user cannot hover over the disabled button.',
					correct: false
				}
			],
			feedback:
				'Boolean attributes are true when present, regardless of their string value. Therefore `disabled="false"` is still disabled; omit the attribute to enable the button. The same applies to `required`.'
		},
		{
			slug: 'label-input-association',
			type: 'multiple-choice',
			title: 'Labels',
			question: [
				'Compare the two code snippets. Which statements are correct?',
				'```html\n<form>\n	<label for="uid">User ID</label>\n	<input type="text" id="uid" name="uid" />\n	<label for="pwd">Password</label>\n	<input type="password" id="pwd" name="pwd" />\n	<button>Log in</button>\n</form>```',
				'```html\n<form>\n  <label>User ID\n    <input type="text" name="uid">\n  </label>\n  <label>Password\n    <input type="password" name="pwd">\n  </label>\n  <button>Log in</button>\n</form>'
			],
			options: [
				{
					id: 'first-better',
					text: 'The first snippet is better.',
					correct: false
				},
				{
					id: 'second-better',
					text: 'The second snippet is better.',
					correct: false
				},
				{
					id: 'only-first',
					text: 'Only the first snippet works as written.',
					correct: false
				},
				{
					id: 'only-second',
					text: 'Only the second snippet works.',
					correct: false
				},
				{
					id: 'neither',
					text: 'Nothing of the above.',
					correct: true
				}
			],
			feedback: [
				'Both variants work, but they have their own advantages and disadvantages. While wrapping a input inside its label spares you to set an id (which must be unique over the full page), it changes the relative hierarchy in which the label and the input stand to each other. This heavily influences how you have to position and style the labels with CSS.'
			]
		}
	]
};
