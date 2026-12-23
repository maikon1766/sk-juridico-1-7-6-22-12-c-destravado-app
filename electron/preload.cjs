// ⚖️ 19/12-A: conta para o jurídico (e para as ferramentas dentro dele: Mini Jurídico, Caça-Bug, Meu Chat,
// Laboratório…) que ele está no PC e onde estão o terminal e a ponte que o programa ligou.
const { contextBridge, ipcRenderer } = require('electron');
const arg = (n) => { const a = process.argv.find((x) => x.startsWith('--' + n + '=')); return a ? a.slice(n.length + 3) : ''; };
const portas = (arg('minisk-portas') || '0,0,0').split(',').map(Number);
try {
  contextBridge.exposeInMainWorld('miniskPC', {
    codigo: arg('minisk-codigo'), pasta: arg('minisk-pasta'), so: process.platform,
    portas: { app: portas[0], terminal: portas[1], ponte: portas[2] },
    abrirPasta: (p) => ipcRenderer.invoke('abrir-pasta', p),
    ligarOllama: () => ipcRenderer.invoke('ligar-ollama'),
  });
} catch (e) {}
