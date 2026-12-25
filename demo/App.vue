<script setup lang="ts">
import { themes, type ThemeName } from 'luno-editor-theme';
import { computed, ref } from 'vue';
import { LunoEditor, useLunoEditor } from '../src';
import logo from '../assets/logo.svg';
import { people, sample } from './sample';

type EditorType = 'classic' | 'inline' | 'balloon';
type Language = 'vi' | 'en';

const theme = ref<ThemeName>('aurora');
const type = ref<EditorType>('classic');
const language = ref<Language>('en');
const readOnly = ref(false);
const html = ref(sample);
const output = ref<'html' | 'markdown'>('html');
const luno = useLunoEditor();

const dark = computed(() => themes.find((t) => t.name === theme.value)?.dark);
const code = computed(() => {
  const current = html.value;
  const editor = luno.editor.value;
  return output.value === 'html' || !editor ? current : editor.getMarkdown();
});

const mention = {
  feed: (query: string) => people.filter((p) => p.label.toLocaleLowerCase().startsWith(query.toLocaleLowerCase())),
};
const autosave = { save: (data: string) => localStorage.setItem('luno-demo', data) };
const swatch = ([a, b, c]: readonly [string, string, string]) => `conic-gradient(${a} 0 33%, ${b} 0 66%, ${c} 0)`;
</script>

<template>
  <main :class="['page', { dark }]">
    <header>
      <h1>
        <img :src="logo" width="32" height="32" alt="" />
        Luno Editor
      </h1>
      <p>An open-source rich text editor with ten themes and Vue bindings.</p>
    </header>

    <div class="themes" role="group" aria-label="Themes">
      <button
        v-for="item in themes"
        :key="item.name"
        type="button"
        class="theme"
        :aria-pressed="theme === item.name"
        :title="item.description"
        @click="theme = item.name"
      >
        <span class="dot" :style="{ background: swatch(item.swatch) }" />
        {{ item.label }}
      </button>
    </div>

    <div class="options">
      <label>
        Type
        <select v-model="type">
          <option value="classic">Classic</option>
          <option value="inline">Inline</option>
          <option value="balloon">Balloon</option>
        </select>
      </label>
      <label>
        Language
        <select v-model="language">
          <option value="en">English</option>
          <option value="vi">Tiếng Việt</option>
        </select>
      </label>
      <label>
        <input v-model="readOnly" type="checkbox" />
        Read-only
      </label>
      <span class="status">{{ luno.isActive('bold') ? 'Bold · ' : '' }}{{ luno.stats().words }} words</span>
    </div>

    <!-- `type` and `language` are creation options, so the key remounts the editor. -->
    <LunoEditor
      :key="`${type}-${language}`"
      v-model="html"
      class="host"
      :type="type"
      :language="language"
      :status-bar="true"
      :theme="theme"
      :read-only="readOnly"
      :mention="mention"
      :autosave="autosave"
      placeholder="Write something…"
      @ready="luno.attach"
    />

    <section class="output">
      <div class="tabs">
        <button type="button" :aria-pressed="output === 'html'" @click="output = 'html'">HTML</button>
        <button type="button" :aria-pressed="output === 'markdown'" @click="output = 'markdown'">Markdown</button>
      </div>
      <pre>{{ code }}</pre>
    </section>
  </main>
</template>
