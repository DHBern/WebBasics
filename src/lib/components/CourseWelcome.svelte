<script lang="ts">
	import { resolve } from '$app/paths';
	import { tick } from 'svelte';
	import { getCourse } from '#lib/content/course.js';
	import ExerciseBridge from './ExerciseBridge.svelte';
	import ExerciseFeedback from './ExerciseFeedback.svelte';
	import Button from './Button.svelte';
	import ButtonLink from './ButtonLink.svelte';

	let {
		courseId,
		firstSectionId
	}: {
		courseId: 'html' | 'css' | 'advanced-concepts';
		firstSectionId: string;
	} = $props();
	let courseTitle = $derived(getCourse(courseId)?.title ?? courseId);
	let courseDescription = $derived(getCourse(courseId)?.description ?? '');
	let feedbackVisible = $state(false);
	let feedbackWidth = $state('100%');
	let feedbackOffset = $state('0');

	async function toggleFeedbackDemo() {
		feedbackVisible = !feedbackVisible;
		await tick();
		requestAnimationFrame(() => {
			const feedbackBridge = Array.from(
				document.querySelectorAll<HTMLElement>('.exercise-bridge')
			).find((bridge) =>
				bridge.querySelector('.feedback-demo-submit')
			);
			const bridge = feedbackBridge?.querySelector<HTMLElement>('.bridge-box');
			const content = document.querySelector<HTMLElement>('.exercise-path-content');
			if (!bridge || !content) return;
			const bridgeRect = bridge.getBoundingClientRect();
			const contentRect = content.getBoundingClientRect();
			feedbackWidth = `${bridgeRect.width}px`;
			feedbackOffset = `${bridgeRect.left - contentRect.left}px`;
			requestAnimationFrame(() => {
				window.dispatchEvent(new CustomEvent('exercise-path-update'));
			});
		});
	}
</script>

<ExerciseBridge title={courseTitle} size="wide" noReporting>
	<h1>{courseTitle}</h1>
	<p>{courseDescription}</p>
</ExerciseBridge>

<ExerciseBridge title="Learning by doing" size="wide" noReporting>
	<h2>Code along!</h2>
	<p>
		We highly recommend, you play with the code snippets that you find in the exercises. There are many ways to do this:
	</p>
		
	<ul>
		<li><strong>Use <a href="https://vscodium.com/" class="text-orange-700 underline decoration-orange-300 underline-offset-4 hover:text-orange-900"
				target="_blank"
				rel="noreferrer">VS Codium</a></strong> and preview the HTML document in your browser. You can use the <a href="https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer" class="text-orange-700 underline decoration-orange-300 underline-offset-4 hover:text-orange-900"
				target="_blank"
				rel="noreferrer">live-server plugin</a>, so you don't have to constantly reload the browser window.</li>
		<li><strong>Use <a href="https://developer.mozilla.org/play" class="text-orange-700 underline decoration-orange-300 underline-offset-4 hover:text-orange-900"
				target="_blank"
				rel="noreferrer">MDN Playground</a></strong>, which works directly in the browser without login. It's suitable for small, single-page projects.</li>
		<li><strong>
			Use <a href="https://codepen.io/" class="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-4 hover:text-orange-900"
					target="_blank"
					rel="noreferrer">Codepen</a>
		</strong> for large multi-page projects that you want to share online. For this, you need an account, which you can create for free with a throw-away email address.</li>
	</ul>

</ExerciseBridge>

<ExerciseBridge title="Learning by doing" size="wide" noReporting>
	<h2>Don't worry if you don't know every answer</h2>
	<p>
		The W3School videos should give you a good basis to answer most exercises.
		However, some exercises deliberately go beyond the videos and are designed to teach you important concepts. This means, you do <em>not</em> need to know all the answers beforehand. 
		<strong>Instead, try out what you think is plausible and learn from the feedback.
			It is completely okay to hand in wrong answers, as long as you really tried yourself.</strong>
		</p>
		<p> If your answers are incorrect, you can hit "try again" until you get it right.
			This feature is there for you to learn.
		Note, however, that this won't change the answers written to your JSON export, as this will only contain your first answers. <strong>Please don't try to tweak them.</strong> The reason why we store what you first answer is to help us identify common mistakes across the class when preparing the consultation hour.
	</p>
</ExerciseBridge>

<ExerciseBridge title="You'll get Feedback!" size="wide" noReporting>
	<h2>Feedback!</h2>
	<p>
		Please don't expect personal feedback from us, on your course submissions. Instead, you receive instant feedback for each exercise after you hit submit.
	</p>
	<Button
		type="button"
		class="feedback-demo-submit w-max mt-2"
		aria-expanded={feedbackVisible}
		onclick={toggleFeedbackDemo}
	>
		Try it out!
	</Button>
</ExerciseBridge>
{#if feedbackVisible}
	<ExerciseFeedback
		id="feedback-demo"
		feedback="The feedback is the same for everyone, irrespective of your answers. It contains the correct answer, explains common pitfalls, and provides you with further material that you should at least know it exists. Unless explicitly marked as bonus, all feedback is a **mandatory** part of the course."
		width={feedbackWidth}
		marginLeft={feedbackOffset}
		demo
		noReporting
	/>
{/if}


<ExerciseBridge title="Handing in answers" size="wide" noReporting>
	<h2>Handing in answers</h2>
	<p>
		Your answers are saved in this browser and can be exported when the course is complete.
		To finish a course, <strong>download the JSON file</strong> with your answers in the Course completion section at the end of this course.
		Then, <strong>upload it to Ilias.</strong>
	</p>
	<p>
		If you want to start over, in the Course completion section, you can also reset your progress as well as your comments.
	</p>
</ExerciseBridge>

<ExerciseBridge title="Help improve this course" size="wide" demo>
	<h2>Help improve this course</h2>

<p>
	We welcome bug reports and any other comments, for example if you think an exercise felt too easy or
	too difficult. Your feedback helps us improve the course for future students.
</p>
<p>
	Use the
	<strong class="inline-block align-middle">
		<svg
			aria-hidden="true"
			class="h-7 w-7 rounded-full border p-1"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
		</svg>
	</strong>
	button at the bottom of exercise and text blocks or the form at the end of each section. Saved
	comments stay in the browser and are included in your JSON export.
</p>
</ExerciseBridge>

<ExerciseBridge title="Ready?" noReporting>
	<h2 class="pb-2">Ready?</h2>
<ButtonLink
class="w-max mt-2"
		href={`${resolve('/courses/[course]/[section]', {
			course: courseId,
			section: firstSectionId
		})}/`}
	>Start the course</ButtonLink>
</ExerciseBridge>
