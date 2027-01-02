window.mtproxyApi = (() => {
  const storageKey = 'mtproxyOperatorKey';

  return {
    hasKey() {
      return Boolean(sessionStorage.getItem(storageKey));
    },

    connect(form, refresh) {
      form.addEventListener('submit', event => {
        event.preventDefault();
        const field = form.querySelector('input');
        const key = field.value.trim();
        field.value = '';
        if (!key) return;
        sessionStorage.setItem(storageKey, key);
        refresh();
      });
    },

    async request(path, options = {}) {
      const key = sessionStorage.getItem(storageKey);
      if (!key) return new Response(null, { status: 401 });
      const headers = new Headers(options.headers);
      headers.set('Authorization', 'Bearer ' + key);
      const response = await fetch(path, { ...options, headers });
      if (response.status === 401 && sessionStorage.getItem(storageKey) === key) {
        sessionStorage.removeItem(storageKey);
      }
      return response;
    },
  };
})();
