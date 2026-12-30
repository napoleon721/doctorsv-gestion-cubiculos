// Demo pública: no hay backend. Estas funciones reemplazan la sincronización en la nube
// (Firestore) del proyecto original; los cambios solo viven en el navegador (localStorage).
const noopUnsubscribe = () => {};

export function setCloudSpacesMergeListener() {}
export function setCloudAttendanceMergeListener() {}

export function subscribeToCloudSpaces() { return noopUnsubscribe; }
export function subscribeToCloudBodega() { return noopUnsubscribe; }
export function subscribeToCloudHistorial() { return noopUnsubscribe; }
export function subscribeToCloudRosters() { return noopUnsubscribe; }
export function subscribeToCloudHorarios() { return noopUnsubscribe; }
export function subscribeToCloudSupervisores() { return noopUnsubscribe; }
export function subscribeToCloudAttendance() { return noopUnsubscribe; }
export function subscribeToCloudQuincena() { return noopUnsubscribe; }
export function subscribeToCloudDailyLots() { return noopUnsubscribe; }

export function saveCloudSpaces() { return Promise.resolve(); }
export function saveCloudBodega() { return Promise.resolve(); }
export function saveCloudHistorial() { return Promise.resolve(); }
export function saveCloudRosters() { return Promise.resolve(); }
export function saveCloudHorarios() { return Promise.resolve(); }
export function saveCloudSupervisores() { return Promise.resolve(); }
export function saveCloudAttendance() { return Promise.resolve(); }
export function saveCloudQuincena() { return Promise.resolve(); }
export function saveCloudDailyLots() { return Promise.resolve(); }
