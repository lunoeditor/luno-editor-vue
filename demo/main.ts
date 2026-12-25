import 'luno-editor/style.css';
import 'luno-editor-theme/all.css';
import { createApp } from 'vue';
import logo from '../assets/logo.svg';
import App from './App.vue';
import './demo.css';

document.querySelector<HTMLLinkElement>('link[rel="icon"]')!.href = logo;

createApp(App).mount('#root');
