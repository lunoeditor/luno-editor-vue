import { describe, expect, it } from 'vitest';
import { createApp, h, nextTick, reactive, ref } from 'vue';
import { LunoEditor, useLunoEditor, type CoreEditor } from '../src';

describe('<LunoEditor>', () => {
  it('syncs props both ways and destroys the editor on unmount', async () => {
    const props = reactive({ readOnly: false, theme: 'paper' });
    const value = ref('<p>one</p>');
    const changes: string[] = [];
    let api!: ReturnType<typeof useLunoEditor>;
    let core!: CoreEditor;
    let destroyed = false;

    const host = document.body.appendChild(document.createElement('div'));
    const app = createApp({
      setup() {
        api = useLunoEditor();
        return () =>
          h(LunoEditor, {
            ...props,
            class: 'mine',
            modelValue: value.value,
            'onUpdate:modelValue': (html: string) => (value.value = html),
            onChange: (html: string) => changes.push(html),
            onReady: (editor: CoreEditor) => {
              core = editor;
              api.attach(editor);
              editor.on('destroy', () => (destroyed = true));
            },
          });
      },
    });
    app.mount(host);
    await nextTick();
    expect(core.getData()).toBe('<p>one</p>');
    expect(core.element.getAttribute('data-luno-theme')).toBe('paper');
    expect(host.querySelector('.mine .luno')).not.toBeNull();
    // Absent boolean props must keep the editor's own defaults.
    expect(host.querySelector('.luno-statusbar')).not.toBeNull();

    value.value = '<p>two</p>';
    await nextTick();
    expect(core.getData()).toBe('<p>two</p>');
    expect(changes).toEqual([]);

    api.execute('selectAll');
    api.execute('bold');
    await nextTick();
    expect(value.value).toBe('<p><strong>two</strong></p>');
    expect(changes).toEqual(['<p><strong>two</strong></p>']);
    expect(api.isActive('bold')).toBe(true);
    expect(api.stats().words).toBe(1);

    props.readOnly = true;
    props.theme = 'nord';
    await nextTick();
    expect(core.isReadOnly).toBe(true);
    expect(core.element.getAttribute('data-luno-theme')).toBe('nord');

    app.unmount();
    expect(destroyed).toBe(true);
    expect(api.editor.value).toBeUndefined();
    host.remove();
  });
});
