/* ============================================================
   storage.js — TA_Storage: IndexedDB mirror of app state.
   localStorage stays the primary store (synchronous, simple),
   but every save is mirrored (debounced) into IndexedDB, which
   survives some cases localStorage doesn't and has far bigger
   quotas. On boot, if localStorage is empty/corrupt but a mirror
   exists, the engine restores from it — so "cleared site data"
   or a localStorage eviction no longer nukes months of progress.
   Zero dependencies; silently no-ops where IDB is unavailable.
   ============================================================ */
(function () {
  const DB = 'ta_backup', STORE = 'kv', KEY = 'state';
  let t = null;

  function open() {
    return new Promise((res, rej) => {
      if (!window.indexedDB) return rej(new Error('no idb'));
      const rq = indexedDB.open(DB, 1);
      rq.onupgradeneeded = () => rq.result.createObjectStore(STORE);
      rq.onsuccess = () => res(rq.result);
      rq.onerror = () => rej(rq.error);
    });
  }

  /* debounced write-behind mirror — call on every save() */
  function mirror(stateString) {
    clearTimeout(t);
    t = setTimeout(() => {
      open().then(db => {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).put(stateString, KEY);
        tx.oncomplete = () => db.close();
      }).catch(() => {});
    }, 800);
  }

  /* boot-time restore: resolves with the mirrored JSON string or null */
  function restore() {
    return open().then(db => new Promise(res => {
      const rq = db.transaction(STORE).objectStore(STORE).get(KEY);
      rq.onsuccess = () => { db.close(); res(rq.result || null); };
      rq.onerror = () => { db.close(); res(null); };
    })).catch(() => null);
  }

  window.TA_Storage = { mirror, restore };
})();
