# 廿肆开发模板

廿肆新建项目的起点。工具链和约定取自个人站点仓库 `nest`，去掉业务部分，只保留骨架。

## 复制

```bash
cp -r nest-template my-project && cd my-project
rm -rf .git node_modules pnpm-lock.yaml
pnpm install
```

然后改这几处：

- `package.json` 的 `name` / `description`
- `commitfmt.toml` 的 `scope-enum`
- 删掉 `src/index.ts` 和 `test/index.test.ts` 的示例
- 模板自带一个空的 `git init` 仓库，用于本地验证 hook；发布前按需重置

## 包含什么

| 文件                       | 作用                                                               |
| -------------------------- | ------------------------------------------------------------------ |
| `package.json`             | pnpm 脚本：`build` / `typecheck` / `lint` / `test` / `commit:lint` |
| `eslint.config.ts`         | `@antfu/eslint-config` 10，带 nest 的完整 overrides                |
| `tsconfig.json`            | ES2022、bundler、strict、禁止隐式任何、Node 原生跑 TS              |
| `tsconfig.utils.json`      | 只给根目录的 `*.config.ts` 用                                      |
| `pnpm-workspace.yaml`      | pnpm 12 的安全策略（安装年龄、禁止降级）                           |
| `commitfmt.toml`           | 提交信息格式：`type(scope): description`（不带句号）               |
| `.githooks/`               | `pre-commit` 跑 eslint，`commit-msg` 跑 commitfmt                  |
| `.github/workflows/ci.yml` | PR / main 上跑 lint、typecheck、test                               |
| `.vscode/settings.json`    | 保存时 `eslint --fix`，不用 prettier 当格式化器                    |
| `.nvmrc`                   | Node 版本，CI 通过 `node-version-file` 读取                        |

## 命令

```bash
export PATH="$HOME/.local/share/pnpm/bin:$PATH"
pnpm install
pnpm lint       # eslint .
pnpm typecheck  # tsc --noEmit
pnpm test       # node --test（直接跑 .ts，不需要构建）
```

`build` 目前就是 `tsc --noEmit`，类型检查即构建，防止删掉这一步。真要出产物时换成自己的构建命令。

## 约定

- **lint 必须零告警**。能由 lint 定死的形式，不留第二种写法；改配置迁就代码不算解决办法。
- 不用 prettier / dprint 当格式化器，格式化全部走 ESLint（`eslint.format.enable`）。需要格式化的非 JS 文件用 `formatters` 里的 prettier 插件。
- 代码风格：4 空格、双引号、保留分号、`else`/`catch` 独立换行。
- 注释不用 `==========`、`--------------` 这类装饰分隔符。
- 测试直接跑 TypeScript：`node --test` + `rewriteRelativeImportExtensions`，相对导入写 `../src/index.ts`。
- 提交信息由 commitfmt 校验，手动检查：`pnpm run commit:lint < msg.txt`。

## 没有包含什么

- 没有 monorepo `packages/*`。需要时加 `pnpm-workspace.yaml` 的 `packages:`，并把根 `tsconfig.json` 改成 solution-style（`files: []` + `references`），别直接往 `include` 里塞子包路径。
- 没有 Vue / VitePress / Tailwind 规则。要加 Vue 时从 nest 的 `eslint.config.ts` 里把 `vue:` 块拷回来，并按需加 `eslint-plugin-vuejs-accessibility`；Tailwind 规则同理，记得给第二个配置块加 `files` 限定，否则 unicorn 规则会落到 JSON 上直接报错。
- 没有部署 workflow。

## 已验证 / 未验证

已验证：`pnpm install`、`pnpm lint`（0 error / 0 warning）、`pnpm typecheck`、`pnpm test`（1/1）在本机通过；`commit:lint` 对合法提交信息返回 0，对缺 type、非法 scope 返回 1。

未验证：GitHub Actions 上的 CI 未实际跑过；git hook 只验证了脚本存在，没有在真实提交里触发过（`prepare` 会设置 `core.hooksPath`，需要仓库已 `git init`）。
