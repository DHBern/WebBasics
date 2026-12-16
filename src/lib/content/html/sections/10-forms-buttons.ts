import type { CourseSection } from '../../types.ts';
import { dragAndDrop, input, mcq, option, sort } from '../../exercise-builders.ts';

export const formsButtonsSection: CourseSection = {
	id: 'forms-buttons',
	title: 'Forms and Buttons',
	questions: [
		mcq({
			slug: 'form-control-terminology',
			title: 'Checkboxes and Radio buttons',
			question: 'Choose the correct statements.',
			options: [
				option(
					'radio-multiple',
					'A group of radio buttons can have multiple checked items.',
					false
				),
				option('checkbox-multiple', 'A group of checkboxes can have multiple checked items.', true),
				option(
					'radio-input',
					'A radio button is an `<input type="radio">`, not a `<button>` element.',
					true
				)
			]
		}),
		mcq({
			slug: 'form-needs-server',
			title: 'Servers',
			question: '“For a form to work, we need a web server.”',
			options: [option('true', 'True', false), option('false', 'False', true)],
			feedback: [
				'If you clicked *yes* this is absolutely fine, since for common GET and POST forms, a server usually handles the request. However, a form can also use a `mailto:` action to open an email client with a prefilled address, subject, and message. This works without a server and you are going to use this in the *Mini project*.'
			]
		}),
		mcq({
			slug: 'form-submit-behavior',
			title: 'Form submit behavior',
			question: 'Choose the correct statements.',
			options: [
				option(
					'action-reload',
					'After submission, the page navigates/reloads at the route specified by the form’s `action`.',
					true
				),
				option(
					'button-submit',
					'A button inside a form submits it by default unless its type says otherwise.',
					true
				),
				option(
					'explicit-required',
					'A form with multiple buttons requires one to explicitly use `type="submit"` for any button to submit.',
					false
				)
			],
			feedback:
				'Buttons inside forms default to `type="submit"`. Set `type="button"` for a button that should *not* submit. Setting `type="reset"` resets the form.'
		}),
		mcq({
			slug: 'boolean-disabled',
			title: 'Disabling Buttons',
			question:
				'Compare `<button disabled=true>` and `<button disabled>`. Which statements are correct?',
			options: [
				option('same-behavior', 'Both buttons behave the same.', true),
				option('value-required', 'The `disabled` attribute must have a value.', false),
				option('cannot-click', 'The user cannot activate the disabled button.', true),
				option('cannot-hover', 'The user cannot hover over the disabled button.', false)
			],
			feedback:
				'Boolean attributes are true when present, regardless of their string value. Therefore `disabled="false"` is still disabled; omit the attribute to enable the button. The same applies to `required`.'
		}),
		mcq({
			slug: 'label-input-association',
			title: 'Labels',
			question: [
				'Compare the two code snippets. Which statements are correct?',
				'```html\n<form>\n	<label for="uid">User ID</label>\n	<input type="text" id="uid" name="uid" />\n	<label for="pwd">Password</label>\n	<input type="password" id="pwd" name="pwd" />\n	<button>Log in</button>\n</form>```',
				'```html\n<form>\n  <label>User ID\n    <input type="text" name="uid">\n  </label>\n  <label>Password\n    <input type="password" name="pwd">\n  </label>\n  <button>Log in</button>\n</form>'
			],
			options: [
				option('first-better', 'The first snippet is better.', false),
				option('second-better', 'The second snippet is better.', false),
				option('only-first', 'Only the first snippet works as written.', false),
				option('only-second', 'Only the second snippet works.', false),
				option('neither', 'Nothing of the above.', true)
			],
			feedback: [
				'Both variants work, but they have their own advantages and disadvantages. While wrapping a input inside its label spares you to set an id (which must be unique over the full page), it changes the relative hierarchy in which the label and the input stand to each other. This heavily influences how you have to position and style the labels with CSS.'
			]
		})
	]
};
