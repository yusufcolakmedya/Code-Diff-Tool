
require(['vs/editor/editor.main'], function () {


    monaco.editor.defineTheme('glass-dark', {
        base: 'vs-dark',
        inherit: true,
        rules: [],
        colors: {
            'editor.background': '#1e1e1e00',
            'editor.lineHighlightBackground': '#ffffff0a'
        }
    });


    const container = document.getElementById('monaco-container');
    container.innerHTML = '';
    const diffEditor = monaco.editor.createDiffEditor(container, {
        theme: 'vs-dark',
        originalEditable: true,
        automaticLayout: true,
        renderSideBySide: true,
        bg: 'transparent',
        quickSuggestions: false,
        suggestOnTriggerCharacters: false
    });


    const originalModel = monaco.editor.createModel('', 'text/plain');
    const modifiedModel = monaco.editor.createModel('', 'text/plain');

    diffEditor.setModel({
        original: originalModel,
        modified: modifiedModel
    });


    const formatBtn = document.getElementById('format-btn');
    const clearBtn = document.getElementById('clear-btn');
    const languageSelect = document.getElementById('language-select');
    const viewToggleBtn = document.getElementById('view-toggle-btn');
    const whitespaceBtn = document.getElementById('whitespace-btn');


    const copyOriginalBtn = document.getElementById('copy-original-btn');
    const copyModifiedBtn = document.getElementById('copy-modified-btn');

    function copyText(model, btn) {
        const text = model.getValue();
        navigator.clipboard.writeText(text).then(() => {
            const originalHtml = btn.innerHTML;


            btn.classList.add('copied');


            const t = translations[currentLang];
            btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> ${t.copied}`;

            setTimeout(() => {
                btn.classList.remove('copied');

                btn.innerHTML = originalHtml;
                updateLanguage();
            }, 1400);
        });
    }

    if (copyOriginalBtn) {
        copyOriginalBtn.addEventListener('click', () => copyText(originalModel, copyOriginalBtn));
    }

    if (copyModifiedBtn) {
        copyModifiedBtn.addEventListener('click', () => copyText(modifiedModel, copyModifiedBtn));
    }


    let isSideBySide = true;
    let ignoreWhitespace = false;
    let currentStats = null;




    const paneControls = document.getElementById('pane-controls');

    if (viewToggleBtn) {
        viewToggleBtn.addEventListener('click', () => {
            isSideBySide = !isSideBySide;
            diffEditor.updateOptions({
                renderSideBySide: isSideBySide
            });

            updateLanguage();


            if (paneControls) {
                paneControls.style.display = isSideBySide ? 'flex' : 'none';


                container.style.borderTopLeftRadius = isSideBySide ? '0' : '12px';
                container.style.borderTopRightRadius = isSideBySide ? '0' : '12px';
            }
        });
    }


    if (whitespaceBtn) {
        whitespaceBtn.addEventListener('click', () => {
            ignoreWhitespace = !ignoreWhitespace;
            diffEditor.updateOptions({
                ignoreTrimWhitespace: ignoreWhitespace
            });
            whitespaceBtn.classList.toggle('active', ignoreWhitespace);
            whitespaceBtn.style.background = ignoreWhitespace ? 'var(--primary)' : '';
            whitespaceBtn.style.color = ignoreWhitespace ? '#121212' : '';

        });
    }


    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            originalModel.setValue('');
            modifiedModel.setValue('');
        });
    }


    if (formatBtn) {
        formatBtn.addEventListener('click', () => {
            diffEditor.getOriginalEditor().getAction('editor.action.formatDocument').run();
            diffEditor.getModifiedEditor().getAction('editor.action.formatDocument').run();
        });
    }



    const diffStats = document.getElementById('diff-stats');

    function updateStatsDisplay() {
        if (!diffStats) return;
        const t = translations[currentLang];

        if (currentStats) {
            diffStats.innerHTML = `<span style="color:#28a745">+${currentStats.additions} ${t.lines}</span> | <span style="color:#d73a49">-${currentStats.deletions} ${t.lines}</span>  (${currentStats.blocks} ${t.blocks})`;
        } else {
            diffStats.textContent = t.waiting;
        }
    }

    diffEditor.onDidUpdateDiff(() => {
        const changes = diffEditor.getLineChanges();
        if (!changes) return;

        let additions = 0;
        let deletions = 0;

        changes.forEach(c => {
            const originalCount = c.originalEndLineNumber === 0 ? 0 : (c.originalEndLineNumber - c.originalStartLineNumber + 1);
            const modifiedCount = c.modifiedEndLineNumber === 0 ? 0 : (c.modifiedEndLineNumber - c.modifiedStartLineNumber + 1);

            if (originalCount > 0 && modifiedCount === 0) {
                deletions += originalCount;
            } else if (originalCount === 0 && modifiedCount > 0) {
                additions += modifiedCount;
            } else {
                deletions += originalCount;
                additions += modifiedCount;
            }
        });

        currentStats = {
            additions,
            deletions,
            blocks: changes.length
        };

        updateStatsDisplay();
    });


    window.addEventListener('resize', () => {
        diffEditor.layout();
    });


    const translations = {
        tr: {
            splitView: 'Görünüm: Yan Yana',
            inlineView: 'Görünüm: Tek Sütun',
            ignoreSpaces: 'Boşlukları Yoksay',
            format: 'Formatla',
            clear: 'Temizle',
            original: 'ORİJİNAL (Eski Kod)',
            modified: 'GÜNCEL (Yeni Kod)',
            copy: 'Kopyala',
            copied: 'Kopyalandı!',
            loading: 'Editör Yükleniyor...',
            waiting: 'Karşılaştırma bekleniyor...',
            added: 'Eklendi',
            deleted: 'Silindi',
            lines: 'satır',
            blocks: 'blok değişti',

            splitTitle: 'Kodları yan yana veya alt alta gösterir',
            spaceTitle: 'Boşluk ve girinti farklarını görmezden gelir',
            copyOriginalTitle: 'Orijinal Kodu Kopyala',
            copyModifiedTitle: 'Düzenlenmiş Kodu Kopyala',
            githubTitle: 'GitHub Deposu',
            donateTitle: 'Bağış Yap',
            appTitle: 'Kod Karşılaştırma Aracı',

            langBtn: 'Türkçe',
            donateBtn: 'Bağış',
            githubBtn: 'GitHub'
        },
        en: {
            splitView: 'View: Side by Side',
            inlineView: 'View: Inline',
            ignoreSpaces: 'Ignore Whitespace',
            format: 'Format',
            clear: 'Clear',
            original: 'ORIGINAL (Old Code)',
            modified: 'MODIFIED (New Code)',
            copy: 'Copy',
            copied: 'Copied!',
            loading: 'Loading Editor...',
            waiting: 'Waiting for changes...',
            added: 'Added',
            deleted: 'Deleted',
            lines: 'lines',
            blocks: 'blocks changed',

            splitTitle: 'Switch between Side-by-Side and Inline view',
            spaceTitle: 'Ignore indentation and whitespace changes',
            copyOriginalTitle: 'Copy Original Text',
            copyModifiedTitle: 'Copy Modified Text',
            githubTitle: 'GitHub Repository',
            donateTitle: 'Donate',
            appTitle: 'Code Diff Tool',

            langBtn: 'English',
            donateBtn: 'Donate',
            githubBtn: 'GitHub'
        }
    };

    let currentLang = localStorage.getItem('diff-tool-lang') || 'en';

    function updateLanguage() {
        const t = translations[currentLang];


        document.title = t.appTitle;


        if (viewToggleBtn) {
            viewToggleBtn.textContent = isSideBySide ? t.splitView : t.inlineView;
            viewToggleBtn.title = t.splitTitle;
        }
        if (whitespaceBtn) {
            whitespaceBtn.textContent = t.ignoreSpaces;
            whitespaceBtn.title = t.spaceTitle;
        }


        if (copyOriginalBtn) copyOriginalBtn.title = t.copyOriginalTitle;
        if (copyModifiedBtn) copyModifiedBtn.title = t.copyModifiedTitle;


        if (githubBtn) githubBtn.title = t.githubTitle;
        if (donateBtn) donateBtn.title = t.donateTitle;


        document.querySelectorAll('[data-key]').forEach(el => {
            const key = el.getAttribute('data-key');
            if (t[key]) el.textContent = t[key];
        });


        const langBtn = document.getElementById('lang-btn');
        if (langBtn) {

            langBtn.title = currentLang === 'tr' ? 'Dil: Türkçe (Değiştir)' : 'Language: English (Change)';
        }

        updateStatsDisplay();

    }


    const langBtn = document.getElementById('lang-btn');
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            currentLang = currentLang === 'tr' ? 'en' : 'tr';
            localStorage.setItem('diff-tool-lang', currentLang);
            updateLanguage();
        });
    }


    const githubBtn = document.getElementById('github-btn');
    const donateBtn = document.getElementById('donate-btn');

    if (githubBtn) {
        githubBtn.addEventListener('click', () => {
            if (window.electronAPI) {
            } else {
                window.open('https://github.com/yusufcolakmedya', '_blank');
            }
        });
    }

    if (donateBtn) {
        donateBtn.addEventListener('click', () => {
            window.open('https://buymeacoffee.com/yusufcolakmedya', '_blank');
        });
    }


    updateLanguage();



    originalModel.setValue('');
    modifiedModel.setValue('');

});
