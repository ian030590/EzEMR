const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const { appPath } = require('./lib/app.cjs');
const root = path.resolve(__dirname, '..');
const output = path.join(root, '.tmp', 'verification');
const withoutHelp = node => { const label = node.cloneNode(true); label.querySelectorAll('.help').forEach(help => help.remove()); return label.textContent; };

(async () => {
  await fs.mkdir(output, { recursive: true });
  const source = await fs.readFile(appPath, 'utf8');
  const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(source);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : {}) });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true, reducedMotion: 'reduce' });
  await context.route('https://fonts.googleapis.com/**', route => route.fulfill({ contentType: 'text/css', body: '' }));
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const ready = () => page.waitForSelector('html[data-ready="true"]', { state: 'attached' });
  const action = name => page.locator(`[data-action="${name}"]:visible`).first();
  const choose = locale => page.locator('#languageSelect').selectOption(locale);
  const checkEnglish = async selector => {
    const untranslated = await page.locator(selector).evaluate(element => {
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT), found = [];
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!node.parentElement.closest('script, style, textarea, [data-language-names], [translate="no"]') && /\p{Script=Han}/u.test(node.nodeValue)) found.push(node.nodeValue.trim());
      }
      for (const node of element.querySelectorAll('[title], [aria-label], [placeholder]')) {
        for (const name of ['title', 'aria-label', 'placeholder']) {
          const value = node.getAttribute(name);
          if (value && /\p{Script=Han}/u.test(value)) found.push(`${name}: ${value}`);
        }
      }
      return [...new Set(found)];
    });
    assert.deepEqual(untranslated, [], `Untranslated built-in UI in ${selector}`);
  };
  try {
    await page.goto(url); await ready();
    assert.equal(await page.locator('html').getAttribute('lang'), 'zh-Hant');
    await choose('en');
    assert.equal(await page.locator('h1').innerText(), 'EzEMR');
    assert.match(await page.title(), /^EzEMR \|/);
    assert.equal(await page.locator('.connect-options h3').innerText(), 'Choose where to keep your records');
    assert.equal(await page.locator('.storage-preview').getAttribute('aria-label'), 'Your local folder');
    assert.equal(await page.locator('#fileMenuButton').innerText(), 'File');
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    await checkEnglish('body');
    await page.reload(); await ready();
    assert.equal(await page.locator('#languageSelect').inputValue(), 'en');
    await checkEnglish('body');
    for (const locale of ['zh-TW', 'en']) {
      await choose(locale);
      const en = locale === 'en';
      assert.equal(await page.locator('.connect-intro h2').innerText(), en ? 'Start keeping records' : '開始記錄病歷');
      assert.equal(await action('pick-folder').innerText(), en ? 'I already have a record folder' : '我已經有病歷資料夾');
      assert.equal(await action('use-default').innerText(), en ? 'First time: help me set up' : '第一次使用，幫我建立');
      assert.equal(await page.locator('.connect-advanced').evaluate(node => node.open), false);
      await page.locator('.connect-advanced > summary').click();
      assert.equal(await page.locator('.storage-preview').isVisible(), true);
      if (en) await checkEnglish('.storage-connect');
      await page.locator('.connect-advanced > summary').click();
      await page.evaluate(() => {
        pendingHandle = { name: 'Synthetic remembered folder' };
        localStorage.setItem(BROWSER_KEY, JSON.stringify({ clients: { pending: { id: 'pending', name: 'Synthetic pending client' } }, sessions: { pending: { saved: { id: 'saved', updated: new Date().toISOString() } } } }));
        renderConnect();
      });
      assert.equal(await page.locator('.connect-intro b').count(), 1);
      assert.match(await action('reconnect').innerText(), /Synthetic remembered folder/);
      if (en) await checkEnglish('.storage-connect');
      await page.evaluate(() => { localStorage.removeItem(BROWSER_KEY); pendingHandle = null; renderConnect(); });
      await page.locator('#exportMenuButton').click();
      assert.equal(await page.locator('#lastBackupStatus').innerText(), en ? 'No backup yet' : '尚未備份');
      if (en) await checkEnglish('#exportMenu');
      await page.keyboard.press('Escape');
      for (const name of ['help-start', 'help-shortcuts']) {
        await page.locator('#helpMenuButton').click();
        if (en) await checkEnglish('#helpMenu');
        await page.locator(`#helpMenu [data-action="${name}"]`).click();
        assert.equal(await page.locator('.modal h3').innerText(), en ? (name === 'help-start' ? 'Quick start' : 'Keyboard shortcuts') : (name === 'help-start' ? '快速上手' : '鍵盤快速鍵'));
        if (en) await checkEnglish('.modal');
        await page.keyboard.press('Escape');
      }
      await page.evaluate(async () => { store = localStore(); await finishBoot(); });
      assert.equal(await page.locator('.browser-save-guidance').isVisible(), true);
      if (en) await checkEnglish('.welcome');
      await page.evaluate(() => { store = null; renderConnect(); });
      await action('use-default').click();
      await page.locator('#exportMenuButton').click();
      const setupDownload = page.waitForEvent('download'); await action('export-all').click(); await setupDownload;
      await page.locator('#exportMenuButton').click();
      assert.match(await page.locator('#lastBackupStatus').innerText(), en ? /Last backup: 0 days ago/ : /上次備份：0 天前/);
      if (en) await checkEnglish('#exportMenu');
      await page.keyboard.press('Escape');
      await page.evaluate(() => { store = null; renderConnect(); });
    }
    console.log('PASS: First-use wording, expanded advanced details, pending records/reconnect, browser-mode guidance, Help dialogs and absent backup status are bilingual');
    await choose('zh-TW'); await action('use-default').click(); await choose('en');
    assert.equal(await page.locator('.welcome h2').innerText(), 'Start a rehabilitation record here.');
    await checkEnglish('body');
    await page.locator('#fileMenuButton').click(); await action('storage-settings').click();
    await checkEnglish('.modal'); await page.keyboard.press('Escape');
    console.log('PASS: English and Traditional Chinese selection, document language and persisted preference');

    await page.evaluate(async () => {
      const disk = await navigator.storage.getDirectory();
      window.languageRoot = await disk.getDirectoryHandle('language-records', { create: true });
      store = folderStore(languageRoot); await finishBoot();
    });
    await page.locator('#viewMenuButton').click(); await action('global-settings').click();
    await page.waitForSelector('#appSettingsForm');
    await checkEnglish('.modal');
    assert.equal(await page.locator('#appSettingsForm [name="requiredField"]').count(), 14);
    assert.equal(await page.locator('#languageSelect').isDisabled(), true);
    await page.keyboard.press('Escape');
    await page.waitForSelector('#appSettingsForm', { state: 'detached' });
    await action('new-client').click();
    assert.equal(await page.locator('#languageSelect').isDisabled(), true);
    await checkEnglish('.modal');
    await page.locator('#esAdd').click();
    await checkEnglish('.modal');
    await page.locator('#cf-name').fill('姓名');
    await page.locator('#cf-ref').fill('TEST-LANGUAGE');
    await page.locator('#cf-dx').fill('臨床評估');
    await page.locator('#es-proc-0').fill('LASIK');
    await page.locator('#cForm [type="submit"]').click();
    await page.waitForSelector('#cForm', { state: 'detached' });
    // Client names and diagnoses are clinical data, so only built-in parts of the summary are checked.
    for (const locale of ['en', 'zh-TW']) {
      await choose(locale);
      const en = locale === 'en';
      if (!await page.locator('#soapForm').count()) await action('new-session').click();
      assert.deepEqual(await page.locator('#soapForm .soap-cell label').allTextContents(),
        en ? ['S Subjective', 'O Objective', 'A Assessment', 'P Plan'] : ['S 主觀', 'O 客觀', 'A 評估', 'P 計畫']);
      const menu = page.locator('[data-phrase="subjective"]');
      assert.equal(await menu.innerText().then(text => text.trim()), en ? 'Phrases' : '片語');
      await menu.click();
      await page.getByRole('menuitem', { name: en ? 'Manage phrases' : '管理片語', exact: true }).click();
      assert.equal(await page.locator('#phraseManager [data-add]').first().innerText(), en ? 'Add phrase' : '新增片語');
      await page.keyboard.press('Escape');
      await action('cancel-edit').click();
      if (await page.locator('#askYes').count()) await page.locator('#askYes').click();
      await page.locator('#tab-outcomes').click();
      assert.equal(await page.locator('#tabBody').innerText(), en ? 'No matching rehabilitation records' : '沒有符合條件的復健紀錄');
      await page.locator('#tab-dashboard').click();
      assert.equal(await page.locator('#tabBody .empty').innerText(), en ? 'No rehabilitation records yet' : '尚無復健紀錄');
    }
    await action('new-session').click();
    await page.locator('#s-subj').fill('Synthetic patient text');
    await action('save-session').click(); await page.waitForSelector('.sess');

    for (const locale of ['zh-TW', 'en']) {
      await choose(locale);
      const en = locale === 'en';
      await page.evaluate(() => { localStorage.removeItem(BACKUP_STATUS_KEY); view = 'dashboard'; renderMain(); });
      await page.waitForSelector('#backupReminder');
      assert.equal(await page.locator('#backupReminder p').innerText(), en ? 'Records are saved in the “language-records” folder. No full backup has been saved yet. You can download a backup file.' : '病歷已存在「language-records」資料夾。尚未另存完整備份，可下載一份備份檔。');
      if (en) await checkEnglish('#backupReminder');
      await page.evaluate(() => { updateDeviceBackupStatus({ startedAt: new Date(Date.now() - 15 * BACKUP_DAY).toISOString() }); renderMain(); });
      assert.equal(await page.locator('#backupReminder p').innerText(), en ? 'Records are saved in the “language-records” folder. The last full backup is more than 14 days old. You can download a new backup file.' : '病歷已存在「language-records」資料夾。上次完整備份已超過 14 天，可再下載一份備份檔。');
      if (en) await checkEnglish('#backupReminder');
      await page.locator('#backupReminder [data-action="backup-options"]').click();
      assert.match(await page.locator('#lastBackupStatus').innerText(), en ? /Last backup: 15 days ago/ : /上次備份：15 天前/);
      if (en) await checkEnglish('#exportMenu');
      await page.keyboard.press('Escape');
      await action('dismiss-backup-reminder').click();
      assert.equal(await page.locator('#backupReminder').count(), 0);
      await page.locator('#exportMenuButton').click();
      const plainDownload = page.waitForEvent('download'); await action('export-all').click(); await plainDownload;
      await page.waitForFunction(() => Date.now() - stamp(deviceBackupStatus().startedAt) < BACKUP_DAY);
      if (en) await checkEnglish('#toastHost');
      await page.locator('#exportMenuButton').click();
      assert.match(await page.locator('#lastBackupStatus').innerText(), en ? /Last backup: 0 days ago/ : /上次備份：0 天前/);
      await page.evaluate(() => { updateDeviceBackupStatus({ startedAt: new Date(Date.now() - BACKUP_DAY).toISOString() }); renderBackupStatus(); });
      assert.match(await page.locator('#lastBackupStatus').innerText(), en ? /Last backup: 1 day ago/ : /上次備份：1 天前/);
      if (en) await checkEnglish('#exportMenu');
      await action('export-encrypted').click();
      await page.locator('#backupPassword').fill('Synthetic language backup password');
      await page.locator('#backupPasswordConfirm').fill('Synthetic language backup password');
      const encryptedDownload = page.waitForEvent('download'); await page.locator('#backupPasswordForm [type="submit"]').click(); await encryptedDownload;
      await page.waitForFunction(() => !savingSession);
      if (en) await checkEnglish('#toastHost');
      await page.locator('#exportMenuButton').click();
      if (en) await checkEnglish('#exportMenu');
      await page.keyboard.press('Escape');
      await page.locator('#fileMenuButton').click();
      for (const selector of ['[data-action="storage-settings"]', '#reloadStorage', '#copyBtn']) {
        const button = page.locator('#fileMenu ' + selector); await button.focus();
        const tooltip = page.locator('#' + await button.getAttribute('aria-describedby'));
        assert.equal(await tooltip.isVisible(), true);
        if (en) await checkEnglish('#' + await tooltip.getAttribute('id'));
      }
      await page.locator('#copyBtn').click();
      assert.equal(await page.locator('.modal h3').innerText(), en ? 'Set up a synced copy folder' : '設定同步副本資料夾');
      if (en) await checkEnglish('.modal');
      await page.keyboard.press('Escape');
      await page.evaluate(() => { copyRoot = { name: 'Synthetic synced copy' }; renderCopyBtn(); });
      await page.locator('#fileMenuButton').click(); await page.locator('#copyBtn').click();
      assert.equal(await page.locator('.modal h3').innerText(), en ? 'Synced copy folder' : '同步副本資料夾');
      if (en) await checkEnglish('.modal');
      await page.keyboard.press('Escape');
      await page.evaluate(() => { copyRoot = null; pendingCopy = { name: 'Synthetic pending copy' }; renderCopyBtn(); });
      assert.equal(await page.locator('#copyBtn').textContent(), en ? 'Reconnect synced copy folder' : '重新連接同步副本資料夾');
      if (en) await checkEnglish('#fileMenu');
      await page.evaluate(() => { pendingCopy = null; renderCopyBtn(); });
      await page.locator('#tab-sessions').click();
    }
    await choose('en');
    console.log('PASS: Purpose-first backup/list/save labels, plain/password download messages, backup age/reminder/dismissal and storage/reload/synced-copy guidance are bilingual');

    for (const locale of ['en', 'zh-TW']) {
      await choose(locale);
      await page.locator('#exportMenuButton').click();
      if (locale === 'en') await checkEnglish('#exportMenu');
      await action('export-encrypted').click();
      await page.waitForSelector('#backupPasswordForm');
      if (locale === 'en') await checkEnglish('.modal');
      await page.locator('#backupPasswordForm [type="submit"]').click();
      assert.equal(await page.locator('#backupPasswordError').innerText(), locale === 'en' ? 'Enter the backup password.' : '請輸入備份密碼。');
      await page.locator('#backupPassword').fill('short');
      await page.locator('#backupPasswordForm [type="submit"]').click();
      if (locale === 'en') await checkEnglish('.modal');
      await page.locator('#backupPasswordCancel').click(); await page.waitForFunction(() => !savingSession);
      await page.evaluate(() => {
        window.languageBackupRequest = importAll({ name: 'synthetic-language.json', text: async () => JSON.stringify({ clients: [{ ...clone(cur()), sessions: [] }] }) }, true);
      });
      await page.waitForSelector('#restoreBackupForm');
      if (locale === 'en') await checkEnglish('.modal');
      assert.equal(await page.locator('#restoreBackupConfirm').isDisabled(), true);
      await page.locator('#restoreBackupOverwrite').check();
      assert.equal(await page.locator('#restoreBackupConfirm').isEnabled(), true);
      await page.locator('#restoreBackupCancel').click(); await page.evaluate(() => languageBackupRequest);
      await page.evaluate(() => {
        window.languageBackupRequest = importAll({ name: 'synthetic-empty.json', text: async () => JSON.stringify({ clients: [] }) }, true);
      });
      await page.waitForSelector('#restoreBackupForm');
      if (locale === 'en') await checkEnglish('.modal');
      assert.equal(await page.locator('#restoreBackupConfirm').isDisabled(), true);
      await page.keyboard.press('Escape'); await page.evaluate(() => languageBackupRequest);
      await page.locator('#tab-sessions').click();
      if (locale === 'en') await checkEnglish('.filters');
      await page.locator('#filter-text').fill('no synthetic record matches this query');
      if (locale === 'en') await checkEnglish('#tabBody');
      assert.equal(await page.locator('.sess').count(), 0);
      await page.locator('[data-action="clear-filters"]').first().click();
    }
    console.log('PASS: Record search, encrypted backup menu/password/validation and restore count/conflict/empty states are bilingual');

    for (const locale of ['zh-TW', 'en']) {
      await choose(locale);
      await page.locator('#clientSearch').fill(''); await page.locator('#clientSearch').focus();
      assert.equal(await page.locator('#clientSearchStatus').innerText(), locale === 'en' ? 'Recently opened' : '最近開啟');
      if (locale === 'en') await checkEnglish('#clientSearchStatus');
      await page.keyboard.press('Escape');
      await action('new-session').click(); await page.locator('#s-subj').fill('Synthetic language recovery');
      await page.evaluate(async () => { keepDraftNow(); await finishBoot(); });
      assert.equal(await page.locator('.modal h3').innerText(), locale === 'en' ? 'Found an unsaved record from last time' : '找到上次沒有儲存的紀錄');
      if (locale === 'en') { await checkEnglish('.modal h3'); await checkEnglish('.modal .note'); await checkEnglish('.modal .row'); }
      await page.locator('#draftResume').click();
      assert.match(await page.locator('#draftStatus').innerText(), locale === 'en' ? /Unsaved changes.*Safety copy kept/ : /未儲存變更.*已自動暫存/);
      assert.equal(await page.locator('#s-subj').inputValue(), 'Synthetic language recovery');
      await page.evaluate(() => showFailure(new DOMException('Synthetic internal support message', 'NotAllowedError'), ui('病歷儲存失敗'), { recordSave: true }));
      const alert = page.locator('.failure-message');
      assert.equal(await alert.getAttribute('role'), 'alert');
      if (locale === 'en') await checkEnglish('.failure-message');
      assert.equal((await alert.innerText()).includes('Synthetic internal support message'), false);
      await alert.locator('summary').click();
      if (locale === 'en') await checkEnglish('.failure-message');
      await alert.locator('[data-failure-dismiss]').click();
      await action('cancel-edit').click(); await page.locator('#askYes').click();
      await page.waitForSelector('#soapForm', { state: 'detached' });
    }
    console.log('PASS: Draft recovery, safety-copy status, persistent alert/guidance/details/reconnect/dismiss and recent clients are bilingual');

    const legacyCsv = await page.evaluate(() => sessionCSV(cur(), {
      id: 'language-legacy-visit', date: '2026-11-10', visit: 'assessment', num: 2,
      sym: [], assess: {}, training: {}, subjective: 'Synthetic legacy follow-up note'
    }).replace(',/visit,string,assessment', ',/visit,string,followup'));
    await page.locator('#importFile').setInputFiles({ name: 'legacy-followup.csv', mimeType: 'text/csv', buffer: Buffer.from(legacyCsv) });
    const legacyButton = page.locator('[data-action="open-session"][data-id="language-legacy-visit"]');
    await legacyButton.waitFor();
    const legacyFilename = await page.evaluate(async legacyCsv => {
      const directory = await languageRoot.getDirectoryHandle(cur().ref);
      const name = store.sessionBase(curId, 'language-legacy-visit') + '.csv';
      const text = await (await (await directory.getFileHandle(name)).getFile()).text();
      if (!text.includes(',/visit,string,assessment\r\n')) throw new Error('CSV import did not write the canonical visit');
      await writeFile(directory, name, legacyCsv);
      await loadSessions(); renderMain();
      return name;
    }, legacyCsv);
    for (const locale of ['zh-TW', 'en']) {
      await choose(locale);
      const en = locale === 'en';
      const labels = en ? ['Initial Note', 'Daily Note', 'Progress Note', 'Discharge Note', 'Absent'] : ['初評紀錄', '每日紀錄', '進展紀錄', '結案紀錄', '缺席'];
      const options = ['baseline', 'treatment', 'assessment', 'post', 'absent'].map((key, index) => [key, labels[index]]);
      const readOptions = selector => page.locator(selector).evaluate(select => [...select.options].map(option => [option.value, option.text]));
      assert.deepEqual(await readOptions('#filter-visit'), [['', en ? 'All types' : '全部類型'], ...options]);
      await page.locator('#filter-visit').selectOption('assessment');
      assert.deepEqual(await page.locator('.sess .session-kind').allTextContents(), [labels[2]]);
      await legacyButton.click();
      assert.deepEqual(await readOptions('#s-visit'), options);
      assert.equal(await page.locator('#s-visit').inputValue(), 'assessment');
      assert.equal(await page.locator('#s-subj').inputValue(), '【20261110】\nSynthetic legacy follow-up note');
      await action('cancel-edit').click();
      await page.waitForSelector('#soapForm', { state: 'detached' });
      await action('clear-filters').click();
    }
    await legacyButton.click();
    await page.locator('#s-subj').fill('Edited legacy follow-up note');
    await action('save-session').click(); await legacyButton.waitFor();
    const savedCsv = await page.evaluate(async name => {
      const directory = await languageRoot.getDirectoryHandle(cur().ref);
      return (await (await directory.getFileHandle(name)).getFile()).text();
    }, legacyFilename);
    assert.match(savedCsv, /,\/visit,string,assessment\r\n/);
    assert.match(savedCsv, /,\/subjective,string,Edited legacy follow-up note\r\n/);
    console.log('PASS: Both visit dropdowns list the five ordered types in both languages; legacy CSV imports and reloads as a filterable, editable Progress Note and saves the canonical key');

    for (const locale of ['en', 'zh-TW']) {
      await choose(locale);
      for (const width of [320, 360, 768, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${locale} at ${width}px`);
      }
      await page.screenshot({ path: path.join(output, `language-${locale}.png`), fullPage: true });
    }
    await page.evaluate(async () => {
      store = localStore();
      await store.saveClient({ id: 'language-browser-client', name: 'Synthetic browser client', ref: 'TEST-BROWSER-REMINDER', plan: newClientPlan(), trainingPlan: clone(TRAIN) });
      await store.saveSession('language-browser-client', { id: 'language-browser-session', date: '2026-11-12', visit: 'followup', num: 1, sym: [], assess: {}, training: {}, subjective: 'Synthetic browser reminder record' });
      store = localStore();
      await finishBoot();
    });
    assert.equal(await page.evaluate(async () => (await store.listSessions('language-browser-client'))[0].visit), 'assessment');
    for (const locale of ['zh-TW', 'en']) {
      await choose(locale);
      const en = locale === 'en';
      await page.evaluate(() => { localStorage.removeItem(BACKUP_STATUS_KEY); renderMain(); });
      await page.waitForSelector('#backupReminder');
      assert.equal(await page.locator('#backupReminder p').innerText(), en ? "Records are kept in this browser's storage and are deleted if browser data is cleared. No full backup has been saved yet. Download a backup file." : '病歷暫存在此瀏覽器，清除瀏覽器資料會一併刪除。尚未另存完整備份，請下載一份備份檔。');
      if (en) await checkEnglish('#backupReminder');
      await page.evaluate(() => { updateDeviceBackupStatus({ startedAt: new Date(Date.now() - 15 * BACKUP_DAY).toISOString() }); renderMain(); });
      assert.equal(await page.locator('#backupReminder p').innerText(), en ? "Records are kept in this browser's storage and are deleted if browser data is cleared. The last full backup is more than 14 days old. Download a new backup file." : '病歷暫存在此瀏覽器，清除瀏覽器資料會一併刪除。上次完整備份已超過 14 天，請再下載一份備份檔。');
      if (en) await checkEnglish('#backupReminder');
    }
    console.log('PASS: Folder reminders name the record folder and browser-storage reminders explain data clearing, with both backup states bilingual');
    assert.deepEqual(errors, []);
    console.log('PASS: Both languages fit 320/360/768/1280px without browser errors');

    const blocked = await browser.newContext();
    await blocked.route('https://fonts.googleapis.com/**', route => route.fulfill({ contentType: 'text/css', body: '' }));
    await blocked.addInitScript(() => { Storage.prototype.setItem = () => { throw new DOMException('Blocked', 'SecurityError'); }; });
    const blockedPage = await blocked.newPage();
    await blockedPage.goto(url); await blockedPage.waitForSelector('html[data-ready="true"]', { state: 'attached' });
    await blockedPage.locator('#languageSelect').selectOption('en');
    assert.equal(await blockedPage.locator('html').getAttribute('lang'), 'en');
    assert.doesNotMatch(await blockedPage.locator('.failure-message').innerText(), /\p{Script=Han}/u);
    await blockedPage.locator('#clientSearch').fill('no matching patient');
    assert.equal(await blockedPage.locator('#clientSearchPopup').isVisible(), true);
    assert.doesNotMatch(await blockedPage.locator('#clientSearchPopup').innerText(), /\p{Script=Han}/u);
    await blockedPage.keyboard.press('Escape');
    assert.equal(await blockedPage.locator('#clientSearchPopup').isHidden(), true);
    await blocked.close();
    console.log('PASS: Language switching and patient search work when browser preference storage is blocked');
  } finally {
    await browser.close(); await new Promise(resolve => server.close(resolve));
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
