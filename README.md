<p align="center">
  <img src="assets/logo.svg" width="112" alt="Luno Editor logo">
</p>

<h1 align="center">Luno Editor for Vue</h1>

<p align="center">
  <strong>A complete rich text editor in one Vue component.</strong><br>
  v-model support and a composable for your own controls.
</p>

<p align="center">
  <a href="https://github.com/lunoeditor/luno-editor-vue/actions/workflows/ci.yml"><img src="https://github.com/lunoeditor/luno-editor-vue/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/luno-editor-vue"><img src="https://img.shields.io/npm/v/luno-editor-vue.svg" alt="npm version"></a>
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT license">
  <img src="https://img.shields.io/badge/Vue-3.4%2B-42b883.svg" alt="Vue">
</p>

<p align="center">
  <a href="https://lunoeditor.github.io/luno-editor/"><strong>Live demo</strong></a> ·
  <a href="./CHANGELOG.md">Changelog</a> ·
  <a href="./CONTRIBUTING.md">Contributing</a> ·
  <a href="./SECURITY.md">Security</a>
</p>

---

<p align="center">
  <img src="assets/screenshots/demo.png" width="860" alt="The Vue demo with a theme picker above the editor">
</p>

## Install

```bash
npm install luno-editor-vue luno-editor vue
```

Add `luno-editor-theme` for [ten ready-made themes](https://github.com/lunoeditor/luno-editor-theme).

> Requires **Vue 3.4** or newer.

## Quick start

```vue
<script setup lang="ts">
import 'luno-editor/style.css';
import 'luno-editor-theme/midnight.css';
import { LunoEditor } from 'luno-editor-vue';
import { ref } from 'vue';

const html = ref('<p>Hello, Luno!</p>');
</script>

<template>
  <LunoEditor v-model="html" theme="midnight" />
</template>
```

For an uncontrolled editor, pass `default-value` instead of `v-model`.

## Props

Every [`LunoEditor` option](https://github.com/lunoeditor/luno-editor#options) except `data` is a prop, plus:

| Prop | Type | Description |
| --- | --- | --- |
| `v-model` | `string` | HTML content. **Reactive.** |
| `default-value` | `string` | Initial HTML. |
| `read-only` | `boolean` | **Reactive.** |
| `theme` | `string` | **Reactive.** |
| `@change` | `(html, editor)` | Emitted after each edit. |
| `@ready` | `(editor)` | Gives you the editor instance. |
| `class`, `style` | | Applied to the wrapper element. |

Other options, such as `type`, `language` and `toolbar`, are read once when the editor is created. Change the `:key` to apply new ones:

```vue
<LunoEditor :key="language" :language="language" />
```

## Build your own controls

`useLunoEditor()` exposes editor state as reactive reads.

```vue
<script setup lang="ts">
import { LunoEditor, useLunoEditor } from 'luno-editor-vue';

const luno = useLunoEditor();
</script>

<template>
  <button :aria-pressed="luno.isActive('bold')" @mousedown.prevent @click="luno.execute('bold')">Bold</button>
  <span>{{ luno.stats().words }} words</span>

  <LunoEditor :toolbar="false" @ready="luno.attach" />
</template>
```

| Member | Description |
| --- | --- |
| `attach` | Pass to `@ready`. |
| `editor` | A ref holding the editor instance. |
| `isActive(name, value?)` | Whether a format applies at the cursor. |
| `stats()` | `{ words, characters }` |
| `execute(name, ...args)` | Runs a command. |

## Development and demo

The demo and tests use the other two repositories from sibling folders.

```bash
git clone https://github.com/lunoeditor/luno-editor
git clone https://github.com/lunoeditor/luno-editor-theme
git clone https://github.com/lunoeditor/luno-editor-vue

cd luno-editor && npm install && npm run build && cd ..
cd luno-editor-theme && npm install && npm run build && cd ..
cd luno-editor-vue && npm install && npm run dev
```

Then open `http://localhost:5175`.

![The demo with the Midnight theme](assets/screenshots/demo-dark.png)

Releasing: bump `version` in `package.json`, then publish a GitHub release. The `Publish to npm` workflow uses [npm trusted publishing](https://docs.npmjs.com/trusted-publishers), so no token is stored. Add this repository and `publish.yml` as a trusted publisher in the package settings on npm, and allow `npm publish`.

## Notes

- A component ref also exposes `editor`.
- On the server the component renders an empty wrapper; the editor is created in the browser.

## Family

| Package | Purpose |
| --- | --- |
| [luno-editor](https://github.com/lunoeditor/luno-editor) | The editor |
| [luno-editor-theme](https://github.com/lunoeditor/luno-editor-theme) | Ten themes |
| [luno-editor-solid](https://github.com/lunoeditor/luno-editor-solid) | Solid 2 bindings |
| [luno-editor-react](https://github.com/lunoeditor/luno-editor-react) | React bindings |
| **luno-editor-vue** | Vue 3 bindings |
| [luno-editor-svelte](https://github.com/lunoeditor/luno-editor-svelte) | Svelte 5 bindings |

## License

[MIT](./LICENSE)
