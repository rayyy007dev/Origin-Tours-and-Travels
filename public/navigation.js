(() => {
    const existingHeader = document.querySelector(".navbar");

    if (!existingHeader || document.querySelector(".origin-menu")) {
        return;
    }

    const sourceLinks = existingHeader.querySelector(".nav-links");

    if (!sourceLinks) {
        return;
    }

    const copyLink = (source, className = "") => {
        const link = document.createElement("a");
        link.href = source.getAttribute("href") || "contact.html";
        link.textContent = source.textContent.trim();

        if (source.target) {
            link.target = source.target;
        }
        if (source.rel) {
            link.rel = source.rel;
        }
        if (source.hasAttribute("aria-current")) {
            link.setAttribute("aria-current", source.getAttribute("aria-current"));
        }
        if (className) {
            link.className = className;
        }
        if (className === "origin-navigation-cta") {
            link.style.color = getComputedStyle(source).color;
        }
        return link;
    };

    const menu = document.createElement("details");
    menu.className = "origin-menu origin-menu--enhanced";

    const toggle = document.createElement("summary");
    toggle.className = "origin-menu-toggle";

    const icon = document.createElement("span");
    icon.className = "origin-menu-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = "<span></span><span></span>";

    const label = document.createElement("span");
    label.textContent = "MENU";
    toggle.append(icon, label);

    const navigation = document.createElement("nav");
    navigation.className = "origin-navigation";
    navigation.setAttribute("aria-label", "Main navigation");

    const brand = document.createElement("div");
    brand.className = "origin-navigation-brand";
    brand.append("ORIGIN");
    const tagline = document.createElement("span");
    tagline.textContent = "JOURNEYS, WELL TOLD";
    brand.append(tagline);

    const list = document.createElement("div");
    list.className = "origin-navigation-list";

    sourceLinks.querySelectorAll(":scope > .nav-item").forEach((item) => {
        const mainLink = item.querySelector(":scope > .nav-link");
        if (!mainLink) {
            return;
        }

        list.append(copyLink(mainLink));

        const dropdown = item.querySelector(":scope > .dropdown");
        if (dropdown && mainLink.textContent.trim().toLowerCase() === "tours") {
            const sublist = document.createElement("div");
            sublist.className = "origin-navigation-sublist";
            dropdown.querySelectorAll("a").forEach((link) => {
                sublist.append(copyLink(link));
            });
            list.append(sublist);
        }
    });

    const callToAction = existingHeader.querySelector(".nav-btn");
    if (callToAction) {
        list.append(copyLink(callToAction, "origin-navigation-cta"));
    }

    navigation.append(brand, list);
    menu.append(toggle, navigation);
    existingHeader.replaceWith(menu);

    let isOpen = menu.open;
    let closeTimer;
    let openingFrame;
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : 160;

    toggle.addEventListener("click", (event) => {
        event.preventDefault();
        isOpen = !isOpen;
        window.clearTimeout(closeTimer);
        window.cancelAnimationFrame(openingFrame);

        if (isOpen) {
            menu.open = true;
            openingFrame = window.requestAnimationFrame(() => {
                menu.classList.add("is-open");
                openingFrame = null;
            });
            return;
        }

        menu.classList.remove("is-open");
        closeTimer = window.setTimeout(() => {
            menu.open = false;
            closeTimer = null;
        }, duration);
    });
})();
