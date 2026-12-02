(() => {
    const menu = document.querySelector(".origin-menu");
    const toggle = menu?.querySelector("summary");
    if (!menu || !toggle) return;

    let isOpen = menu.open;
    let closeTimer;
    let openingFrame;
    const ms = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 160;

    menu.classList.add("origin-menu--enhanced");

    toggle.addEventListener("click", (e) => {
        e.preventDefault();
        isOpen = !isOpen;
        clearTimeout(closeTimer);
        cancelAnimationFrame(openingFrame);

        if (isOpen) {
            menu.open = true;
            openingFrame = requestAnimationFrame(() => {
                menu.classList.add("is-open");
                openingFrame = null;
            });
        } else {
            menu.classList.remove("is-open");
            closeTimer = setTimeout(() => {
                menu.open = false;
                closeTimer = null;
            }, ms);
        }
    });
})();