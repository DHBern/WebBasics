import type { CourseSectionDefinition } from '../../types.ts';
import { mcq } from '../../exercise-normalization.ts';

export const formsButtonsSection: CourseSectionDefinition = {
	id: 'forms-buttons',
	title: 'Forms and Buttons',
	questions: {
		'form-control-terminology': mcq({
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
		}),
		'form-needs-server': mcq({
			title: 'Forms and Servers',
			question: 'Is it true, that for a form to work, we need a web server?',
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
				'If you clicked *yes* this is absolutely fine, since for common GET and POST forms, a server usually handles the request. This is outside the scope of this course.',
				'However, a form can also use a `mailto:` action to open an email client with a prefilled address, subject, and message. This works without a server and you are going to use this in the *Mini project*.'
			]
		}),
		'form-submit-behavior': mcq({
			title: 'Submit Behavior',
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
		}),
		'boolean-disabled': mcq({
			title: 'Disabling Buttons',
			question:
				'Compare `<button disabled="true">` and `<button disabled>`. Which statements are correct?',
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
					text: 'The user cannot click the disabled button.',
					correct: true
				},
				{
					id: 'cannot-activate',
					text: 'The user cannot activate the disabled button.',
					correct: false
				}
			],
			feedback: [
				'Disabled buttons cannot be clicked by the user, however, if they open the DevTools, they can simply remove the `disabled` attribute and interact with the button.',
				'Boolean attributes are true when present, regardless of their string value. Therefore `disabled="false"` is still disabled; omit the attribute to enable the button. The same applies to `<input required>`.'
			]
		}),
		'label-input-association': mcq({
			title: 'Input Labels',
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
				'Both variants work, but they have their own advantages and disadvantages. Wrapping an input inside its label spares you to set an id, which is a big plus, since ids must be unique over the full page. On the other hand, it changes the relative hierarchy in which the label and the input stand to each other. This heavily influences how you have to position and style the labels with CSS. So, while the choice depends on the context, just note, that both approaches are possible.'
			]
		})
	}
};
