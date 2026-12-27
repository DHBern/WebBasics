import { backgroundColorStorageKey } from './storage-keys.js';
import { getContrastLineColor } from './contrast-line-color.js';

export { getContrastLineColor } from './contrast-line-color.js';

export const defaultBackgroundColor = '#d0dfd7';

const backgroundRuleId = 'webbasics-background-color';

function getBackgroundClass(color: string): string | null {
	if (!/^#[0-9a-f]{6}$/i.test(color)) return null;
	return `background-color-${color.slice(1).toLowerCase()}`;
}

function registerBackgroundRule(color: string): string | null {
	const backgroundClass = getBackgroundClass(color);
	if (!backgroundClass) return null;

	let ruleElement = document.querySelector<HTMLStyleElement>(`#${backgroundRuleId}`);
	if (!ruleElement) {
		ruleElement = document.createElement('style');
		ruleElement.id = backgroundRuleId;
		document.head.appendChild(ruleElement);
	}

	const rule = `body.${backgroundClass}, .course-page-layout.${backgroundClass} { background-color: ${color}; }`;
	if (!ruleElement.textContent?.includes(rule)) {
		ruleElement.textContent = `${ruleElement.textContent || ''}${rule}\n`;
	}

	return backgroundClass;
}

export function getBackgroundColor(): string {
	if (typeof localStorage === 'undefined') return defaultBackgroundColor;

	return localStorage.getItem(backgroundColorStorageKey) || defaultBackgroundColor;
}

export function applyBackgroundColor(color: string): void {
	if (typeof document === 'undefined') return;

	const backgroundClass = registerBackgroundRule(color);
	if (!backgroundClass) return;
	const lineColor = getContrastLineColor(color);
	document.documentElement.style.setProperty('--path-line-color', lineColor);
	document.body.style.setProperty('--path-line-color', lineColor);

	document.body.classList.forEach((className) => {
		if (className.startsWith('background-color-') && className !== backgroundClass) {
			document.body.classList.remove(className);
		}
	});
	if (!document.body.classList.contains(backgroundClass)) {
		document.body.classList.add(backgroundClass);
	}

	document.querySelectorAll<HTMLElement>('.course-page-layout').forEach((layout) => {
		layout.style.setProperty('--path-line-color', lineColor);
		layout.classList.forEach((className) => {
			if (className.startsWith('background-color-') && className !== backgroundClass) {
				layout.classList.remove(className);
			}
		});
		if (!layout.classList.contains(backgroundClass)) {
			layout.classList.add(backgroundClass);
		}
	});
}

export function saveBackgroundColor(color: string): void {
	if (typeof localStorage !== 'undefined') {
		localStorage.setItem(backgroundColorStorageKey, color);
	}
	applyBackgroundColor(color);
}
