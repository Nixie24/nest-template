/**
 * 廿肆开发模板的 ESLint 配置。
 *
 * 风格与 nest 仓库一致：4 空格、双引号、保留分号、stroustrup。
 * 格式化交给 ESLint，不单独用 prettier / dprint。
 */

import path from "node:path";
import antfu from "@antfu/eslint-config";

/*
 * 不在 tsconfig 里的文件（eslint.config.ts、scripts/*.mjs）走默认项目，
 * 否则 projectService 解析失败。
 */
const allowDefaultProject = [
    "eslint.config.ts",
    "scripts/*.mjs",
];

const tsconfigRootDir = path.resolve(import.meta.dirname);

export default antfu(
    {
        formatters: {
            css: "prettier",
            markdown: "prettier",
        },

        stylistic: {
            /*
             * 基础风格：
             *
             * - 4 空格
             * - 双引号
             * - 保留分号
             * - else/catch 独立换行
             */
            indent: 4,
            quotes: "double",
            semi: true,
            braceStyle: "stroustrup",

            overrides: {
                // ---- 引号 / 分号 / 括号 ----

                "style/quote-props": ["warn", "as-needed"],
                "style/jsx-quotes": ["warn", "prefer-double"],
                "style/template-curly-spacing": ["warn", "never"],

                "style/object-curly-spacing": ["warn", "always"],
                "style/array-bracket-spacing": ["warn", "never"],
                "style/computed-property-spacing": ["warn", "never"],

                // ---- 逗号 ----

                "style/comma-spacing": [
                    "warn",
                    {
                        before: false,
                        after: true,
                    },
                ],

                "style/comma-dangle": [
                    "warn",
                    {
                        arrays: "always-multiline",
                        objects: "always-multiline",
                        imports: "always-multiline",
                        exports: "always-multiline",
                        functions: "always-multiline",
                        generics: "always-multiline",
                        tuples: "always-multiline",
                        enums: "always-multiline",
                    },
                ],

                // ---- 分号 ----

                "style/member-delimiter-style": [
                    "warn",
                    {
                        multiline: {
                            delimiter: "semi",
                            requireLast: true,
                        },
                        singleline: {
                            delimiter: "semi",
                            requireLast: false,
                        },
                        multilineDetection: "brackets",
                    },
                ],

                // ---- 换行 ----

                "style/function-paren-newline": ["warn", "consistent"],
                "style/object-curly-newline": [
                    "warn",
                    {
                        ObjectExpression: {
                            multiline: true,
                            consistent: true,
                        },
                        ObjectPattern: {
                            multiline: true,
                            consistent: true,
                        },
                        ImportDeclaration: {
                            multiline: true,
                            consistent: true,
                        },
                        ExportDeclaration: {
                            multiline: true,
                            consistent: true,
                        },
                    },
                ],
                "style/object-property-newline": [
                    "warn",
                    {
                        allowAllPropertiesOnSameLine: true,
                    },
                ],
                "style/array-bracket-newline": ["warn", "consistent"],
                "style/array-element-newline": ["warn", "consistent"],
                "style/implicit-arrow-linebreak": ["warn", "beside"],
                "style/nonblock-statement-body-position": ["warn", "below"],
                "style/operator-linebreak": [
                    "warn",
                    "before",
                    {
                        overrides: {
                            "=": "after",
                        },
                    },
                ],
                "style/multiline-ternary": ["warn", "always-multiline"],

                // ---- 点位置 / 箭头 ----

                "style/dot-location": ["warn", "property"],
                "style/arrow-parens": ["warn", "as-needed"],
                "style/space-before-function-paren": [
                    "warn",
                    {
                        anonymous: "never",
                        named: "never",
                        asyncArrow: "always",
                    },
                ],

                // ---- 空行 / 尾随空格 ----

                "style/no-multiple-empty-lines": [
                    "warn",
                    {
                        max: 1,
                        maxBOF: 0,
                        maxEOF: 0,
                    },
                ],
                "style/no-trailing-spaces": "warn",
                "style/eol-last": ["warn", "always"],

                // ---- 冗余 ----

                "style/no-extra-parens": "warn",
            },
        },

        typescript: {
            tsconfigPath: "tsconfig.json",

            /*
             * 类型感知的 parser 配置是合并写入的，allowDefaultProject
             * 必须在这里补齐，否则 eslint.config.ts 自身无法解析。
             */
            parserOptions: {
                projectService: {
                    allowDefaultProject,
                    defaultProject: "tsconfig.json",
                },
                tsconfigRootDir,
            },
            overrides: {
                // ---- 类型定义 ----

                "ts/consistent-type-definitions": ["warn", "interface"],
                "ts/consistent-type-imports": [
                    "warn",
                    {
                        prefer: "type-imports",
                        fixStyle: "separate-type-imports",
                        disallowTypeAnnotations: false,
                    },
                ],
                "ts/consistent-type-assertions": [
                    "warn",
                    {
                        assertionStyle: "as",
                    },
                ],

                // ---- 类型排序 ----

                "perfectionist/sort-interfaces": "off",
                "perfectionist/sort-object-types": "off",
                "perfectionist/sort-union-types": "off",
                "perfectionist/sort-intersection-types": "off",
                "perfectionist/sort-classes": "off",
                "perfectionist/sort-objects": "off",
                "perfectionist/sort-enums": [
                    "warn",
                    {
                        type: "alphabetical",
                    },
                ],

                // ---- 命名 ----

                "ts/naming-convention": [
                    "warn",
                    {
                        selector: "default",
                        format: ["camelCase", "PascalCase"],
                        leadingUnderscore: "allow",
                    },
                    {
                        selector: "property",
                        format: null,
                    },
                    {
                        selector: "method",
                        format: null,
                    },
                    {
                        selector: "variable",
                        format: ["camelCase", "PascalCase", "UPPER_CASE"],
                        leadingUnderscore: "allow",
                    },
                    {
                        selector: "function",
                        format: ["camelCase", "PascalCase"],
                    },
                    {
                        selector: "typeLike",
                        format: ["PascalCase"],
                    },
                    {
                        selector: "typeParameter",
                        format: ["PascalCase"],
                    },
                    {
                        selector: "enumMember",
                        format: ["camelCase", "PascalCase"],
                    },
                ],

                "ts/no-redeclare": "warn",
            },

            /*
             * 类型感知规则必须写在这里。写在 overrides 里时，
             * 它们会落到没有 ignores 保护的规则块上，
             * markdown 代码块（虚拟 .ts 文件）没有类型信息，直接崩溃。
             */
            overridesTypeAware: {
                "ts/no-unnecessary-type-assertion": "warn",
                "ts/non-nullable-type-assertion-style": "warn",
                "ts/no-floating-promises": "warn",
                "ts/no-misused-promises": "warn",
                "ts/promise-function-async": "off",
                "ts/switch-exhaustiveness-check": "off",
            },
        },

        jsonc: {
            overrides: {
                "jsonc/indent": ["warn", 4],
                "jsonc/quotes": ["warn", "double"],
                "jsonc/comma-style": ["warn", "last"],
                "jsonc/no-comments": "warn",
                "jsonc/sort-keys": "warn",
            },
        },

        yaml: {
            overrides: {
                "yaml/indent": ["warn", 2],
                "yaml/quotes": [
                    "warn",
                    { prefer: "double" },
                ],
            },
        },

        toml: {
            overrides: {
                "toml/indent": ["warn", 2],
                "toml/quoted-keys": [
                    "warn",
                    { prefer: "as-needed" },
                ],
            },
        },

        /*
         * 测试用 node:test，不用 vitest。
         */
        test: {
            overrides: {
                "test/consistent-test-it": [
                    "error",
                    {
                        fn: "test",
                        withinDescribe: "test",
                    },
                ],
                "test/no-import-node-test": "off",
            },
        },

        jsdoc: true,

        imports: {
            overrides: {
                "import/no-duplicates": "off",
                "import/consistent-type-specifier-style": "off",
                "import/newline-after-import": "warn",
                "import/first": "warn",
                "perfectionist/sort-imports": "warn",
                "perfectionist/sort-named-exports": "warn",
            },
        },
    },
    {
        files: ["**/*.{js,jsx,ts,tsx,cjs,mjs,cts,mts}"],

        rules: {
            // ---- antfu ----

            "antfu/consistent-list-newline": "off",
            "antfu/consistent-chaining": "warn",
            "antfu/if-newline": "warn",
            "antfu/top-level-function": "warn",

            // ---- 函数 / 对象 ----

            "prefer-arrow-callback": "warn",
            "arrow-body-style": ["warn", "as-needed"],
            "object-shorthand": "warn",
            "func-style": "off",

            // ---- 变量声明 ----

            "one-var": ["warn", "never"],
            "one-var-declaration-per-line": ["warn", "always"],
            "prefer-const": "warn",
            "no-var": "warn",

            // ---- 命名 ----

            camelcase: "warn",
            "new-cap": "warn",
            "no-underscore-dangle": "off",
            "no-shadow": "warn",

            // ---- 未使用 / 重复 ----

            "no-unused-vars": [
                "warn",
                {
                    varsIgnorePattern: "^_",
                    argsIgnorePattern: "^_",
                    caughtErrorsIgnorePattern: "^_",
                },
            ],
            "unused-imports/no-unused-imports": "warn",
            "no-redeclare": "warn",
            "no-dupe-args": "warn",
            "no-dupe-class-members": "warn",
            "no-dupe-else-if": "warn",
            "no-dupe-keys": "warn",
            "no-duplicate-case": "warn",
            "no-duplicate-imports": [
                "warn",
                { allowSeparateTypeImports: true },
            ],

            // ---- 三元 ----

            "no-nested-ternary": "warn",

            // ---- catch ----

            "unicorn/prefer-optional-catch-binding": "warn",

            // ---- 字符串 ----

            "prefer-template": "warn",
            "unicorn/prefer-string-raw": "warn",
            "unicorn/prefer-string-replace-all": "warn",
            "unicorn/prefer-string-slice": "warn",

            // ---- 数组 ----

            "unicorn/prefer-includes": "warn",
            "unicorn/no-array-reduce": "warn",
            "unicorn/no-array-push-push": "warn",
            "unicorn/no-array-reverse": "warn",
            "unicorn/prefer-array-find": "warn",
            "unicorn/prefer-array-flat": "warn",
            "unicorn/prefer-array-flat-map": "warn",
            "unicorn/prefer-array-index-of": "warn",
            "unicorn/prefer-array-some": "warn",
            "unicorn/prefer-set-has": "warn",

            // ---- 循环 ----

            "unicorn/no-for-loop": "warn",

            // ---- Promise / async ----

            "no-async-promise-executor": "warn",
            "no-promise-executor-return": "warn",
            "prefer-promise-reject-errors": "warn",
            "require-await": "warn",
            "unicorn/no-unnecessary-await": "warn",

            // ---- 错误 ----

            "no-throw-literal": "warn",
            "unicorn/throw-new-error": "warn",

            // ---- 正则 ----

            "regexp/no-useless-flag": "warn",
            "regexp/no-useless-quantifier": "warn",
            "regexp/prefer-character-class": "warn",
            "regexp/prefer-d": "warn",
            "regexp/prefer-plus-quantifier": "warn",
            "regexp/prefer-question-quantifier": "warn",
            "regexp/prefer-regexp-exec": "warn",
            "regexp/prefer-regexp-test": "warn",
            "regexp/prefer-w": "warn",
            "regexp/require-unicode-regexp": "off",

            // ---- Unicode ----

            "no-irregular-whitespace": "warn",
            "no-misleading-character-class": "warn",
            "no-control-regex": "warn",

            // ---- 注释 ----

            "eslint-comments/disable-enable-pair": "warn",
            "eslint-comments/no-unlimited-disable": "warn",
            "eslint-comments/no-unused-disable": "warn",
            "no-warning-comments": "warn",

            // ---- unicorn 其余 ----

            "unicorn/consistent-destructuring": "warn",
            "unicorn/consistent-function-scoping": "warn",
            "unicorn/explicit-length-check": "warn",
            "unicorn/no-lonely-if": "warn",
            "unicorn/no-useless-undefined": "warn",
            "unicorn/no-negated-condition": "warn",
            "unicorn/prefer-default-parameters": "warn",
            "unicorn/prefer-logical-operator-over-ternary": "warn",
            "unicorn/prefer-number-properties": "warn",
            "unicorn/prefer-structured-clone": "warn",
        },
    },
    {
        files: ["**/*.d.ts"],
        rules: {
            // .d.ts 里每个 declare module 都要各自 import 一次，属误报。
            "no-duplicate-imports": "off",
        },
    },
);
