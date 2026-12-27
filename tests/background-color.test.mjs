import assert from 'node:assert/strict';
import test from 'node:test';
import { getContrastLineColor } from '../src/lib/contrast-line-color.ts';

test('path lines use high-contrast colors for dark and light backgrounds', () => {
	assert.equal(getContrastLineColor('#000000'), '#ffffff');
	assert.equal(getContrastLineColor('#202020'), '#ffffff');
	assert.equal(getContrastLineColor('#ffffff'), '#111827');
	assert.equal(getContrastLineColor('#d0dfd7'), '#111827');
});
