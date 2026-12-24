import '@fontsource/im-fell-english/400.css';
import '@fontsource/im-fell-english/400-italic.css';
import '@fontsource/alegreya-sans/400.css';
import '@fontsource/alegreya-sans/400-italic.css';
import '@fontsource/alegreya-sans/700.css';
import './ui/style.css';
import { App } from './ui/app';

const app = new App();
declare global { interface Window { __ogygia: App } }
window.__ogygia = app;
app.start().catch((e) => { console.error(e); document.getElementById('app')!.innerHTML = '<section class="panel" id="panel"><h1>The tide is out</h1><p>This page draws in 3D with WebGL 2, and could not start. Try another browser, or turn on hardware graphics.</p></section>'; document.getElementById('veil')!.classList.remove('on'); });
