(function () {
  const SETTINGS_KEY = 'offlineCsvWorkbenchSettings';
  let currentFile = null;
  const $ = (id) => document.getElementById(id);
  let currentBuffer = null;
  let currentName = '';
  let searchTimer = null;
  let lastEncoding = 'auto';
  let lastDelimiter = 'auto';
  let hasLoaded = false;
  let loadFailed = false;
  let retryBuffer = null;
  let retryName = '';
  let lastLoadError = '';
  let lastReplacementWarning = false;
  let appliedSearch = '';
  const defaults = { language: 'ja', theme: 'dark', fontSize: 'medium' };
  let settings = { ...defaults };
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
    if (saved) settings = { ...defaults, ...saved };
  } catch (_) { /* localStorage may be unavailable (private mode etc.) */ }

  function message(text, persistent) {
    const notice = $('notice');
    if (!persistent && notice.dataset.persistent === 'true') return;
    notice.textContent = text;
    notice.hidden = false;
    notice.dataset.persistent = persistent ? 'true' : '';
    clearTimeout(notice._noticeTimer);
    if (!persistent) {
      notice._noticeTimer = setTimeout(() => { notice.hidden = true; }, 4200);
    }
  }
  function hideMessage() {
    const notice = $('notice');
    clearTimeout(notice._noticeTimer);
    notice.dataset.persistent = '';
    notice.hidden = true;
  }
  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (_) {}
  }
  function applySettings(persist) {
    I18n.setLanguage(settings.language);
    document.body.dataset.theme = settings.theme;
    document.body.dataset.fontSize = settings.fontSize;
    $('languageSelect').value = settings.language;
    $('themeSelect').value = settings.theme;
    $('fontSizeSelect').value = settings.fontSize;
    renderLanguage();
    if (persist) saveSettings();
  }
  function renderLanguage() {
    const t = I18n.t;
    const map = {
      reloadButton: 'reload', openButton: 'openFile', settingsLabel: 'settings', settingsTitle: 'settings',
      exportFormatLabel: 'exportFormat', exportFormatHint: 'exportFormatHint',
      exportQuoteLabel: 'exportQuote', exportQuoteHint: 'exportQuoteHint',
      exportBomLabel: 'exportBom', exportBomHint: 'exportBomHint', exportBomText: 'exportBomText',
      exportNewlineLabel: 'exportNewline', exportVisibleHint: 'exportVisibleHint',
      exportWarning: 'exportWarning', exportTitle: 'exportTitle', exportDescription: 'exportDescription',
      cancelExport: 'exportCancel', confirmExport: 'exportSave', settingsDescription: 'settingsDescription',
      languageSettingLabel: 'language', languageSettingHint: 'languageHint',
      themeSettingLabel: 'theme', themeSettingHint: 'themeHint',
      fontSettingLabel: 'fontSize', fontSettingHint: 'fontHint', settingsSavedHint: 'saved',
      doneSettings: 'done', encodingLabel: 'encoding', delimiterLabel: 'delimiter',
      headerToggleLabel: 'header', clearFilters: 'clearFilters', clearSort: 'clearSort',
      exportButton: 'save', emptyTitle: 'emptyTitle', emptyDescription: 'emptyDescription', emptyHint: 'emptyHint'
    };
    for (const [id, key] of Object.entries(map)) {
      const el = $(id);
      if (el) el.textContent = t(key);
    }
    $('settingsButton').title = t('settings');
    $('reloadButton').title = t('reloadHint');
    $('restoreCell').textContent = '↶ ' + t('restore');
    $('closeSettings').ariaLabel = t('close');
    $('closeExport').ariaLabel = t('close');
    $('globalSearch').placeholder = t('search');
    $('globalSearch').ariaLabel = t('search');
    if (!currentName) $('fileName').textContent = t('loading');
    if ($('fileState').dataset.loaded !== 'true') $('fileState').textContent = t('noFile');
    const ja = settings.language === 'ja';
    $('encodingSelect').options[0].text = ja ? '自動判定' : 'Auto detect';
    $('delimiterSelect').options[0].text = ja ? '自動判定' : 'Auto detect';
    $('delimiterSelect').options[1].text = ja ? 'カンマ (,)' : 'Comma (,)';
    $('delimiterSelect').options[2].text = ja ? 'タブ (TSV)' : 'Tab (TSV)';
    $('delimiterSelect').options[3].text = ja ? 'セミコロン (;)' : 'Semicolon (;)';
    $('delimiterSelect').options[4].text = ja ? 'パイプ (|)' : 'Pipe (|)';
    $('exportFormat').setAttribute('aria-label', t('exportFormat'));
    $('exportQuote').options[0].text = t('quoteMinimal');
    $('exportQuote').options[1].text = t('quoteAll');
    $('exportQuote').options[2].text = t('quoteNone');
    $('exportNewline').options[0].text = 'CRLF' + (ja ? '（Windows）' : ' (Windows)');
    $('exportNewline').options[1].text = 'LF' + (ja ? '（Unix）' : ' (Unix)');
    $('themeSelect').options[0].text = ja ? 'ダーク' : 'Dark';
    $('themeSelect').options[1].text = ja ? 'ライト' : 'Light';
    $('themeSelect').options[2].text = ja ? 'ハイコントラスト' : 'High contrast';
    $('fontSizeSelect').options[0].text = ja ? '小' : 'Small';
    $('fontSizeSelect').options[1].text = ja ? '標準' : 'Medium';
    $('fontSizeSelect').options[2].text = ja ? '大' : 'Large';
    if (loadFailed && !hasLoaded) {
      $('emptyTitle').textContent = t('loadFailed');
      $('emptyDescription').textContent = lastLoadError;
      $('fileState').textContent = t('loadFailed');
    } else if (loadFailed && hasLoaded) {
      message(t('staleData') + ' (' + lastLoadError + ')', true);
    }
  }
  function preferredDelimiter(name) {
    return /\.tsv$/i.test(name || currentName) ? '\t' : ',';
  }
  function parseFile(candidateBuffer, candidateName) {
    const buffer = candidateBuffer || retryBuffer || currentBuffer;
    const name = candidateName || retryName || currentName;
    if (!buffer) return false;
    try {
      const decoded = EncodingUtil.decode(buffer, $('encodingSelect').value);
      let delimiter = $('delimiterSelect').value;
      if (delimiter === 'auto') delimiter = CSVParser.detectDelimiter(decoded.text, preferredDelimiter(name));
      if (delimiter === '\\t') delimiter = '\t';
      const parsed = CSVParser.parseCSV(decoded.text, delimiter);
      if (!parsed.length) throw new Error(I18n.t('noData'));
      GridApp.load(parsed, name, decoded.encoding, delimiter);
      applyExportDefaults(decoded.text, delimiter, buffer);
      currentBuffer = buffer;
      currentName = name;
      lastEncoding = $('encodingSelect').value;
      lastDelimiter = $('delimiterSelect').value;
      $('fileState').dataset.loaded = 'true';
      hasLoaded = true;
      loadFailed = false;
      retryBuffer = null;
      retryName = '';
      appliedSearch = '';
      hideMessage();
      lastReplacementWarning = Boolean(decoded.hasReplacement);
      if (lastReplacementWarning) message(I18n.t('replacementWarning'));
      return true;
    } catch (error) {
      markLoadFailed(error.message || String(error), name);
      return false;
    }
  }
  function markLoadFailed(detail, name) {
    loadFailed = true;
    lastLoadError = detail;
    $('exportButton').disabled = true;
    if (hasLoaded) {
      message(I18n.t('staleData') + ' (' + detail + ')', true);
    } else {
      $('fileName').textContent = name || currentName || I18n.t('loadFailed');
      $('fileState').textContent = I18n.t('loadFailed');
      $('emptyTitle').textContent = I18n.t('loadFailed');
      $('emptyDescription').textContent = detail;
      $('emptyState').hidden = false;
      message(detail, true);
    }
  }
  function sourceHasBom(buffer) {
    if (!buffer) return false;
    const bytes = new Uint8Array(buffer);
    return (bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) ||
      (bytes[0] === 0xff && bytes[1] === 0xfe) ||
      (bytes[0] === 0xfe && bytes[1] === 0xff);
  }
  const exportTouched = new Set();
  ['exportFormat', 'exportQuote', 'exportBom', 'exportNewline'].forEach((id) => {
    const el = $(id);
    if (el) el.addEventListener('change', () => exportTouched.add(id));
  });
  function applyExportDefaults(text, delimiter, buffer) {
    const defaults = Exporter.detectDefaults(text, delimiter, { hasBom: sourceHasBom(buffer) });
    if (!exportTouched.has('exportFormat')) $('exportFormat').value = defaults.format;
    if (!exportTouched.has('exportQuote')) $('exportQuote').value = defaults.quoteMode;
    if (!exportTouched.has('exportBom')) $('exportBom').checked = defaults.bom;
    if (!exportTouched.has('exportNewline')) $('exportNewline').value = defaults.newline;
    $('exportWarning').hidden = $('exportQuote').value !== 'none';
  }
  function confirmDiscard() {
    const modified = GridApp.modifiedCount();
    if (!modified) return true;
    return window.confirm(I18n.t('confirmDiscard').replace('%d', String(modified)));
  }
  async function openFile(file) {
    if (!file) return;
    if (!/\.(csv|tsv)$/i.test(file.name)) { message(I18n.t('unsupportedFile')); return; }
    if (file.size > 50 * 1024 * 1024 && !window.confirm(I18n.t('largeFile'))) return;
    if (!confirmDiscard()) return;
    clearTimeout(searchTimer);
    searchTimer = null;
    try {
      retryBuffer = await file.arrayBuffer();
    } catch (error) {
      markLoadFailed(error.message || String(error), file.name);
      return;
    }
    retryName = file.name;
    if (parseFile(retryBuffer, retryName)) currentFile = file;
  }
  $('openButton').addEventListener('click', () => $('fileInput').click());
  $('fileInput').addEventListener('change', (event) => {
    const file = event.target.files && event.target.files[0];
    event.target.value = '';
    openFile(file);
  });
  document.addEventListener('dragover', (event) => { event.preventDefault(); });
  document.addEventListener('drop', (event) => {
    event.preventDefault();
    const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
    openFile(file);
  });

  $('reloadButton').addEventListener('click', async () => {
    if (!currentFile) { $('fileInput').click(); return; }
    if (!confirmDiscard()) return;
    clearTimeout(searchTimer);
    searchTimer = null;
    try {
      retryBuffer = await currentFile.arrayBuffer();
    } catch (error) {
      markLoadFailed(error.message || String(error), currentFile.name);
      return;
    }
    retryName = currentFile.name;
    if (parseFile(retryBuffer, retryName) && !lastReplacementWarning) message(I18n.t('reloaded'));
  });
  function requestReparse() {
    if (!confirmDiscard()) {
      $('encodingSelect').value = lastEncoding;
      $('delimiterSelect').value = lastDelimiter;
      return;
    }
    parseFile();
  }
  $('encodingSelect').addEventListener('change', requestReparse);
  $('delimiterSelect').addEventListener('change', requestReparse);
  $('headerToggle').addEventListener('change', (event) => GridApp.setHeader(event.target.checked));
  $('globalSearch').addEventListener('input', (event) => {
    clearTimeout(searchTimer);
    const value = event.target.value;
    searchTimer = setTimeout(() => { appliedSearch = value; GridApp.setSearch(value); }, 120);
  });
  $('clearFilters').addEventListener('click', () => {
    clearTimeout(searchTimer);
    searchTimer = null;
    appliedSearch = '';
    $('globalSearch').value = '';
    GridApp.clearFilters();
  });
  function flushSearch() {
    clearTimeout(searchTimer);
    searchTimer = null;
    const value = $('globalSearch').value;
    if (value !== appliedSearch) {
      appliedSearch = value;
      GridApp.setSearch(value);
    }
  }
  $('clearSort').addEventListener('click', () => GridApp.clearSort());
  $('exportButton').addEventListener('click', () => {
    if (loadFailed) { message(I18n.t('staleData'), true); return; }
    flushSearch();
    if (!GridApp.visibleCount()) { message(I18n.t('nothingToExport')); return; }
    openExport();
  });
  function openExport() { $('exportBackdrop').hidden = false; $('closeExport').focus(); }
  function closeExport() { $('exportBackdrop').hidden = true; $('exportButton').focus(); }
  $('closeExport').addEventListener('click', closeExport);
  $('cancelExport').addEventListener('click', closeExport);
  $('exportBackdrop').addEventListener('click', (event) => {
    if (event.target === $('exportBackdrop')) closeExport();
  });
  $('exportQuote').addEventListener('change', () => {
    $('exportWarning').hidden = $('exportQuote').value !== 'none';
  });
  $('confirmExport').addEventListener('click', () => {
    try {
      if (loadFailed) { message(I18n.t('staleData'), true); closeExport(); return; }
      flushSearch();
      const rows = GridApp.exportRows();
      if (!rows.length) { message(I18n.t('nothingToExport')); closeExport(); return; }
      const format = $('exportFormat').value;
      const delimiter = format === 'tsv' ? '\t' : ',';
      const quoteMode = $('exportQuote').value;
      const newline = $('exportNewline').value === 'lf' ? '\n' : '\r\n';
      const content = ($('exportBom').checked ? '\uFEFF' : '') +
        Exporter.serialize(rows, delimiter, { quoteMode, newline: $('exportNewline').value }) + newline;
      if (quoteMode === 'none' && Exporter.hasUnsafeFields(rows, delimiter) &&
          !window.confirm(I18n.t('confirmUnsafe'))) {
        return;
      }
      const stamp = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const suffix = '_' + stamp.getFullYear() + pad(stamp.getMonth() + 1) + pad(stamp.getDate()) +
        '-' + pad(stamp.getHours()) + pad(stamp.getMinutes()) + pad(stamp.getSeconds());
      const base = (currentName || 'data').replace(/\.[^.]*$/, '');
      const name = base + suffix + '.' + format;
      const blob = new Blob([content], { type: format === 'tsv' ? 'text/tab-separated-values' : 'text/csv' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = name;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      message(I18n.t('savedFile') + ' ' + name);
      closeExport();
    } catch (error) {
      message(I18n.t('saveError') + (error.message || String(error)));
    }
  });
  $('exportWarning').hidden = $('exportQuote').value !== 'none';

  function openSettings() { $('settingsBackdrop').hidden = false; $('closeSettings').focus(); }
  function closeSettings() { $('settingsBackdrop').hidden = true; $('settingsButton').focus(); }
  $('settingsButton').addEventListener('click', openSettings);
  $('closeSettings').addEventListener('click', closeSettings);
  $('doneSettings').addEventListener('click', closeSettings);
  $('settingsBackdrop').addEventListener('click', (event) => {
    if (event.target === $('settingsBackdrop')) closeSettings();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !$('settingsBackdrop').hidden) closeSettings();
    if (event.key === 'Escape' && !$('exportBackdrop').hidden) closeExport();
  });
  $('languageSelect').addEventListener('change', (event) => {
    settings.language = event.target.value;
    applySettings(true);
    if (GridApp.refreshLanguage) GridApp.refreshLanguage();
  });
  $('themeSelect').addEventListener('change', (event) => {
    settings.theme = event.target.value;
    applySettings(true);
  });
  $('fontSizeSelect').addEventListener('change', (event) => {
    settings.fontSize = event.target.value;
    applySettings(true);
  });

  applySettings(false);
})();
