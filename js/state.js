// ==========================================
// MÓDULO DE ESTADO Y BASE DE DATOS
// ==========================================

// Lista de verificadores (Empleados autorizados)
export const verifiers = {
    '41290': 'BENÍTEZ HERNÁNDEZ MARIO',
    '41292': 'ESCAMILLA VILLEGAS BRYAN ANTONY',
    '41282': 'LÓPEZ QUINTANA ALDO',
    '41287': 'MARIN ESPINOSA MIGUEL',
    '41289': 'SANCHEZ ARELLANES RICARDO',
    '41293': 'EDSON OSNAR TORRES JIMENEZ',
    '15990': 'CHÁVEZ SÁNCHEZ ALFONSO',
    '17326': 'DOMÍNGUEZ VAZQUEZ FRANCISCO JAVIER',
    '11885': 'ESTRADA HERNÁNDEZ ROBERTO',
    '19328': 'LÓPEZ ESTRADA LEOPOLDO',
    '44925': 'MENDOZA SOLARES JOSE JUAN',
    '16990': 'PÉREZ RODRÍGUEZ DANIEL',
    '16000': 'PÉREZ YAÑEZ JUAN JOSE',
    '17812': 'RODRÍGUEZ RAMÍREZ RENE',
    '44095': 'LOPEZ JIMENEZ ALAN GABRIEL',
    '2875': 'VIZCAINO ROJAS ALVARO'
};

// Estado Global de la Aplicación
// Exportamos una constante que contiene el objeto.
// Las propiedades internas se pueden modificar desde otros módulos.
export const state = {
    inventoryEditMode: false,
    loggedIn: false, 
    currentUser: null, 
    inventory: [], 
    additionalItems: [],
    resguardantes: [], 
    activeResguardante: null, 
    locations: {}, 
    areas: [], 
    areaNames: {},
    lastAutosave: null, 
    sessionStartTime: null, 
    additionalPhotos: {}, 
    locationPhotos: {},
    notes: {}, 
    photos: {}, 
    theme: 'light',
    inventoryFinished: false,
    areaDirectory: {},
    closedAreas: {},
    completedAreas: {}, 
    persistentAreas: [],
    serialNumberCache: new Set(),
    cameraStream: null,
    readOnlyMode: false,
    activityLog: [],
    institutionalReportCheckboxes: {},
    actionCheckboxes: {
        labels: {},
        notes: {},
        additional: {},
        mismatched: {},
        personal: {}
    },
    reportCheckboxes: {
        notes: {},
        mismatched: {}
    },
    mapLayout: { 'page1': {} }, 
    currentLayoutPage: 'page1',
    layoutPageNames: { 'page1': 'Página 1' },
    layoutImages: {},
    layoutPageColors: { 'page1': '#ffffff' }, 
    layoutItemColors: {} 
};

// Wrapper para IndexedDB (Manejo de Fotos y Blobs grandes)
export const photoDB = {
    db: null,
    init: function() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open('InventarioProPhotosDB', 2); 
            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains('photos')) db.createObjectStore('photos');
                if (!db.objectStoreNames.contains('layoutImages')) db.createObjectStore('layoutImages');
            };
            request.onsuccess = (event) => { this.db = event.target.result; resolve(); };
            request.onerror = (event) => { console.error('Error con IndexedDB:', event.target.errorCode); reject(event.target.errorCode); };
        });
    },
    setItem: function(storeName, key, value) {
        return new Promise((resolve, reject) => {
            if (!this.db) return reject('DB not initialized');
            const transaction = this.db.transaction([storeName], 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.put(value, key);
            request.onsuccess = () => resolve();
            request.onerror = (event) => reject(event.target.error);
        });
    },
    getItem: function(storeName, key) {
        return new Promise((resolve, reject) => {
            if (!this.db) return reject('DB not initialized');
            const transaction = this.db.transaction([storeName], 'readonly');
            const store = transaction.objectStore(storeName);
            const request = store.get(key);
            request.onsuccess = () => resolve(request.result);
            request.onerror = (event) => reject(event.target.error);
        });
    },
    deleteItem: function(storeName, key) {
        return new Promise((resolve, reject) => {
            if (!this.db) return reject('DB not initialized');
            const transaction = this.db.transaction([storeName], 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.delete(key);
            request.onsuccess = () => resolve();
            request.onerror = (event) => reject(event.target.error);
        });
    },
    getAllItems: function(storeName) {
        return new Promise((resolve, reject) => {
            if (!this.db) return reject('DB not initialized');
            const transaction = this.db.transaction([storeName], 'readonly');
            const store = transaction.objectStore(storeName);
            const keysRequest = store.getAllKeys();
            const valuesRequest = store.getAll();

            Promise.all([
                new Promise((res, rej) => { keysRequest.onsuccess = () => res(keysRequest.result); keysRequest.onerror = (e) => rej(e.target.error); }),
                new Promise((res, rej) => { valuesRequest.onsuccess = () => res(valuesRequest.result); valuesRequest.onerror = (e) => rej(e.target.error); })
            ]).then(([keys, values]) => {
                const result = keys.map((key, index) => ({ key, value: values[index] }));
                resolve(result);
            }).catch(reject);
        });
    }
};

// Utilidad para borrar la base de datos (Usada al limpiar sesión)
export function deleteDB(dbName) {
    return new Promise((resolve, reject) => {
        const request = indexedDB.deleteDatabase(dbName);
        request.onsuccess = () => resolve();
        request.onerror = (event) => reject(event.target.error);
        request.onblocked = () => {
            console.warn('La eliminación de IndexedDB fue bloqueada.');
            resolve(); 
        };
    });
}