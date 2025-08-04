// /js/modules/deliverables.js

import { deliverablesData, methodsData, templates } from '../data.js';

// --- State ---
// A copy of the data to allow for in-memory changes without affecting the original import.
let localDeliverablesData = JSON.parse(JSON.stringify(deliverablesData));
const deliverableLevels = [0, 1, 2]; // The possible values for a cell: 0=No, 1=Recommended, 2=Mandatory

/**
 * Initializes the deliverables and templates module.
 */
export function initializeDeliverablesModule() {
    const deliverablesSection = document.getElementById('deliverables');
    if (!deliverablesSection) return;

    // Setup event listeners for this section
    const filter = document.getElementById('deliverableFilter');
    if (filter) {
        filter.addEventListener('change', populateDeliverablesTable);
    }

    document.querySelectorAll('[data-tab-group="deliverables-sub"]').forEach(tab => {
        tab.addEventListener('click', () => showDeliverableSubTab(tab));
    });

    // Initial population of tables and lists
    populateDeliverablesTable();
    populateMethodsTable();
    populateTemplatesList();
}

/**
 * Populates the main deliverables matrix table based on current data and filters.
 */
function populateDeliverablesTable() {
    const tbody = document.getElementById('deliverablesTableBody');
    if (!tbody) return;

    const filterValue = document.getElementById('deliverableFilter').value;
    tbody.innerHTML = ''; // Clear existing rows

    localDeliverablesData.forEach((item, index) => {
        // Apply filter logic
        const showAll = filterValue === 'all';
        const showN1 = filterValue === '1' && item.n1 > 0;
        const showN2 = filterValue === '2' && item.n2 > 0;
        const showN3 = filterValue === '3' && item.n3 > 0;

        if (showAll || showN1 || showN2 || showN3) {
            const row = tbody.insertRow();
            row.innerHTML = `
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">${item.phase}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-600">${item.deliverable}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-center editable-cell" data-row-index="${index}" data-col-key="n1">${getRequirementSymbol(item.n1)}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-center editable-cell" data-row-index="${index}" data-col-key="n2">${getRequirementSymbol(item.n2)}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-center editable-cell" data-row-index="${index}" data-col-key="n3">${getRequirementSymbol(item.n3)}</td>
            `;
        }
    });

    // Re-attach event listeners to the new cells
    tbody.querySelectorAll('.editable-cell').forEach(cell => {
        cell.addEventListener('click', () => cycleDeliverable(cell));
    });
}

/**
 * Populates the "Per Methode" table.
 */
function populateMethodsTable() {
    const tbody = document.getElementById('methodsTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    methodsData.forEach(item => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">${item.method}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-600">${item.deliverable}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-500">${item.phase}</td>
            <td class="px-6 py-4 text-sm text-slate-600">${item.goal}</td>
        `;
    });
}

/**
 * Populates the list of downloadable templates.
 */
function populateTemplatesList() {
    const list = document.getElementById('templateList');
    if (!list) return;
    list.innerHTML = '';
    templates.forEach(template => {
        const li = document.createElement('li');
        li.innerHTML = `
            <a href="#" class="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-lg transition">
                <span class="text-slate-700">${template}</span>
                <svg class="h-5 w-5 text-tri-staal" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
            </a>`;
        list.appendChild(li);
    });
}

/**
 * Handles the logic for sub-tabs within the Deliverables section.
 * @param {HTMLElement} clickedTab - The sub-tab that was clicked.
 */
function showDeliverableSubTab(clickedTab) {
    const tabId = clickedTab.dataset.tabTarget;
    document.getElementById('general-deliverables-tab').classList.toggle('hidden', tabId !== 'general');
    document.getElementById('methods-deliverables-tab').classList.toggle('hidden', tabId !== 'methods');

    clickedTab.parentElement.querySelectorAll('.tab').forEach(button => button.classList.remove('active'));
    clickedTab.classList.add('active');
}

/**
 * Cycles through the requirement levels (0, 1, 2) when a cell is clicked.
 * @param {HTMLElement} cell - The table cell that was clicked.
 */
function cycleDeliverable(cell) {
    const rowIndex = parseInt(cell.dataset.rowIndex);
    const colKey = cell.dataset.colKey;
    let currentValue = localDeliverablesData[rowIndex][colKey];
    let currentIndex = deliverableLevels.indexOf(currentValue);
    let nextIndex = (currentIndex + 1) % deliverableLevels.length;
    let newValue = deliverableLevels[nextIndex];

    localDeliverablesData[rowIndex][colKey] = newValue;
    cell.innerHTML = getRequirementSymbol(newValue);
}

/**
 * Returns the HTML symbol for a given requirement level.
 * @param {number} level - The requirement level (0, 1, or 2).
 * @returns {string} HTML string for the symbol.
 */
function getRequirementSymbol(level) {
    if (level === 2) return `<span class="inline-flex items-center justify-center h-6 w-6 rounded-full bg-tri-staal text-white font-bold text-xs">2</span>`;
    if (level === 1) return `<span class="inline-flex items-center justify-center h-6 w-6 rounded-full bg-blue-100 text-tri-staal font-bold text-xs">1</span>`;
    return `<span class="text-slate-400">-</span>`;
}
