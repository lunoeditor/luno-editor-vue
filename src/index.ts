import { LunoEditor as CoreEditor, type CommandName, type LunoOptions } from 'luno-editor';
import { defineComponent, h, onBeforeUnmount, onMounted, ref, shallowRef, watch, type PropType } from 'vue';

export type { CoreEditor };

const option = <T>(type: unknown) => ({ type: type as PropType<T>, default: undefined });

/**
 * `v-model`, `read-only` and `theme` are reactive. The other options are read once,
 * when the editor is created; change the `:key` to apply new ones.
 */
export const LunoEditor = defineComponent({
  name: 'LunoEditor',
  props: {
    /** HTML content, for `v-model`. */
    modelValue: option<string>(String),
    /** Initial content of an uncontrolled editor. */
    defaultValue: option<string>(String),
    // Vue turns an absent boolean prop into `false`, so each one defaults to `undefined`.
    readOnly: option<boolean>(Boolean),
    theme: option<string>(String),
    type: option<LunoOptions['type']>(String),
    toolbar: option<LunoOptions['toolbar']>([Array, Boolean]),
    language: option<LunoOptions['language']>(String),
    placeholder: option<string>(String),
    slashCommands: option<boolean>(Boolean),
    statusBar: option<boolean>(Boolean),
    mention: option<LunoOptions['mention']>(Object),
    upload: option<LunoOptions['upload']>(Function),
    maxUploadSize: option<number>(Number),
    autosave: option<LunoOptions['autosave']>(Object),
    plugins: option<LunoOptions['plugins']>(Array),
    /** Also reachable as `@error`. */
    onError: option<LunoOptions['onError']>(Function),
  },
  emits: {
    'update:modelValue': (_html: string) => true,
    change: (_html: string, _editor: CoreEditor) => true,
    ready: (_editor: CoreEditor) => true,
  },
  setup(props, { emit, expose }) {
    const host = ref<HTMLDivElement>();
    // Shallow: a deep proxy would break the editor's internals.
    const editor = shallowRef<CoreEditor>();

    onMounted(() => {
      const { modelValue, defaultValue, ...rest } = props;
      const options = Object.fromEntries(Object.entries(rest).filter(([, value]) => value !== undefined)) as LunoOptions;
      editor.value = new CoreEditor(host.value!, {
        ...options,
        data: modelValue ?? defaultValue ?? '',
        onChange: (html, instance) => {
          emit('update:modelValue', html);
          emit('change', html, instance);
        },
      });
      emit('ready', editor.value);
    });

    watch(
      () => props.modelValue,
      (value) => {
        const current = editor.value;
        // The equality check breaks the emit -> v-model -> setData loop.
        if (current && value !== undefined && value !== current.getData()) current.setData(value, { silent: true });
      },
    );
    watch(
      () => !!props.readOnly,
      (readOnly) => {
        if (editor.value && editor.value.isReadOnly !== readOnly) editor.value.setReadOnly(readOnly);
      },
    );
    watch(
      () => props.theme,
      (theme) => editor.value?.setTheme(theme ?? null),
    );

    onBeforeUnmount(() => {
      editor.value?.destroy();
      editor.value = undefined;
    });

    expose({ editor });
    return () => h('div', { ref: host });
  },
});

/** Editor state for building your own controls. Pass `attach` to `<LunoEditor @ready>`. */
export function useLunoEditor() {
  const editor = shallowRef<CoreEditor>();
  const version = ref(0);

  const attach = (instance: CoreEditor) => {
    editor.value = instance;
    instance.on('update', () => version.value++);
    instance.on('destroy', () => {
      if (editor.value === instance) editor.value = undefined;
    });
  };

  /** Reading through this re-runs the caller after every editor transaction. */
  const track = <T>(read: (editor: CoreEditor) => T, fallback: T): T => {
    void version.value;
    return editor.value ? read(editor.value) : fallback;
  };

  return {
    editor,
    attach,
    isActive: (name: string, value?: unknown) => track((e) => e.isActive(name, value), false),
    stats: () => track((e) => e.getStats(), { words: 0, characters: 0 }),
    execute: (name: CommandName | (string & {}), ...args: unknown[]) => editor.value?.execute(name, ...args) ?? false,
  };
}
