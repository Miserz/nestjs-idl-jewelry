import eslint from '@eslint/js'
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended'
import globals from 'globals'
import tseslint from 'typescript-eslint'

// point this at your actual tsconfig file:
const PROJECT_PATH = './tsconfig.json'

export default tseslint.config(
	{
		ignores: ['eslint.config.mjs']
	},
	// Core ESLint recommended rules
	eslint.configs.recommended,
	// Type‑aware rules: no-unsafe-* etc.
	...tseslint.configs.recommendedTypeChecked,
	// Prettier integration
	eslintPluginPrettierRecommended,
	{
		// Tell ESLint to use the TS parser & feed it type info
		parser: '@typescript-eslint/parser',
		parserOptions: {
			project: PROJECT_PATH,
			tsconfigRootDir:
				import.meta.url && new URL('.', import.meta.url).pathname,
			sourceType: 'module' // or 'commonjs' if your code is CJS
		},
		languageOptions: {
			globals: {
				...globals.node,
				...globals.jest
			}
		},
		rules: {
			// now that ESLint can see your PrismaClient types,
			// this warning should go away—no need to disable “any”
			'@typescript-eslint/no-explicit-any': 'off',

			// keep these if you like
			'@typescript-eslint/no-floating-promises': 'warn',
			'@typescript-eslint/no-unsafe-argument': 'warn',
			'no-console': 0,
			'prettier/prettier': 0
		}
	}
)
