function rgbToLinear(value: number): number {
	const channel = value / 255;
	return channel <= 0.04045 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
}

export function getContrastLineColor(backgroundColor: string): string {
	if (!/^#[0-9a-f]{6}$/i.test(backgroundColor)) return '#334155';

	const red = parseInt(backgroundColor.slice(1, 3), 16);
	const green = parseInt(backgroundColor.slice(3, 5), 16);
	const blue = parseInt(backgroundColor.slice(5, 7), 16);
	const luminance =
		0.2126 * rgbToLinear(red) + 0.7152 * rgbToLinear(green) + 0.0722 * rgbToLinear(blue);

	const contrastWithBlack = (luminance + 0.05) / 0.05;
	const contrastWithWhite = 1.05 / (luminance + 0.05);
	return contrastWithBlack >= contrastWithWhite ? '#111827' : '#ffffff';
}
