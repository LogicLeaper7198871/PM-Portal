// /js/ui.js

/**
 * Shows a specific content section and updates the navigation links.
 * @param {string} id - The ID of the section to show.
 */
export function showSection(id) {
    // Hide all content sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });

    // Show the target section
    const activeSection = document.getElementById(id);
    if (activeSection) {
        activeSection.classList.add('active');
    }

    // Update navigation links (desktop and mobile)
    document.querySelectorAll('.nav-link, #mobile-menu a').forEach(link => {
        link.classList.toggle('active', link.dataset.section === id);
    });

    // Scroll to top of the page
    window.scrollTo(0, 0);
}

/**
 * Shows a specific tab within a tab group.
 * @param {HTMLElement} clickedTab - The tab element that was clicked.
 */
export function showTab(clickedTab) {
    const tabGroup = clickedTab.dataset.tabGroup;
    const tabTarget = clickedTab.dataset.tabTarget;

    // Hide all tabs in the same group
    document.querySelectorAll(`.${tabGroup}-tab`).forEach(tabContent => {
        tabContent.classList.add('hidden');
    });

    // Show the target tab content
    const targetContent = document.getElementById(`${tabTarget}-tab`);
    if (targetContent) {
        targetContent.classList.remove('hidden');
    }

    // Update active state for tab buttons in the same group
    clickedTab.parentElement.querySelectorAll('.tab').forEach(button => {
        button.classList.remove('active');
    });
    clickedTab.classList.add('active');
}

/**
 * Closes the mobile navigation menu.
 */
export function closeMenu() {
    document.getElementById('mobile-menu').classList.add('hidden');
}
