class BeforeAfter {
    constructor(enteryObject) {
        const container = document.querySelector(enteryObject.id);
        if (!container) return;
        const before = container.querySelector('.bal-before');
        const beforeInset = container.querySelector('.bal-before-inset');
        const afterText = container.querySelector('.bal-afterPosition');
        const handle = container.querySelector('.bal-handle');

        const fitInset = () => beforeInset.setAttribute('style', 'width: ' + container.offsetWidth + 'px;');
        const setPosition = (percent) => {
            before.setAttribute('style', 'width: ' + percent + '%;');
            handle.setAttribute('style', 'left: ' + percent + '%;');
        };
        const moveTo = (clientX) => {
            const rect = container.getBoundingClientRect();
            const x = clientX - rect.left;
            if (x > 10 && x < rect.width - 10) {
                setPosition(x * 100 / rect.width);
                afterText.setAttribute('style', 'z-index: 1;');
            }
        };

        fitInset();
        window.addEventListener('resize', fitInset);
        // Initial slider position in percent, e.g. data-start="70"
        setPosition(parseFloat(container.dataset.start || '50'));

        container.addEventListener('mousemove', (e) => moveTo(e.clientX));
        container.addEventListener('touchmove', (e) => moveTo(e.changedTouches[0].clientX), { passive: true });
    }
}
