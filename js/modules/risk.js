// /js/modules/risk.js

import { riskLikelihoods, riskImpacts, riskMatrix, riskLevels } from '../data.js';

/**
 * Initializes the entire risk tool module.
 * It builds the interactive tool and the static reference matrix.
 */
export function initializeRiskModule() {
    const riskToolContainer = document.getElementById('risk-tool-container');
    if (!riskToolContainer) {
        // If the container isn't on the page, don't initialize.
        return;
    }

    createRiskToolUI();
    createRiskReferenceMatrix();
    addEventListeners();
    updateRiskResult(); // Perform initial calculation
}

/**
 * Creates the HTML structure for the interactive risk calculator.
 */
function createRiskToolUI() {
    const container = document.getElementById('risk-tool-container');
    container.innerHTML = `
        <div class="grid lg:grid-cols-2 gap-8">
            <div>
                <div class="space-y-4">
                    <div>
                        <label for="risk-likelihood" class="block text-sm font-medium text-slate-700">Waarschijnlijkheid</label>
                        <select id="risk-likelihood" class="mt-1 block w-full border-slate-300 rounded-md shadow-sm focus:ring-tri-staal focus:border-tri-staal"></select>
                    </div>
                    <div>
                        <label for="risk-impact" class="block text-sm font-medium text-slate-700">Impact</label>
                        <select id="risk-impact" class="mt-1 block w-full border-slate-300 rounded-md shadow-sm focus:ring-tri-staal focus:border-tri-staal"></select>
                    </div>
                </div>
            </div>
            <div>
                 <h3 class="text-lg font-semibold mb-2">Resultaat</h3>
                 <div id="risk-result-display" class="text-center p-4 rounded-lg transition-colors duration-300">
                     <p class="text-lg font-bold">Risiconiveau:</p>
                     <p id="risk-level" class="text-4xl font-extrabold"></p>
                 </div>
                 <div class="mt-4">
                     <h4 class="font-semibold mb-2">Vereiste Acties:</h4>
                     <p id="risk-actions" class="text-sm text-slate-600"></p>
                 </div>
            </div>
        </div>
    `;

    // Populate the select dropdowns
    const likelihoodSelect = document.getElementById('risk-likelihood');
    const impactSelect = document.getElementById('risk-impact');

    riskLikelihoods.forEach(l => {
        const option = new Option(`${l.level} - ${l.name}`, l.level);
        likelihoodSelect.add(option);
    });

    riskImpacts.forEach(i => {
        const option = new Option(`${i.level} - ${i.name}`, i.level);
        impactSelect.add(option);
    });
}

/**
 * Creates the static reference risk matrix table.
 */
function createRiskReferenceMatrix() {
    const table = document.getElementById('matrix-reference');
    if (!table) return;

    // Create table header
    let thead = '<thead><tr><th class="header-likelihood">Waarschijnlijkheid ↓</th>';
    riskImpacts.forEach(impact => {
        thead += `<th class="header-impact">${impact.name} (${impact.level})</th>`;
    });
    thead += '</tr></thead>';
    table.innerHTML = thead;

    // Create table body
    let tbody = '<tbody>';
    riskLikelihoods.slice().reverse().forEach(likelihood => {
        tbody += `<tr><td class="font-semibold">${likelihood.name} (${likelihood.level})</td>`;
        riskImpacts.forEach(impact => {
            const risk = getRisk(likelihood.level, impact.level);
            tbody += `<td class="${risk.details.color} ${risk.details.textColor} font-bold">${risk.name}</td>`;
        });
        tbody += '</tr>';
    });
    tbody += '</tbody>';
    table.innerHTML += tbody;
}


/**
 * Adds event listeners to the select dropdowns.
 */
function addEventListeners() {
    const likelihoodSelect = document.getElementById('risk-likelihood');
    const impactSelect = document.getElementById('risk-impact');

    if (likelihoodSelect && impactSelect) {
        likelihoodSelect.addEventListener('change', updateRiskResult);
        impactSelect.addEventListener('change', updateRiskResult);
    }
}

/**
 * Calculates the risk based on selected dropdown values and updates the UI.
 */
function updateRiskResult() {
    const likelihoodEl = document.getElementById('risk-likelihood');
    const impactEl = document.getElementById('risk-impact');
    if (!likelihoodEl || !impactEl) return;

    const likelihood = likelihoodEl.value;
    const impact = impactEl.value;
    const risk = getRisk(likelihood, impact);

    const resultDisplay = document.getElementById('risk-result-display');
    const riskLevelEl = document.getElementById('risk-level');
    const riskActionsEl = document.getElementById('risk-actions');

    // Clear previous color classes
    Object.values(riskLevels).forEach(level => {
        resultDisplay.classList.remove(level.color, level.textColor);
    });

    // Update UI with new risk data
    riskLevelEl.textContent = risk.name;
    riskActionsEl.textContent = risk.details.actions;
    resultDisplay.classList.add(risk.details.color, risk.details.textColor);
}

/**
 * Helper function to get risk information from the matrix.
 * @param {number} likelihoodLevel - The level of likelihood (1-5).
 * @param {number} impactLevel - The level of impact (1-5).
 * @returns {{name: string, details: object}} - The risk name and its details.
 */
function getRisk(likelihoodLevel, impactLevel) {
    // The matrix is 0-indexed, so subtract 1 from the levels
    const riskName = riskMatrix[likelihoodLevel - 1][impactLevel - 1];
    return { name: riskName, details: riskLevels[riskName] };
}
