// /js/main.js

import { showSection, showTab, closeMenu } from './ui.js';
import { initializeComplexityModule } from './modules/complexity.js';
import { initializeDeliverablesModule } from './modules/deliverables.js';
import { initializeCompetencyModule } from './modules/competency.js';
import { initializeOzoneModule } from './modules/ozone.js';
import { initializeRiskModule } from './modules/risk.js';
import { initializeExport } from './modules/export.js';
// ... import other module initializers as you create them

/**
 * Main application initializer.
 * This function is called when the DOM is fully loaded.
 */
function main() {
    // --- Initialize All Modules ---
    initializeComplexityModule();
    initializeDeliverablesModule();
    initializeCompetencyModule();
    initializeOzoneModule();
    initializeRiskModule();
    initializeExport();
    // ... call other initializers

    // --- Setup Global Event Listeners ---
    setupNavigation();
    setupTabControls();
}

/**
 * Sets up all navigation-related event listeners.
 */
function setupNavigation() {
    // Desktop and Mobile Navigation
    document.querySelectorAll('.nav-link, #mobile-menu a').forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const sectionId = link.dataset.section;
            if (sectionId) {
                showSection(sectionId);
                if (link.closest('#mobile-menu')) {
                    closeMenu();
                }
            }
        });
    });

    // Mobile menu toggle button
    document.getElementById('mobile-menu-button').addEventListener('click', () => {
        document.getElementById('mobile-menu').classList.toggle('hidden');
    });

    // Home page card links
    document.querySelectorAll('.card[data-section-link]').forEach(card => {
        card.addEventListener('click', () => {
            const sectionId = card.dataset.sectionLink;
            if (sectionId) {
                showSection(sectionId);
            }
        });
    });
}

/**
 * Sets up event listeners for all tab controls.
 */
function setupTabControls() {
    document.querySelectorAll('.tab[data-tab-group]').forEach(tabButton => {
        tabButton.addEventListener('click', () => {
            showTab(tabButton);
        });
    });
}


// --- Wait for the DOM to be ready before running the main script ---
document.addEventListener('DOMContentLoaded', main);
