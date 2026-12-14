import {fixupPluginRules} from '@eslint/compat'
import {defineConfig, globalIgnores} from 'eslint/config'
import customElements from 'eslint-plugin-custom-elements'
import github from 'eslint-plugin-github'

const {browser, recommended, typescript} = github.getFlatConfigs()

export default defineConfig(
  globalIgnores(['**/dist/', '**/.*', 'eslint.config.js']),
  {
    files: ['**/*.{js,ts}'],
    extends: [recommended, browser],
    languageOptions: {
      ecmaVersion: 2021,
      globals: {CustomElementElement: 'readonly'},
    },
    plugins: {'custom-elements': fixupPluginRules(customElements)},
    rules: {
      ...customElements.configs.recommended.rules,
      'custom-elements/file-name-matches-element': ['error', {suffix: 'Element'}],
      'custom-elements/tag-name-matches-class': ['error', {suffix: 'Element'}],
    },
  },
  {files: ['**/*.ts'], extends: [typescript]},
)
