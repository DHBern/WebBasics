type DragStartPosition = {
	pointerX: number;
	pointerY: number;
	sourceWidth: number;
};

const DRAGGED_ELEMENT_ID = 'dnd-action-dragged-el';
const DRAG_MAX_WIDTH_PX = 384;

export function initializeDndDragGhost() {
	let dragStart: DragStartPosition | undefined;
	let settlingGhost = false;

	const recordDragPointer = (event: MouseEvent | TouchEvent) => {
		const point =
			'touches' in event
				? event.touches[0]
				: event instanceof MouseEvent
					? event
					: undefined;
		if (!point) return;

		const chip = (event.target as Element).closest('.sort-chip');
		if (!chip) return;

		const rect = chip.getBoundingClientRect();
		dragStart = {
			pointerX: point.clientX,
			pointerY: point.clientY,
			sourceWidth: rect.width
		};
	};

	const centerDraggedGhost = () => {
		if (!dragStart || settlingGhost) return;

		const dragged = document.getElementById(DRAGGED_ELEMENT_ID);
		if (!dragged) return;

		settlingGhost = true;
		const maxWidth = Math.min(DRAG_MAX_WIDTH_PX, window.innerWidth - 32);
		const ghostWidth = Math.min(dragStart.sourceWidth, maxWidth);

		dragged.style.setProperty('width', `${ghostWidth}px`, 'important');
		dragged.style.setProperty('height', 'auto');

		const settleCenter = () => {
			if (!dragStart) {
				settlingGhost = false;
				return;
			}

			const rect = dragged.getBoundingClientRect();
			dragged.style.setProperty(
				'top',
				`${dragStart.pointerY - rect.height / 2}px`,
				'important'
			);
			dragged.style.setProperty(
				'left',
				`${dragStart.pointerX - rect.width / 2}px`,
				'important'
			);
			dragged.style.transform = 'translate3d(0, 0, 0)';
		};

		window.requestAnimationFrame(() => {
			window.requestAnimationFrame(() => {
				settleCenter();
				settlingGhost = false;
				dragStart = undefined;
			});
		});
	};

	const dragObserver = new MutationObserver(centerDraggedGhost);
	dragObserver.observe(document.body, { childList: true, subtree: true });

	window.addEventListener('mousedown', recordDragPointer, true);
	window.addEventListener('touchstart', recordDragPointer, true);

	return () => {
		window.removeEventListener('mousedown', recordDragPointer, true);
		window.removeEventListener('touchstart', recordDragPointer, true);
		dragObserver.disconnect();
	};
}
