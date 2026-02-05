const { contextBridge, ipcRenderer } = require('electron');
const Diff = require('diff');

contextBridge.exposeInMainWorld('electronAPI', {
    diffChars: (one, other) => Diff.diffChars(one, other),
    diffLines: (one, other) => Diff.diffLines(one, other),
    diffJson: (one, other) => Diff.diffJson(one, other)
});
