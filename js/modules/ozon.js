// /js/modules/ozone.js

import { learningPathData } from '../data.js';

// --- State Management ---
let ozoneProgressState = {};

/**
 * Initializes the OZone training module.
 */
export function initializeOzoneModule() {
    const ozoneSection = document.getElementById('ozone-training');
    if (!ozoneSection) return;

    loadOzoneState();
    initializeOzoneUI();
}

/**
 * Loads progress from localStorage or initializes it if not present.
 */
function loadOzoneState() {
    const savedState = localStorage.getItem('triOzoneProgress');
    if (savedState) {
        ozoneProgressState = JSON.parse(savedState);
    } else {
        // Initialize state from scratch if nothing is saved
        learningPathData.modules.forEach((module, moduleIndex) => {
            ozoneProgressState[moduleIndex] = module.contentBlocks.map(() => false);
        });
        saveOzoneState();
    }
}

/**
 * Saves the current progress state to localStorage.
 */
function saveOzoneState() {
    localStorage.setItem('triOzoneProgress', JSON.stringify(ozoneProgressState));
}

/**
 * Creates the initial HTML structure for the OZone section.
 */
function initializeOzoneUI() {
    const container = document.getElementById('niveau1-tab');
    if (!container) return;

    container.innerHTML = `
        <div id="ozone-overview-page">
            <header class="mb-8 text-center">
                <h1 class="text-4xl font-bold text-tri-staal">Leerpad: ${learningPathData.title}</h1>
                <p class="text-lg text-slate-600 mt-2">De basis voor elke projectleider binnen TRI (Niveau 1)</p>
            </header>
            <div class="bg-white p-6 rounded-xl shadow-md mb-8">
                <div class="flex justify-between items-center mb-2">
                    <h2 class="text-xl font-semibold">Totale Voortgang</h2>
                    <span id="ozone-total-progress-text" class="font-bold text-tri-staal">0%</span>
                </div>
                <div class="progress-bar-bg w-full h-4 rounded-full overflow-hidden">
                    <div id="ozone-total-progress-bar" class="progress-bar-fill h-full rounded-full" style="width: 0%;"></div>
                </div>
            </div>
            <div id="ozone-certificate-container" class="hidden bg-green-100 border-l-4 border-green-500 text-green-700 p-6 rounded-xl shadow-md mb-8">
               <h2 class="text-2xl font-bold">Gefeliciteerd!</h2>
               <p class="mt-2">U heeft het leerpad "Projectmanagement Foundation" succesvol afgerond.</p>
            </div>
            <div id="ozone-module-grid" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6"></div>
        </div>
        <div id="ozone-detail-page" class="hidden"></div>
    `;
    renderOzoneOverview();
}

/**
 * Renders the main overview page with all the training modules.
 */
function renderOzoneOverview() {
    const grid = document.getElementById('ozone-module-grid');
    if (!grid) return;
    grid.innerHTML = '';

    learningPathData.modules.forEach((module, index) => {
        const totalDuration = module.contentBlocks.reduce((sum, block) => sum + block.duration, 0);
        const { percentage } = calculateModuleProgress(index);

        const card = document.createElement('div');
        card.className = 'card cursor-pointer';
        card.onclick = () => showDetailPage(index);
        card.innerHTML = `
            <h3 class="text-xl font-bold text-tri-staal">${module.id}: ${module.title}</h3>
            <p class="text-slate-600 mt-2 text-sm h-12">${module.description}</p>
            <div class="text-sm text-slate-500 mt-4 flex justify-between">
                <span>${module.contentBlocks.length} onderdelen</span>
                <span>Ca. ${totalDuration} min</span>
            </div>
            <div class="mt-4">
                <div class="flex justify-between items-center mb-1 text-sm">
                    <span class="font-semibold">Voortgang</span>
                    <span class="font-bold text-tri-staal">${percentage}%</span>
                </div>
                <div class="progress-bar-bg w-full h-2.5 rounded-full overflow-hidden">
                    <div class="progress-bar-fill h-full rounded-full" style="width: ${percentage}%;"></div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
    updateTotalProgress();
}

/**
 * Renders the detail page for a single module.
 * @param {number} moduleIndex - The index of the module to display.
 */
function renderDetailPage(moduleIndex) {
    const module = learningPathData.modules[moduleIndex];
    const detailPage = document.getElementById('ozone-detail-page');
    detailPage.innerHTML = `
        <header class="mb-8">
            <button id="back-to-overview-btn" class="flex items-center text-sm font-semibold text-slate-600 hover:text-tri-staal mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>
                Terug naar overzicht
            </button>
            <h1 class="text-4xl font-bold text-tri-staal">${module.id}: ${module.title}</h1>
            <p class="text-lg text-slate-600 mt-2">${module.description}</p>
        </header>
        <div class="bg-white p-6 rounded-xl shadow-md">
            <div id="ozone-content-blocks-container" class="space-y-2"></div>
        </div>
    `;

    const container = document.getElementById('ozone-content-blocks-container');
    module.contentBlocks.forEach((block, blockIndex) => {
        const isCompleted = ozoneProgressState[moduleIndex][blockIndex];
        const details = document.createElement('details');
        details.className = 'bg-slate-50 rounded-lg';
        details.innerHTML = `
            <summary class="flex items-center justify-between p-4 cursor-pointer">
                <div class="flex items-center">
                    <input type="checkbox" id="ozone-block-${moduleIndex}-${blockIndex}" class="h-5 w-5 rounded border-gray-300 text-tri-staal focus:ring-tri-staal mr-4" ${isCompleted ? 'checked' : ''}>
                    <span class="font-semibold">${block.title}</span>
                    <span class="ml-4 text-xs text-white ${block.type === 'Les' ? 'bg-blue-500' : 'bg-orange-500'} px-2 py-1 rounded-full">${block.type}</span>
                </div>
                <div class="flex items-center">
                    <span class="text-sm text-slate-500 mr-4">${block.duration} min</span>
                    <svg class="h-6 w-6 text-slate-500 arrow" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                </div>
            </summary>
            <div class="p-4 border-t border-slate-200 text-slate-700">${block.content}</div>
        `;
        container.appendChild(details);

        // Add event listener to the checkbox
        const checkbox = details.querySelector(`#ozone-block-${moduleIndex}-${blockIndex}`);
        checkbox.addEventListener('change', () => {
            toggleBlockCompletion(moduleIndex, blockIndex, checkbox.checked);
        });
    });
    
    document.getElementById('back-to-overview-btn').addEventListener('click', showOverviewPage);
}

// --- Navigation ---
function showDetailPage(moduleIndex) {
    document.getElementById('ozone-overview-page').classList.add('hidden');
    const detailPage = document.getElementById('ozone-detail-page');
    detailPage.classList.remove('hidden');
    renderDetailPage(moduleIndex);
}

function showOverviewPage() {
    document.getElementById('ozone-overview-page').classList.remove('hidden');
    document.getElementById('ozone-detail-page').classList.add('hidden');
    renderOzoneOverview();
}

// --- Progress Logic ---
function toggleBlockCompletion(moduleIndex, blockIndex, isChecked) {
    ozoneProgressState[moduleIndex][blockIndex] = isChecked;
    saveOzoneState();
    updateTotalProgress();
}

function calculateModuleProgress(moduleIndex) {
    const progress = ozoneProgressState[moduleIndex] || [];
    const completedCount = progress.filter(Boolean).length;
    const totalCount = progress.length;
    const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    return { completedCount, totalCount, percentage };
}

function updateTotalProgress() {
    let totalCompleted = 0;
    let totalBlocks = 0;
    learningPathData.modules.forEach((_, index) => {
        const { completedCount, totalCount } = calculateModuleProgress(index);
        totalCompleted += completedCount;
        totalBlocks += totalCount;
    });

    const totalPercentage = totalBlocks > 0 ? Math.round((totalCompleted / totalBlocks) * 100) : 0;
    
    const totalProgressBar = document.getElementById('ozone-total-progress-bar');
    const totalProgressText = document.getElementById('ozone-total-progress-text');
    const certificate = document.getElementById('ozone-certificate-container');

    if (totalProgressBar) totalProgressBar.style.width = `${totalPercentage}%`;
    if (totalProgressText) totalProgressText.textContent = `${totalPercentage}%`;
    if (certificate) certificate.classList.toggle('hidden', totalPercentage < 100);
}
