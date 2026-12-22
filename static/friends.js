(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const clamp = n => Math.max(-1, Math.min(1, n));

    function prepare(card) {
        const front = card.querySelector('.friend-front');
        const back = card.querySelector('.friend-back');
        const faceButton = front.querySelector('button');
        const returnButton = back.querySelector('button');
        const image = front.querySelector('img');
        function useInitial() {
            card.classList.add('no-avatar');
        }
        image.addEventListener('error', useInitial, {once: true});
        if (image.complete && !image.naturalWidth) useInitial();
        let start, dragged = false;
        let frame, lastTime, x = 0, y = 0, targetX = 0, targetY = 0;
        let light = 0, targetLight = 0;

        // The untransformed wrapper is the reference even when the card turns.
        function animate(time) {
            const dt = Math.min(time - lastTime, 64);
            const step = 1 - Math.exp(-dt / (targetLight ? 54 : 84));
            lastTime = time;
            x += (targetX - x) * step;
            y += (targetY - y) * step;
            light += (targetLight - light) * step;
            const done = Math.abs(x - targetX) + Math.abs(y - targetY) + Math.abs(light - targetLight) < .004;
            if (done) {
                x = targetX;
                y = targetY;
                light = targetLight;
            }
            card.style.setProperty('--fx', x.toFixed(4));
            card.style.setProperty('--fy', y.toFixed(4));
            card.style.setProperty('--shine', light.toFixed(3));
            card.style.setProperty('--pointer-from-center', Math.min(1, Math.hypot(x, y)).toFixed(4));
            frame = done ? null : requestAnimationFrame(animate);
        }

        function move(px, py) {
            targetX = px;
            targetY = py;
            if (!frame) {
                lastTime = performance.now();
                frame = requestAnimationFrame(animate);
            }
        }

        function follow(event) {
            if (reduced.matches || !event.isPrimary) return;
            targetLight = 1;
            const box = card.getBoundingClientRect();
            move(clamp(2 * (event.clientX - box.left) / box.width - 1),
                 clamp(2 * (event.clientY - box.top) / box.height - 1));
        }

        function reset() {
            start = null;
            targetLight = 0;
            if (light || x || y || frame) move(0, 0);
        }

        function turn(showBack) {
            card.classList.toggle('is-flipped', showBack);
            front.inert = showBack;
            back.inert = !showBack;
            (showBack ? returnButton : faceButton).focus({preventScroll: true});
        }

        card.addEventListener('pointerdown', event => {
            if (!event.isPrimary) return;
            dragged = false;
            start = event;
            follow(event);
        });
        card.addEventListener('pointermove', event => {
            if (start && event.pointerId === start.pointerId &&
                Math.hypot(event.clientX - start.clientX, event.clientY - start.clientY) > 7) {
                dragged = true;
            }
            follow(event);
        });
        card.addEventListener('pointerup', event => {
            start = null;
            if (event.pointerType !== 'mouse') reset();
        });
        card.addEventListener('pointerleave', reset);
        card.addEventListener('pointercancel', reset);
        card.addEventListener('click', event => {
            if (dragged && event.detail) {
                event.preventDefault();
                return;
            }
            const button = event.target.closest('.friend-flip');
            if (button) turn(button === faceButton);
        });
        card.addEventListener('keydown', event => {
            if (event.key === 'Escape' && front.inert) turn(false);
        });
        reduced.addEventListener('change', reset);
        back.inert = true;
        card.classList.add('is-ready');
    }

    document.querySelectorAll('.friend-card').forEach(prepare);
})();
