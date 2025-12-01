// ==========================================
// MÓDULO DE INTERFAZ DE USUARIO (DOM & UTILS)
// ==========================================

import { state } from './state.js';

// 1. MAPEO DE ELEMENTOS DOM (Cache)
export const elements = {
    loginPage: document.getElementById('login-page'), 
    mainApp: document.getElementById('main-app'),
    employeeNumberInput: document.getElementById('employee-number-input'),
    employeeLoginBtn: document.getElementById('employee-login-btn'),
    clearSessionLink: document.getElementById('clear-session-link'),
    currentUserDisplay: document.getElementById('current-user-name'),
    fileInput: document.getElementById('file-input'),
    uploadBtn: document.getElementById('upload-btn'), 
    logoutBtn: document.getElementById('logout-btn'),
    dashboard: {
        headerAndDashboard: document.getElementById('header-and-dashboard'),
        toggleBtn: document.getElementById('dashboard-toggle-btn'),
        dailyProgressCard: document.getElementById('daily-progress-card'),
        progressTooltip: document.getElementById('progress-tooltip'),
    },
    totalItemsEl: document.getElementById('total-items'), 
    locatedItemsEl: document.getElementById('located-items'),
    pendingItemsEl: document.getElementById('pending-items'), 
    dailyProgressEl: document.getElementById('daily-progress'),
    workingAreasCountEl: document.getElementById('working-areas-count'),
    additionalItemsCountEl: document.getElementById('additional-items-count'),
    tabsContainer: document.getElementById('tabs-container'), 
    tabContents: document.querySelectorAll('.tab-content'),
    mainContentArea: document.getElementById('main-content-area'),
    logo: {
        container: document.getElementById('logo-container'),
        img: document.getElementById('logo-img'),
        title: document.querySelector('#main-app header div:nth-child(1) > div:nth-child(2) > h2')
    },
    activeUserBanner: {
        banner: document.getElementById('active-user-banner'),
        name: document.getElementById('active-user-banner-name'),
        area: document.getElementById('active-user-banner-area'), 
        deactivateBtn: document.getElementById('deactivate-user-btn')
    },
    userForm: {
        name: document.getElementById('user-name'), 
        locationSelect: document.getElementById('user-location-select'),
        locationManual: document.getElementById('user-location-manual'), 
        areaSelect: document.getElementById('user-area-select'),
        createBtn: document.getElementById('create-user-btn'), 
        list: document.getElementById('registered-users-list'),
        addLocationBtn: document.getElementById('add-location-btn'),
        locationsList: document.getElementById('new-user-locations-list')
    },
    editUserModal: {
        modal: document.getElementById('edit-user-modal'),
        name: document.getElementById('edit-user-name'),
        locationType: document.getElementById('edit-user-location-type'),
        locationManual: document.getElementById('edit-user-location-manual'),
        addLocationBtn: document.getElementById('edit-add-location-btn'),
        locationsList: document.getElementById('edit-user-locations-list'),
        areaSelect: document.getElementById('edit-user-area'),
        saveBtn: document.getElementById('edit-user-save-btn'),
        cancelBtn: document.getElementById('edit-user-cancel-btn')
    },
    inventory: {
        tableBody: document.getElementById('inventory-table-body'),
        searchInput: document.getElementById('search-input'), 
        qrScanBtn: document.getElementById('qr-scan-btn'),
        clearSearchBtn: document.getElementById('clear-search-btn'), 
        ubicadoBtn: document.getElementById('ubicado-btn'),
        reEtiquetarBtn: document.getElementById('re-etiquetar-btn'),
        desubicarBtn: document.getElementById('desubicar-btn'),
        addNoteBtn: document.getElementById('add-note-btn'),
        prevPageBtn: document.getElementById('prev-page-btn'),
        nextPageBtn: document.getElementById('next-page-btn'), 
        pageInfo: document.getElementById('page-info'),
        statusFilter: document.getElementById('status-filter'), 
        areaFilter: document.getElementById('area-filter-inventory'),
        bookTypeFilter: document.getElementById('book-type-filter'),
        selectAllCheckbox: document.getElementById('select-all-checkbox')
    },
    adicionales: {
        form: document.getElementById('adicional-form'),
        addBtn: document.getElementById('add-adicional-btn'), 
        list: document.getElementById('adicionales-list'),
        areaFilter: document.getElementById('ad-area-filter'),
        userFilter: document.getElementById('ad-user-filter'),
        printResguardoBtn: document.getElementById('print-adicionales-resguardo-btn'),
        total: document.getElementById('additional-items-total')
    },
    reports: {
        areaProgressContainer: document.getElementById('area-progress-container'),
        stats: document.getElementById('general-stats'), 
        areaFilter: document.getElementById('report-area-filter'),
        userFilter: document.getElementById('report-user-filter'),
        reportButtons: document.querySelectorAll('.report-btn'),
        exportLabelsXlsxBtn: document.getElementById('export-labels-xlsx-btn'),
        exportXlsxBtn: document.getElementById('export-xlsx-btn'),
        reportViewModal: {
            modal: document.getElementById('report-view-modal'),
            title: document.getElementById('report-view-title'),
            closeBtn: document.getElementById('report-view-close-btn'),
            closeFooterBtn: document.getElementById('report-view-close-footer-btn'),
            content: document.getElementById('report-view-content'),
            tableHead: document.getElementById('report-view-table-head'),
            tableBody: document.getElementById('report-view-table-body')
        }
    },
    settings: {
        themes: document.querySelectorAll('[data-theme]'), 
        autosaveInterval: document.getElementById('autosave-interval'),
        loadedListsContainer: document.getElementById('loaded-lists-container'),
        exportSessionBtn: document.getElementById('export-session-btn'),
        importSessionBtn: document.getElementById('import-session-btn'),
        importFileInput: document.getElementById('import-file-input'),
        finalizeInventoryBtn: document.getElementById('finalize-inventory-btn'),
        summaryAuthor: document.getElementById('summary-author'),
        summaryAreaResponsible: document.getElementById('summary-area-responsible'),
        summaryLocation: document.getElementById('summary-location'),
        directoryContainer: document.getElementById('directory-container'),
        directoryCount: document.getElementById('directory-count'),
        aboutHeader: document.getElementById('about-header'),
        aboutContent: document.getElementById('about-content'),
        importPhotosBtn: document.getElementById('import-photos-btn'),
        importPhotosInput: document.getElementById('import-photos-input'),
        restorePhotosBtn: document.getElementById('restore-photos-from-backup-btn'),
        restorePhotosInput: document.getElementById('restore-photos-input')
    },
    loadingOverlay: {
        overlay: document.getElementById('loading-overlay'),
        spinner: document.getElementById('loading-spinner'),
        text: document.getElementById('loading-text')
    },
    importProgress: {
        modal: document.getElementById('import-progress-modal'),
        text: document.getElementById('import-progress-text'),
        bar: document.getElementById('import-progress-bar')
    },
    confirmationModal: document.getElementById('confirmation-modal'), 
    modalTitle: document.getElementById('modal-title'),
    modalText: document.getElementById('modal-text'), 
    modalConfirmBtn: document.getElementById('modal-confirm'),
    modalCancelBtn: document.getElementById('modal-cancel'), 
    toastContainer: document.getElementById('toast-container'),
    
    addAdicionalesConfirm: {
        modal: document.getElementById('add-adicionales-confirm-modal'),
        yesBtn: document.getElementById('add-adicionales-yes'),
        noBtn: document.getElementById('add-adicionales-no')
    },

    notesModal: document.getElementById('notes-modal'), 
    noteTextarea: document.getElementById('note-textarea'),
    noteSaveBtn: document.getElementById('note-save-btn'), 
    noteCancelBtn: document.getElementById('note-cancel-btn'),
    itemDetailsModal: {
        modal: document.getElementById('item-details-modal'),
        title: document.getElementById('item-details-title'),
        content: document.getElementById('item-details-content'),
        closeBtn: document.getElementById('item-details-close-btn')
    },
    qrDisplayModal: {
        modal: document.getElementById('qr-display-modal'),
        title: document.getElementById('qr-display-title'),
        container: document.getElementById('qr-code-display'),
        closeBtn: document.getElementById('qr-display-close-btn')
    },
    transferPhotoModal: {
        modal: document.getElementById('transfer-photo-modal'),
        title: document.getElementById('transfer-photo-title'),
        text: document.getElementById('transfer-photo-text'),
        preview: document.getElementById('transfer-photo-preview'),
        search: document.getElementById('transfer-photo-search'),
        select: document.getElementById('transfer-photo-select'),
        skipBtn: document.getElementById('transfer-photo-skip-btn'),
        cancelBtn: document.getElementById('transfer-photo-cancel-btn'),
        confirmBtn: document.getElementById('transfer-photo-confirm-btn')
    },
    formatoEntradaModal: {
        modal: document.getElementById('formato-entrada-modal'),
        siBtn: document.getElementById('formato-entrada-si'),
        noBtn: document.getElementById('formato-entrada-no')
    },
    editAdicionalModal: {
        modal: document.getElementById('edit-adicional-modal'),
        form: document.getElementById('edit-adicional-form'),
        saveBtn: document.getElementById('edit-adicional-save-btn'),
        cancelBtn: document.getElementById('edit-adicional-cancel-btn')
    },
    photo: {
        modal: document.getElementById('photo-modal'),
        title: document.getElementById('photo-modal-title'),
        input: document.getElementById('photo-input'),
        message: document.getElementById('photo-message'),
        closeBtn: document.getElementById('photo-close-btn'),
        viewContainer: document.getElementById('photo-view-container'),
        uploadContainer: document.getElementById('photo-upload-container'),
        img: document.getElementById('item-photo-img'),
        deleteBtn: document.getElementById('delete-photo-btn'),
        useCameraBtn: document.getElementById('use-camera-btn'),
        cameraViewContainer: document.getElementById('camera-view-container'),
        cameraStream: document.getElementById('camera-stream'),
        photoCanvas: document.getElementById('photo-canvas'),
        captureBtn: document.getElementById('capture-photo-btn'),
        switchToUploadBtn: document.getElementById('switch-to-upload-btn'),
        cameraSelect: document.getElementById('photo-camera-select')
    },
    qrScannerModal: document.getElementById('qr-scanner-modal'),
    qrReader: document.getElementById('qr-reader'), 
    qrScannerCloseBtn: document.getElementById('qr-scanner-close-btn'),
    qrCameraSelect: document.getElementById('qr-camera-select'),
    areaClosure: {
        modal: document.getElementById('area-closure-modal'),
        title: document.getElementById('area-closure-title'),
        responsibleInput: document.getElementById('area-closure-responsible'),
        locationInput: document.getElementById('area-closure-location'),
        confirmBtn: document.getElementById('area-closure-confirm-btn'),
        cancelBtn: document.getElementById('area-closure-cancel-btn')
    },
    reassignModal: {
        modal: document.getElementById('reassign-modal'),
        title: document.getElementById('reassign-title'),
        text: document.getElementById('reassign-text'),
        areaSelect: document.getElementById('reassign-area-select'),
        confirmBtn: document.getElementById('reassign-confirm-btn'),
        keepBtn: document.getElementById('reassign-keep-btn'),
        deleteAllBtn: document.getElementById('reassign-delete-all-btn'),
        cancelBtn: document.getElementById('reassign-cancel-btn'),
    },
    readOnlyOverlay: document.getElementById('read-only-mode-overlay'),
    log: {
        modal: document.getElementById('log-modal'),
        content: document.getElementById('log-content'),
        showBtn: document.getElementById('show-log-btn'),
        closeBtn: document.getElementById('log-close-btn')
    },
    detailView: {
        modal: document.getElementById('item-detail-view-modal'),
        title: document.getElementById('detail-view-title'),
        closeBtn: document.getElementById('detail-view-close-btn'),
        photoContainer: document.getElementById('detail-view-photo-container'),
        photo: document.getElementById('detail-view-photo'),
        noPhoto: document.getElementById('detail-view-no-photo'),
        clave: document.getElementById('detail-view-clave'),
        descripcion: document.getElementById('detail-view-descripcion'),
        marca: document.getElementById('detail-view-marca'),
        modelo: document.getElementById('detail-view-modelo'),
        serie: document.getElementById('detail-view-serie'),
        usuario: document.getElementById('detail-view-usuario'),
        ubicacionEspecifica: document.getElementById('detail-view-ubicacion-especifica'),
        area: document.getElementById('detail-view-area'),
        areaWarning: document.getElementById('detail-view-area-warning'),
        ubicarBtn: document.getElementById('detail-view-ubicar-btn'),
        reetiquetarBtn: document.getElementById('detail-view-reetiquetar-btn'),
        notaBtn: document.getElementById('detail-view-nota-btn'),
        fotoBtn: document.getElementById('detail-view-foto-btn')
    },
    userDetailView: {
        modal: document.getElementById('user-detail-view-modal'),
        title: document.getElementById('user-detail-view-title'),
        closeBtn: document.getElementById('user-detail-view-close-btn'),
        closeFooterBtn: document.getElementById('user-detail-view-close-footer-btn'),
        photoContainer: document.getElementById('user-detail-view-photo-container'),
        photo: document.getElementById('user-detail-view-photo'),
        noPhoto: document.getElementById('user-detail-view-no-photo'),
        name: document.getElementById('user-detail-view-name'),
        area: document.getElementById('user-detail-view-area'),
        location: document.getElementById('user-detail-view-location')
    },
    adicionalDetailView: {
        modal: document.getElementById('adicional-detail-view-modal'),
        title: document.getElementById('adicional-detail-view-title'),
        closeBtn: document.getElementById('adicional-detail-view-close-btn'),
        closeFooterBtn: document.getElementById('adicional-detail-view-close-footer-btn'),
        photoContainer: document.getElementById('adicional-detail-view-photo-container'),
        photo: document.getElementById('adicional-detail-view-photo'),
        noPhoto: document.getElementById('adicional-detail-view-no-photo'),
        descripcion: document.getElementById('adicional-detail-view-descripcion'),
        clave: document.getElementById('adicional-detail-view-clave'),
        claveAsignada: document.getElementById('adicional-detail-view-claveAsignada'),
        marca: document.getElementById('adicional-detail-view-marca'),
        modelo: document.getElementById('adicional-detail-view-modelo'),
        serie: document.getElementById('adicional-detail-view-serie'),
        area: document.getElementById('adicional-detail-view-area'),
        usuario: document.getElementById('adicional-detail-view-usuario'),
        ubicacionEspecifica: document.getElementById('adicional-detail-view-ubicacion-especifica'),
        tipo: document.getElementById('adicional-detail-view-tipo')
    },
    preprintModal: {
        modal: document.getElementById('preprint-edit-modal'),
        title: document.getElementById('preprint-title'),
        fieldsContainer: document.getElementById('preprint-fields'),
        dateInput: document.getElementById('preprint-date'),
        confirmBtn: document.getElementById('preprint-confirm-btn'),
        cancelBtn: document.getElementById('preprint-cancel-btn')
    },
    layoutEditor: { 
        modal: document.getElementById('layout-editor-modal'),
        openBtn: document.getElementById('open-layout-editor-btn'),
        closeBtn: document.getElementById('layout-close-btn'),
        saveBtn: document.getElementById('layout-save-btn'),
        printBtn: document.getElementById('layout-print-btn'),
        sidebar: document.getElementById('layout-sidebar-locations'),
        toolsSidebar: document.getElementById('layout-tools-sidebar'),
        canvas: document.getElementById('layout-canvas'),
        canvasWrapper: document.getElementById('layout-canvas-wrapper'),
        pagePrev: document.getElementById('layout-page-prev'),
        pageNext: document.getElementById('layout-page-next'),
        pageAdd: document.getElementById('layout-page-add'),
        pageReset: document.getElementById('layout-page-reset'),
        pageRemove: document.getElementById('layout-page-remove'),
        pageName: document.getElementById('layout-page-name'),
        addImageBtn: document.getElementById('layout-add-image-btn'),
        imageInput: document.getElementById('layout-image-input')
    }, 
    batchModal: {
        modal: document.getElementById('batch-print-modal'),
        closeBtn: document.getElementById('batch-close-btn'),
        cancelBtn: document.getElementById('batch-cancel-btn'),
        generateBtn: document.getElementById('batch-generate-btn'),
        dateInput: document.getElementById('batch-date'),
        entregaInput: document.getElementById('batch-entrega'),
        cargoInput: document.getElementById('batch-cargo-entrega'),
        includeAdditionals: document.getElementById('batch-include-additionals'),
        areaNameDisplay: document.getElementById('batch-area-name'),
        usersListContainer: document.getElementById('batch-users-list'),
        selectAllBtn: document.getElementById('batch-select-all'),
        deselectAllBtn: document.getElementById('batch-deselect-all'),
        countDisplay: document.getElementById('batch-selected-count')
    },
    printContainer: document.getElementById('print-view-container'),
    printTemplates: {
        sessionSummary: document.getElementById('print-session-summary'),
        areaClosure: document.getElementById('print-area-closure'),
        resguardo: document.getElementById('print-resguardo'),
        simplePending: document.getElementById('print-simple-pending'),
        tasksReport: document.getElementById('print-tasks-report'),
        layout: document.getElementById('print-layout-view')
    }
};

// 2. UTILIDADES DE UI (Helpers)

export function escapeHTML(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

export function highlightText(text, searchTerm) {
    if (!searchTerm.trim() || !text) {
        return text;
    }
    const escapedTerm = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escapedTerm})`, 'gi');
    return String(text).replace(regex, `<mark class="bg-yellow-300 rounded-sm px-1">$1</mark>`);
}

export function debounce(func, delay) {
    let timeout;
    return function(...args) {
        const context = this;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), delay);
    };
}

export function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    const bgColor = type === 'error' ? 'bg-red-500' : (type === 'warning' ? 'bg-yellow-500' : 'bg-green-500');
    toast.className = `toast-notification show rounded-lg p-4 text-white shadow-lg transition-all duration-300 transform translate-y-2 opacity-0 ${bgColor}`;
    toast.textContent = message;
    elements.toastContainer.appendChild(toast);
    setTimeout(() => { toast.classList.remove('translate-y-2', 'opacity-0'); }, 10);
    setTimeout(() => {
        toast.classList.add('translate-y-2', 'opacity-0');
        toast.addEventListener('transitionend', () => toast.remove());
    }, 3000);
}

export function showUndoToast(message, onUndo) {
    const toast = document.createElement('div');
    let timeoutId;

    const closeToast = () => {
        toast.classList.add('opacity-0');
        toast.addEventListener('transitionend', () => toast.remove());
        clearTimeout(timeoutId);
    };

    toast.className = 'toast-notification flex items-center justify-between show rounded-lg p-4 text-white shadow-lg transition-all duration-300 transform opacity-0 bg-slate-700';
    toast.innerHTML = `<span>${message}</span>`;

    const undoButton = document.createElement('button');
    undoButton.className = 'ml-4 font-bold underline';
    undoButton.textContent = 'Deshacer';
    undoButton.onclick = () => {
        onUndo();
        closeToast();
    };
    
    toast.appendChild(undoButton);
    elements.toastContainer.appendChild(toast);

    setTimeout(() => { toast.classList.remove('opacity-0'); }, 10);
    timeoutId = setTimeout(closeToast, 5000);
}

export function logActivity(action, details = '') {
    const timestamp = new Date().toLocaleString('es-MX');
    const logEntry = `[${timestamp}] ${action}: ${details}`;
    
    state.activityLog.push(logEntry);

    // OPTIMIZACIÓN: Prevenir que el log llene la memoria localStorage
    if (state.activityLog.length > 500) {
        state.activityLog = state.activityLog.slice(-500); 
    }
}

export function handleModalNavigation(modalElement) {
    const focusableElements = modalElement.querySelectorAll('button, [href], input, select, textarea');
    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    firstElement.focus();

    const keydownHandler = (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey && document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        } else if (e.key === 'Enter') {
            if (document.activeElement.tagName === 'TEXTAREA') return;

            const confirmBtn = modalElement.querySelector('#modal-confirm, #note-save-btn, #edit-adicional-save-btn, #edit-user-save-btn, #preprint-confirm-btn');
            // Evitar conflicto con botones de añadir ubicación
            if (confirmBtn && document.activeElement !== confirmBtn && document.activeElement.id !== 'add-location-btn' && document.activeElement.id !== 'edit-add-location-btn') {
                e.preventDefault();
                confirmBtn.click();;
            }
        } else if (e.key === 'Escape') {
            const cancelBtn = modalElement.querySelector('#modal-cancel, #note-cancel-btn, #photo-close-btn, #edit-adicional-cancel-btn, #edit-user-cancel-btn, #log-close-btn, #preprint-cancel-btn, #layout-close-btn');
            if (cancelBtn) cancelBtn.click();
        }
    };

    modalElement.addEventListener('keydown', keydownHandler);
    
    return () => modalElement.removeEventListener('keydown', keydownHandler);
}

export function showConfirmationModal(title, text, onConfirm, options = {}) {
    const { confirmText = 'Confirmar', cancelText = 'Cancelar', onCancel = () => {} } = options;
    elements.modalCancelBtn.style.display = '';
    elements.modalTitle.textContent = title;
    elements.modalText.textContent = text;
    elements.modalConfirmBtn.textContent = confirmText;
    elements.modalCancelBtn.textContent = cancelText;
    elements.confirmationModal.classList.add('show');
    
    const cleanup = handleModalNavigation(elements.confirmationModal);

    const confirmHandler = () => {
        onConfirm();
        closeModal();
    };

    const cancelHandler = () => {
        onCancel();
        closeModal();
    };
    
    const closeModal = () => {
        elements.confirmationModal.classList.remove('show');
        elements.modalConfirmBtn.removeEventListener('click', confirmHandler);
        elements.modalCancelBtn.removeEventListener('click', cancelHandler);
        cleanup();
    };

    elements.modalConfirmBtn.addEventListener('click', confirmHandler, { once: true });
    elements.modalCancelBtn.addEventListener('click', cancelHandler, { once: true });
}

export function updateTheme(theme) {
    document.body.classList.toggle('dark-mode', theme === 'dark');
    state.theme = theme;
    logActivity('Ajustes', `Tema cambiado a ${theme}.`);
}

export function checkReadOnlyMode() {
    if (state.readOnlyMode) {
        elements.readOnlyOverlay.classList.remove('hidden');
        document.querySelectorAll(`
            #upload-btn, #file-input, #create-user-btn, .edit-user-btn, 
            .delete-user-btn, .activate-user-btn, #ubicado-btn, #re-etiquetar-btn, 
            #add-note-btn, .inventory-item-checkbox, #select-all-checkbox, #add-adicional-btn, 
            .edit-adicional-btn, .delete-adicional-btn, #note-save-btn, #delete-photo-btn, 
            #photo-input, #use-camera-btn, #capture-photo-btn, .delete-list-btn, 
            #finalize-inventory-btn, #import-session-btn, #import-file-input, 
            #summary-area-responsible, #summary-location, #generate-summary-btn,
            #user-name, #user-location-select, #user-location-manual, #user-area-select,
            #adicional-form input, #adicional-form button, #edit-adicional-form input,
            .save-new-clave-btn, .new-clave-input, .report-btn,
            #open-layout-editor-btn, #layout-save-btn, #layout-page-add, #layout-page-remove, #layout-page-name,
            #layout-add-image-btn, #layout-image-input, #layout-page-reset,
            #add-location-btn, #edit-add-location-btn
        `).forEach(el => {
            el.disabled = true;
            el.style.cursor = 'not-allowed';
            if (el.tagName === 'BUTTON' || el.tagName === 'LABEL') {
                el.style.opacity = '0.6';
            }
        });
        elements.noteTextarea.readOnly = true;
    } else {
        elements.readOnlyOverlay.classList.add('hidden');
    }
}