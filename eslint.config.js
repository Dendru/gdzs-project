import pluginVue from 'eslint-plugin-vue'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'

export default defineConfigWithVueTs(
  {
    name: 'gdzs/ignores',
    ignores: ['dist/**', 'node_modules/**']
  },
  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,
  {
    name: 'gdzs/rules',
    rules: {
      'vue/multi-word-component-names': 'off'
    }
  }
)
