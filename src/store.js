globalThis.EW_STORE = (() => {
  const key = 'elsewhere-fieldbook-v1';
  const conflict = '另一分頁已更新，請重新載入再修改。';
  let database = null;
  let revision = 0;
  let mode = '';

  function connect() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(key, 1);
      request.onupgradeneeded = () => request.result.createObjectStore('book');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  function readDatabase() {
    return new Promise((resolve, reject) => {
      const request = database.transaction('book').objectStore('book').get('current');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  function readLocal() {
    return JSON.parse(localStorage.getItem(key) || 'null');
  }

  async function open() {
    if (location.protocol !== 'file:' && globalThis.indexedDB) {
      try { database = await connect(); } catch { database = null; }
    }

    // Existing hosted records, including large photo collections, keep their original store.
    const existing = database ? await readDatabase() : null;
    let record = existing;
    mode = existing ? 'idb' : 'local';
    if (!existing) {
      try { record = readLocal(); }
      catch (error) {
        if (!database || error.name !== 'SecurityError') throw error;
        mode = 'idb';
      }
    }
    revision = record?.v || 0;
    return record ? EW.restore(record.json) : null;
  }

  function writeDatabase(record, expectedRevision) {
    return new Promise((resolve, reject) => {
      const transaction = database.transaction('book', 'readwrite');
      const book = transaction.objectStore('book');
      const request = book.get('current');
      let stale = false;
      request.onsuccess = () => {
        if ((request.result?.v || 0) !== expectedRevision) {
          stale = true;
          transaction.abort();
          return;
        }
        book.put(record, 'current');
      };
      transaction.oncomplete = resolve;
      transaction.onabort = () => reject(new Error(stale ? conflict : '未能儲存，請檢查裝置空間。'));
    });
  }

  async function save(state) {
    const record = { v: revision + 1, json: EW.serialize(state) };
    async function commit() {
      if (mode === 'idb') {
        await writeDatabase(record, revision);
      } else {
        if (database && await readDatabase()) throw new Error(conflict);
        if ((readLocal()?.v || 0) !== revision) throw new Error(conflict);
        try {
          localStorage.setItem(key, JSON.stringify(record));
        } catch (error) {
          if (!database || !['QuotaExceededError','SecurityError'].includes(error.name)) throw error;
          // Promote only after a successful transaction. The old snapshot survives a failed write.
          await writeDatabase(record, 0);
          mode = 'idb';
          try { localStorage.removeItem(key); } catch { /* IndexedDB is now authoritative. */ }
        }
      }
      revision = record.v;
    }
    if (globalThis.navigator?.locks && location.protocol !== 'file:') {
      return navigator.locks.request(key, commit);
    }
    return commit();
  }
  return { open, save, get mode() { return mode; } };
})();
