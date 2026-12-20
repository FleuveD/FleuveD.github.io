const gallery = document.querySelector('.project-gallery');
const dialog = gallery.parentElement.querySelector('.gallery-dialog');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Ease in and out continuously, leaving more time for the final deceleration.
function glideProgress(t) {
    const phase = t + 0.3 * t * (1 - t);
    return (1 - Math.cos(Math.PI * phase)) / 2;
}

function createCarousel(container, onImageClick) {
    const track = container.querySelector('.gallery-track');
    const slides = [...track.querySelectorAll('a')];
    const thumbs = [...container.querySelectorAll('.gallery-thumb')];
    const count = slides.length;
    let selected = 0;
    let frame = null;
    const pending = [];

    function select(index) {
        selected = index;
        thumbs.forEach((thumb, i) => thumb.setAttribute('aria-pressed', String(i === index)));
        slides.forEach((slide, i) => slide.tabIndex = i === index ? 0 : -1);
    }

    function settle() {
        cancelAnimationFrame(frame);
        frame = null;
        track.style.removeProperty('--slide-offset');
        track.classList.remove('is-wrapping');
        track.scrollLeft = selected * track.getBoundingClientRect().width;
        track.classList.remove('is-sliding');
    }

    function jumpTo(index) {
        pending.length = 0;
        select(index);
        settle();
    }

    function move(step) {
        if (frame !== null) {
            pending.push(step);
            return;
        }
        const previous = selected;
        const next = (previous + step + count) % count;
        if (next === previous) return;

        // Put the last slide before the first for a one-width scroll across the loop.
        const wrapping = previous + step !== next;
        track.classList.add('is-sliding');
        track.classList.toggle('is-wrapping', wrapping);
        const width = track.getBoundingClientRect().width;
        const start = wrapping ? (step > 0 ? 0 : width) : track.scrollLeft;
        const end = wrapping ? (step > 0 ? width : 0) : next * width;
        track.scrollLeft = start;
        select(next);

        const duration = reducedMotion.matches ? 240 : 1000;
        let started;
        function scrollFrame(now) {
            started ??= now;
            const t = Math.min(1, (now - started) / duration);
            const position = start + (end - start) * glideProgress(t);
            track.scrollLeft = position;
            // Compensate for browsers rounding scrollLeft to whole pixels.
            track.style.setProperty('--slide-offset', (track.scrollLeft - position) + 'px');
            if (t < 1) {
                frame = requestAnimationFrame(scrollFrame);
            } else {
                settle();
                if (pending.length) move(pending.shift());
            }
        }
        frame = requestAnimationFrame(scrollFrame);
    }

    // Hand the track back to native snap scrolling on touch or trackpad input.
    function interrupt() {
        if (frame !== null) jumpTo(selected);
    }
    track.addEventListener('pointerdown', interrupt);
    track.addEventListener('wheel', event => {
        if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) interrupt();
    }, { passive: true });
    track.addEventListener('scroll', () => {
        if (frame !== null || !track.clientWidth) return;
        const index = Math.round(track.scrollLeft / track.clientWidth);
        if (index !== selected && slides[index]) select(index);
    }, { passive: true });

    thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => {
        pending.length = 0;
        move(i - selected);
    }));
    container.querySelector('.gallery-prev').addEventListener('click', () => move(-1));
    container.querySelector('.gallery-next').addEventListener('click', () => move(1));
    slides.forEach((slide, i) => slide.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || !dialog.showModal) return;
        event.preventDefault();
        onImageClick(i);
    }));

    select(0);
    return {
        get index() { return selected; },
        move, jumpTo,
        focus() { slides[selected].focus({ preventScroll: true }); }
    };
}

let expanded = null;
const inline = createCarousel(gallery, index => {
    inline.jumpTo(index);
    const copy = gallery.cloneNode(true);
    copy.querySelectorAll('.fade-up').forEach(el => el.classList.remove('fade-up', 'visible'));
    dialog.append(copy);
    expanded = createCarousel(copy, () => dialog.close());
    dialog.showModal();
    expanded.jumpTo(index);
});

gallery.parentElement.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const carousel = expanded || inline;
    carousel.move(event.key === 'ArrowLeft' ? -1 : 1);
    if (event.target.closest('.gallery-track a')) carousel.focus();
});

dialog.querySelector('.gallery-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
    const index = expanded.index;
    expanded.jumpTo(index);
    dialog.querySelector('.project-gallery').remove();
    expanded = null;
    inline.jumpTo(index);
    inline.focus();
});
