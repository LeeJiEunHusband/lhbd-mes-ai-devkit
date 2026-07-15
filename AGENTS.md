# 蓝海博达 MES 前端开发协作规则

本文件是项目级 AI/开发者协作入口。后续在本仓库进行页面开发、接口联调、样式调整前，优先阅读本文件，再阅读当前任务相关代码。

## 文件定位

- 本文件用于沉淀本项目中会反复影响开发效率或代码质量的稳定规则。
- 本文件不是一次性需求记录，也不是页面实现计划。
- 本文件是活文档，随着接口联调、页面开发和团队协作持续更新。

## 维护规则

- 只有重复出现、会影响后续开发判断的问题才写入本文件。
- 一次性页面需求、临时字段叫法、未经验证的猜测不要写入本文件。
- 已被代码、工具或更稳定约定替代的旧规则要及时删除或改写。
- 新增规则要写清楚适用范围，不要写成没有边界的全局绝对规则。
- 如果开发过程中发现可复用经验，先判断它是否会影响后续多个页面或多次联调，再决定是否沉淀。

## 开发前必读

开始具体任务前，按顺序阅读：

1. `AGENTS.md`
2. 定位已接触过的业务页面时先查阅 `PAGE_FILE_INDEX.md`
3. 当前任务涉及的页面、组件、接口封装和公共样式
4. 新增业务页面样式相关任务需要阅读 `src/style/business-page.less`
5. 接口联调相关任务需要阅读或使用 `scripts/dev/README.md`
6. 页面开发、页面重构、页面样式调整任务需要使用 Impeccable：`Use Impeccable to redesign, critique, audit, or polish this frontend. [$impeccable](C:\Users\lenovo\.codex\skills\impeccable\SKILL.md)`

不要只看当前待改文件。新增业务页面通常会涉及页面、弹窗、接口封装、公共业务样式和字典数据。

## 页面文件索引维护规则

- `PAGE_FILE_INDEX.md` 用于快速定位已经实际接触并确认过的业务页面及相关文件，不作为项目全量目录。
- 接手页面任务时优先通过索引定位；索引没有记录时，再结合菜单层级、动态路由映射和 `src/views` 目录搜索确认真实位置。
- 实际检查或修改新的业务页面后，应将确认过的页面入口及直接相关的弹窗、组件、API 或公共样式增量补充到索引。
- 同名页面必须同时记录业务模块或菜单归属，例如区分“订单管理 → 生产委托”和“生产计划 → 生产委托”，不得只根据中文页面名称推断路径。
- 未实际检查、用途不明确或业务归属无法确认的文件不得写入索引；需要时先核对代码和菜单配置。
- 文件移动、重命名、拆分或删除后，应同步更新树状索引，避免继续引用失效路径。

## 技能和插件使用规则

遇到具体问题时，先判断问题类型，再选择对应技能或插件。不要为了“看起来更完整”同时调用一堆无关技能；只使用能直接提升当前任务质量或效率的能力。

- 页面开发、页面重构、样式调整、视觉走查、交互优化、弹窗/表单/表格/空状态设计时，必须使用 Impeccable：`Use Impeccable to redesign, critique, audit, or polish this frontend. [$impeccable](C:\Users\lenovo\.codex\skills\impeccable\SKILL.md)`。
- Figma 设计稿还原、根据 Figma 节点实现页面、检查设计稿尺寸/间距/文案/截图时，使用 Figma 技能和 Figma MCP；优先读取 `get_design_context`，必要时再读取截图、metadata 或资源。
- Vue 页面、Vue 组件、组合式 API、`<script setup>`、响应式状态、组件拆分和 SFC 语法相关任务，使用 Vue / vue-best-practices 技能；默认采用 Vue 3 + Composition API + TypeScript。
- 需要在浏览器里验证页面、检查控制台报错、查看运行时字典/localStorage/菜单/用户信息、复现交互问题时，优先使用 Browser/Chrome 相关插件或项目脚本 `npm run dev:chrome-eval`。
- 需要读取 Knife4j/OpenAPI、确认接口 method/path/参数/schema、拿 sample 数据、做接口联调时，优先使用项目脚本 `npm run dev:api-check`；接口字段仍要按页面需求筛选，不全量搬运后端实体。
- 需要调试本地页面渲染、检查 DOM、截图比对、确认样式是否生效时，优先使用 Browser 插件；如果 Browser 插件不可用，再使用本地 dev server + Playwright 或 Vite 单文件请求做降级验证。
- 涉及 Pinia store、状态持久化、跨页面共享状态时，使用 Pinia 技能；不要把只服务单页面的临时状态过早抽到 store。
- 涉及 Vue Router、动态路由、菜单路由映射、页面缓存和路由守卫时，使用 vue-router-best-practices 技能，并先阅读现有路由/菜单生成逻辑。
- 涉及 Vite 配置、构建失败、依赖解析、dev server、代理或打包性能问题时，使用 Vite 技能；构建失败要区分本次改动问题和历史无关依赖问题。
- 涉及测试策略、组件测试、交互回归、E2E 或 Playwright 验证时，使用 vue-testing-best-practices 或 frontend-testing-debugging 技能。
- 涉及文档、Word、PDF、Excel、PPT 等非代码产物时，使用对应 documents / pdf / spreadsheets / presentations 技能，不要用普通文本方式猜测二进制文档结构。
- 用户明确提到某个插件或 skill 时，优先按用户指定能力执行；如果当前环境没有对应能力，说明缺失原因，并采用最接近的可用方案继续推进。

使用技能或插件前要先读对应 `SKILL.md`。如果技能要求的项目内脚本或资源不存在，不要中断任务；记录缺失点，并按项目现有代码、`AGENTS.md` 和可用工具继续完成。

## 页面开发设计规则

- 开发页面、实现 Figma 页面、调整页面布局样式、优化前端视觉或交互时，必须使用 Impeccable 作为设计质量约束。
- 使用入口：`Use Impeccable to redesign, critique, audit, or polish this frontend. [$impeccable](C:\Users\lenovo\.codex\skills\impeccable\SKILL.md)`。
- 使用 Impeccable 时，先阅读它的 `SKILL.md`，再结合本项目已有页面、`src/style/business-page.less` 和当前任务设计稿进行实现。
- 如果 Impeccable 要求运行的项目内脚本不存在，例如 `.agents/skills/impeccable/scripts/context.mjs` 缺失，不要中断页面开发；记录该情况，并继续按照已安装的 Impeccable 规则、产品型后台界面规则和现有业务页面风格实现。
- 后台业务页面默认保持克制、清晰、可扫描的产品界面风格；优先复用现有业务页面的筛选区、按钮、表格、分页、状态标签和弹窗样式体系。
- 页面验收时除了检查功能不报错，还要检查文字对齐、控件高度、表格密度、状态颜色、按钮层级、响应式布局和视觉一致性。

## 静态页面开发流程

- 当用户明确说明“只需要静态页面”“业务逻辑后续再补”“先画页面”时，优先完成页面结构和视觉还原，不主动扩大到接口联调、复杂表单校验、权限判断或真实业务闭环。
- 静态页面仍要按真实业务页面标准开发：使用 Vue 3 + `<script setup lang="ts">`，声明清晰的展示模型类型，使用静态 Mock 数据渲染真实列表、状态、按钮和空值兜底。
- 静态 Mock 数据要贴近设计稿和业务语义，字段命名尽量接近后续接口可能返回的数据；如果后续要联调，保留 `TableRow`、`FormState`、`SubmitPayload` 等分层入口，避免后面大改。
- 页面布局优先复用 `src/style/business-page.less` 的业务基座；单页面特有的列宽、状态色、行高、卡片间距等写在当前页面 `scoped style` 中。
- 只给按钮和操作补轻量占位函数，例如 `console.log` 或打开静态弹窗；不要伪造真实新增、删除、审核、导出等业务结果。
- 静态表格要先保证可读性和后续可替换性：列配置、状态字典、操作列、分页或滚动配置都集中在 `<script setup>` 中，不在模板里硬写复杂判断。
- 如果页面来自 Figma，先读取对应节点设计数据和截图；无法读取时，基于用户截图、现有业务页面和 Impeccable 产品界面规则实现，并在最终说明中标明依据。
- 静态页面完成后至少做 Vue SFC 解析和 `git diff --check`；默认不运行全量构建，避免既有无关依赖或历史页面问题干扰交付判断。

## 接口联调规则

- 用户提供 Knife4j 地址时，优先使用 `npm run dev:api-check` 读取 OpenAPI 定义和 sample 数据。
- 代码或 API 注释中记录的 Knife4j 地址只是待验证的接口来源；读取后必须结合当前页面的筛选、展示、表单、操作和详情/编辑需求核对字段，不能因为地址已写在注释中就默认接口正确。
- 不要人工解析 `doc.html` 页面；应通过 `/v3/api-docs/{group}` 获取接口定义。
- 接口开发前先确认 method、path、参数位置、返回 schema 和真实 sample。
- method、path、参数位置、必填性、字段含义、字段来源、枚举值、字典映射、响应结构、删除语义、空值语义等任一项存在实质性疑问时，必须暂停受影响的联调并向用户确认，不得自行推断。
- 字段名称相似、schema 与 sample 不一致，或同一页面数据可能对应多个接口字段时，不得按照命名习惯、页面文案或相似模块经验自行映射。
- 向用户确认接口疑问时，必须列出已确认信息、具体疑点、可能影响，以及需要用户确认的业务决定、字段映射或完整 Knife4j 地址，不能只笼统询问“是否正确”。
- 用户确认前，不得更新受影响的 API 类型、请求参数、提交 payload、页面字段映射和接口来源注释；与疑问无依赖且已完全确认的部分可以继续处理。
- Knife4j/OpenAPI 只是信息来源，不等于前端最终字段模型；不能把文档里的字段全量搬进前端。
- 读取接口文档后，必须结合页面展示、筛选、表单、操作按钮、详情/编辑入口筛选字段。
- 数据库实体字段、审计字段、`transMap`、暂未使用的扩展字段等，不默认进入前端类型。
- 如果字段暂时不用但后续详情或编辑可能需要，优先保留在 `raw`，并写清楚保留原因。
- 文档字段和真实 sample 不一致时，先通过安全兜底保证既有页面不崩溃，同时记录差异并向用户确认；确认前不得将文档或 sample 任一方固化为正式业务模型。
- 接口缺失时，保留明确占位逻辑，不要假造完整业务闭环。
- token 不写入代码、文档或提交信息；需要时通过命令参数或环境变量传入。

常用命令：

```bash
npm run dev:api-check -- --doc "Knife4j 地址"
```

```bash
npm run dev:api-check -- --doc "Knife4j 地址" --sample --params "current=1&size=6"
```

## 需求变动后的接口变更识别规则

- 需求变动时，不能只改页面字段、交互或样式，要先反推哪些接口可能也要同步变化。
- 需求描述、设计稿、现有代码和接口文档之间存在任何会影响接口契约、数据映射、业务结果或用户操作的不一致或未覆盖项时，必须逐项向用户确认。
- 按页面动作拆分接口范围：列表查询、详情回显、新增、编辑、删除、下发、审核、导出、字典、业务下拉数据源。
- 新增筛选条件时，必须检查分页/列表接口参数是否新增或改名。
- 新增表格列时，必须检查列表接口返回 schema 和真实 sample 是否包含该字段。
- 新增表单字段时，必须检查新增、编辑、详情接口是否都支持该字段，不能只看新增接口。
- 字段改名、展示口径变化或字段来源变化时，要同时检查列表展示、详情回显和提交 payload 是否都受影响。
- 字段新增、改名、删除或展示口径变化时，还必须确认字段来源、类型、必填性、枚举或字典、空值含义，以及列表、详情、新增、编辑和提交接口的实际影响范围；任一项无法从现有证据查明时必须向用户提问。
- 状态、按钮权限或流程节点变化时，要检查状态字典、权限布尔字段和对应操作接口，例如下发、审核、取消、删除。
- 涉及新增、删除、覆盖保存、批量操作或状态流转时，必须确认真实业务语义、数据保留方式和失败处理，不得只根据接口名称、HTTP method 或相似页面推断。
- 下拉数据变化时，要判断它来自系统字典还是业务接口；如果是业务接口，要同步检查该下拉接口的字段和页面 option 映射。
- 用户只给一个接口地址时，也要主动检查同页面同模块相关接口是否需要跟随变化，例如 `page/add/edit/delete/dispatch/detail`。
- 如果识别出可能变动但用户未提供地址的接口，要在回复中列出“需要补充确认的接口清单”，不要假装所有接口都已确认。
- 同时存在多个疑点时，应整理为清晰的问题清单，并区分“已确认”“存在疑问”“需要补充的 Knife4j 地址或业务决定”，避免遗漏或混合不同问题。
- 只暂停存在疑问及其依赖部分；其他已通过仓库、OpenAPI、真实 sample 或运行时数据完全确认且互不依赖的工作可以继续，但不得用占位字段、临时映射或猜测值掩盖未确认项。

## OpenAPI 对比流程

- 使用用户最新提供的完整 Knife4j 地址运行 `npm run dev:api-check -- --doc "Knife4j 地址"`，读取最新 OpenAPI 定义；不要从旧注释或历史聊天中猜测接口地址。
- 对比某个已有接口时，如果使用代码注释中的 Knife4j 地址读取到的 method、path、参数、返回字段、真实 sample 或业务语义与当前代码和页面需求不匹配，必须立即停止对比和联调，并向用户索要该接口最新且正确的完整 Knife4j 地址。
- 未取得用户提供的正确地址前，不得根据相似控制器、相似 path、同名 `operationId` 或“字段部分可用”自行选择替代接口，也不得据此更新 API 来源注释、接口类型或页面映射。
- 索要正确地址时要列清楚已读取的注释地址、具体不匹配项，以及需要用户补充确认的接口用途，不能只笼统说明“接口不匹配”。
- 必要时追加 `--sample` 获取真实数据，确认字段是否真的返回、字段值是否和 schema 一致。
- 对比当前 `xxxApi.ts` 的参数类型、返回类型，以及页面的 `mapXxxApiDataToViewModel`、`buildXxxViewModelToRequestPayload` 或 `buildXxxRequestInputToRequestPayload`。
- 先更新 API 类型声明和接口来源注释，再更新页面映射、表单回显和提交模型，避免页面直接依赖未声明字段。
- 更新 `xxxApi.ts` 时同步记录去掉协议、IP、端口后的 Knife4j hash 路径，例如 `doc.html#/LHBD-MES-PLUGIN-BIZ/生产任务委托单/productionEntrustCreate`。
- 搜索接口 path、字段名、字典名，确认是否有多个页面、弹窗或组件共用同一接口或同一字段。
- 如果后端文档字段过多或不清晰，输出前端期望 DTO，而不是全量照搬后端实体。
- 如果同页面涉及多个接口但只确认了部分 Knife4j 地址，要说明哪些接口已确认，哪些接口需要补充 Knife4j 地址。
- 排查接口问题时，如果当前代码没有来源注释，且无法从用户最新地址或 OpenAPI 分组确定来源，必须向用户索要对应 Knife4j 地址。

## Knife4j 地址记录规则

- 接口声明或 API 方法注释中应记录去掉域名/IP/端口后的 Knife4j hash 路径，例如 `doc.html#/LHBD-MES-PLUGIN-BIZ/生产任务委托单/productionEntrustCreate`，方便后续追溯接口来源。
- API 方法注释仍要优先记录稳定信息：业务用途、`method`、`path`、`operationId`、接口分组，例如 `LHBD-MES-PLUGIN-BIZ`。
- 完整 Knife4j URL 以用户最新提供为准；需求变更时重新读取 OpenAPI，不依赖旧注释里的文档地址。
- 如果开发接口声明时缺少对应 Knife4j 地址，或后续排查问题找不到接口来源，必须向用户索要最新 Knife4j 地址。
- 不要在接口注释中写完整环境地址，例如 IP、端口、协议、个人环境域名；只保留可迁移的 Knife4j hash 路径和接口稳定信息。
- token、临时调试地址、个人环境地址不要写入 API 注释、文档或提交信息。

## 接口封装类型声明规则

- 新增或重构联调接口时，接口封装文件优先使用 `.ts`，例如 `xxxApi.ts`。
- 旧 `.js` API 文件不要求一次性全量迁移；当某个模块进入新联调或重构时，再按模块改为 `.ts`。
- `xxxApi.ts` 中每个联调接口都要声明参数类型和返回类型。
- 类型使用 `export interface` 或 `export type`，API 方法签名显式标注参数类型和 `Promise` 返回类型。
- 类型名称按接口职责命名，例如 `DemandSummaryPageParams`、`DemandSummaryPageRecord`、`DemandSummaryPageResult`、`DemandSummaryAddPayload`。
- 每个字段都要写简短中文注释，说明前端为什么需要它。
- 类型声明字段必须是筛选后的字段，不全量复制后端实体。
- 页面内仍可根据需要定义 `TableRow`、`FormState`、`SubmitPayload` 等 UI 层模型。

推荐写法：

```ts
export interface DemandSummaryPageParams {
	/** 当前页码，用于分页查询 */
	current: number
	/** 每页条数，用于分页查询 */
	size: number
	/** 产品名称/编码关键字，来自筛选区产品输入 */
	productKeyword?: string
	/** 订单状态字典值，来自状态下拉 */
	itemStatus?: string
}

export interface DemandSummaryPageRecord {
	/** 明细 ID，用作表格 rowKey 和后续详情/编辑入口 */
	id: string
	/** 需求汇总单号，用于列表展示 */
	summaryNo: string
	/** 产品名称，用于列表展示 */
	productName: string
	/** 客户需求量，用于列表展示和统计 */
	demandQty: number
	/** 明细状态值，用于状态样式和按钮判断 */
	itemStatus: string
	/** 明细状态文案，优先用于页面展示 */
	itemStatusLabel: string
	/** 是否允许下发，控制操作列按钮 */
	dispatchEnabled: boolean
}

export interface DemandSummaryPageResult {
	/** 当前页记录 */
	records: DemandSummaryPageRecord[]
	/** 总条数 */
	total: number
	/** 每页条数 */
	size: number
	/** 当前页码 */
	current: number
	/** 总页数 */
	pages: number
}
```

## 浏览器运行时数据规则

- 需要读取浏览器控制台、localStorage、字典、菜单、用户信息等运行时数据时，优先使用 `npm run dev:chrome-eval`。
- `dev:chrome-eval` 捕获的是连接之后产生的控制台输出，不用于读取已经发生过的历史日志。
- 需要读取表达式结果时，用 `console.log(...)` 包住表达式。
- 如果页面没有暴露可读的全局对象，后续可考虑增加仅开发环境生效的 `window.__MES_DEBUG__`。

常用命令：

```bash
npm run dev:chrome-eval -- --url "localhost:5174" --expr "console.log($TOOL.dictList('DemandItemStatusEnum'))"
```

```bash
npm run dev:chrome-eval -- --url "localhost:5174" --timeout 10000
```

## 数据分层规则

数据统一分为 `ApiData → ViewModel → RequestPayload` 三层，不要混用。

- `ApiData`：从后端接收的数据，包括分页、列表、详情、字典、树和统计等接口响应；只声明前端实际使用或明确需要保留的字段。
- `ViewModel`：前端用于展示、交互和组件状态的数据；具体类型根据页面职责命名，不增加新的数据层。
- `RequestPayload`：发给后端的数据，包括查询、提交、操作和批量请求参数；只包含当前接口实际需要的字段。

固定的数据转换关系：

```text
ApiData
   ↓ mapXxxApiDataToViewModel
ViewModel
   ├─ 单个 ViewModel
   │     ↓ buildXxxViewModelToRequestPayload
   │  RequestPayload
   │
   └─ 多个 ViewModel
         ↓ 聚合为 XxxRequestInput
         ↓ buildXxxRequestInputToRequestPayload
      RequestPayload
```

- 是否需要 `XxxRequestInput` 在设计请求模型时确定，不得在运行时通过 ViewModel 数量动态选择构造路径。
- `Xxx` 表示具体业务和请求用途，例如 `ProcessParameterBatchSave`、`DemandCreate`、`ProductionEntrustSubmit`。
- 同一业务存在草稿、提交、审核等不同请求时，分别定义对应的 `Xxx` 和构造函数，不在一个函数中通过大量条件分支返回不同 payload。

固定函数契约：

```ts
interface XxxApiData {}
interface XxxViewModel {}
interface XxxRequestPayload {}

const mapXxxApiDataToViewModel = (apiData: XxxApiData): XxxViewModel => {
	return {
		// 后端响应转换为页面展示和交互数据
	}
}

const buildXxxViewModelToRequestPayload = (viewModel: XxxViewModel): XxxRequestPayload => {
	return {
		// 单个 ViewModel 转换为后端请求参数
	}
}
```

多个 ViewModel 构造同一个请求时，使用聚合输入对象：

```ts
interface FirstViewModel {}
interface SecondViewModel {}
interface XxxRequestPayload {}

interface XxxRequestInput {
	first: FirstViewModel
	second: SecondViewModel
}

const buildXxxRequestInputToRequestPayload = (input: XxxRequestInput): XxxRequestPayload => {
	return {
		// 多个 ViewModel 聚合后转换为后端请求参数
	}
}
```

- `XxxRequestInput` 只是多个 ViewModel 的聚合输入结构，不是第四个数据层。
- `XxxRequestInput` 主要引用或组合已有 ViewModel；如果页面上下文 ID 等请求必需信息不属于已有 ViewModel，可以作为明确的上下文字段并用注释说明来源。它不负责展示，不直接接收 ApiData，也不能包含未经确认的后端字段，不为上下文字段新增数据层。
- 一个请求只依赖单个 ViewModel 时，不创建多余的 `XxxRequestInput`；多个 ViewModel 不使用大量位置参数传递。
- 字段筛选、格式转换和请求结构组装统一在 `buildXxxViewModelToRequestPayload` 或 `buildXxxRequestInputToRequestPayload` 中完成，不直接把整个 ViewModel 发送给后端。

ViewModel 根据 Ant Design Vue 和后台管理系统常见场景使用具体类型：

- 内容展示：`TableRow`、`ListItem`、`CardItem`、`DetailView`、`DescriptionItem`、`StatisticItem`。
- 树与导航：`TreeNode`、`TreeSelectOption`、`MenuItem`、`TabItem`、`BreadcrumbItem`、`StepItem`、`TimelineItem`。
- 表单与筛选：`FormState`、`FilterState`、`SearchState`、`DateRangeValue`、`UploadFileItem`。
- 选项数据：`SelectOption`、`CascaderOption`、`CheckboxOption`、`RadioOption`、`TransferItem`。
- 集合交互：`PaginationState`、`SortState`、`FilterCondition`、`SelectionState`、`ExpandedState`。
- 页面交互：`ModalState`、`DrawerState`、`LoadingState`、`EmptyState`。
- 状态与可视化：`StatusView`、`TagView`、`ProgressView`、`CalendarEvent`、`ChartSeries`、`ChartDataPoint`。

以上类型只是 ViewModel 的具体结构，不构成额外数据层，也不要求每个页面全部声明。

- 涉及字段改名、格式化、状态翻译、空值兜底或结构变化时，必须通过 `mapXxxApiDataToViewModel` 建立转换边界。
- 详情和编辑回显应由 ApiData 转换为对应 ViewModel，不得从已格式化的展示文案反推后端字段。
- `raw` 不是独立数据层，只是 ViewModel 可选保存的 ApiData 引用；仅保留已确认用于详情、编辑、权限判断或后续操作的字段，并注释具体用途。
- 简单结构完全一致且不存在转换需求时允许直接使用，不为形式完整机械创建空类型或空映射函数。
- 本规则约束后续新增和进入重构范围的代码，不要求现有页面一次性批量重命名。

## 字段不一致处理

- 接口字段缺失时，页面展示使用安全兜底，例如 `/`、空数组、禁用按钮或空状态。
- 接口字段多余时，先保留在 `raw`，不要为了“干净”过早丢弃。
- 字段含义不明确时，不要猜业务语义；在代码注释中说明当前兜底依据。
- 同一业务字段如果接口文档和 sample 不一致，优先保证页面不崩溃，再等待后端确认。
- 权限类按钮优先使用接口返回的布尔字段，例如 `editEnabled`、`deleteEnabled`、`dispatchEnabled`。
- 列表接口只保留筛选、分页、表格展示、状态/权限按钮、后续详情入口需要的字段。
- 新增/编辑接口只保留表单可输入字段、必要业务上下文字段、提交动作字段。
- 返回结果只声明页面需要消费的数据；纯成功字符串可声明为 `string`。
- 缺字段时不猜，记录缺口并给出希望后端提供的 DTO 格式。

## 后端接口反馈规则

- 如果接口入参直接暴露数据库实体、字段过多、required 不清晰，先整理问题，不要硬接复杂实体结构。
- 给后端的建议 DTO 要区分：前端必传、前端可选、后端生成、后端计算。
- 不满意接口时，输出前端期望的接口格式和字段说明，方便用户转给后端调整。
- 后端接口调整前，如必须临时接入，代码中要标明临时映射和后续替换点。

## 字典和状态规则

- 状态下拉优先来自系统字典，例如 `tool.dictList('XxxEnum')`。
- 状态样式配置只负责视觉分类，不作为业务枚举来源。
- 接口返回状态文案时，页面展示优先使用接口文案；本地状态配置只做兜底。
- 不要把字典值硬编码成唯一真相，除非后端明确该状态不会走字典。

## 注释规则

- 注释应解释变量职责、函数职责、关键转换原因和后续扩展点。
- 不写“接口文档定义为 POST + query 参数”这类对开发阅读帮助不大的复述。
- 数据映射、字段兜底、缺接口占位、状态来源、提交模型转换等关键位置必须写注释。
- 不要给每一行代码都写注释，避免噪音。
- 注释面向接手开发者，回答“为什么这么处理”和“后续怎么扩展”。

## 业务页面样式规则

- 新增业务页面默认复用 `src/style/business-page.less`。
- `business-page.less` 只放两个及以上业务页面稳定复用的样式基座。
- 页面差异写在页面或组件自己的 `scoped style` 中。
- 不要把单页面的特殊列宽、特殊状态色、特殊明细行密度写进公共样式。
- 系统页面不默认引入业务页面公共样式。

## Git 提交信息生成规则

- 用户要求生成 git 提交记录信息时，优先读取暂存区代码，而不是直接根据聊天记录或全量工作区猜测。
- 先执行 `git diff --cached --stat` 和 `git diff --cached --name-only`，确认本次准备提交的文件范围。
- 如果暂存区有内容，提交信息只描述暂存区变更；未暂存文件、未跟踪文件和历史聊天中提到但未暂存的内容，不写入提交信息。
- 如果暂存区为空，再读取 `git status --short` 和必要的 `git diff --stat`，并在回复中说明“当前暂存区为空，以下信息基于未暂存变更生成”。
- 生成提交信息前，必要时读取关键 diff 片段确认真实改动，例如 `git diff --cached -- <file>`；不要只根据文件名推断业务内容。
- 提交信息使用中文，优先采用 `feat(module): 描述`、`fix(module): 描述`、`refactor(module): 描述` 这类清晰格式。
- 提交正文用短列表概括主要变更，覆盖页面、接口、组件、公共样式或脚本等关键改动；不要写 token、临时调试信息或未完成猜测。

## 周任务列表生成规则

- 用户要求生成周任务、周报任务列表或给领导看的任务清单时，优先基于本地 Git 提交记录整理，不直接根据聊天记录猜测。
- 默认按当前自然周统计；如果用户给出明确时间范围，以用户时间范围为准。
- 先执行 `git log --since` 查看提交摘要；必要时再用 `git show --stat`、`git show --name-only` 或提交正文确认真实改动范围。
- 输出面向非技术管理者，优先描述业务模块、业务动作和交付结果，少写文件名、接口路径、技术实现细节。
- 默认先输出“本周最重要的三件事”，从业务价值、流程打通、关键功能交付、风险收敛或协作效率提升中提炼 Top 3，不要把所有提交按时间顺序铺成流水账。
- 三件事要写成领导能理解的结果表达，例如“打通客户需求订单到生产委托的主流程”，而不是“修改某页面、增加某接口”。
- 每件重点事项建议包含：事项名称、完成内容、带来的价值或影响；如果信息足够，可用 1 句话说明涉及范围。
- 多个提交属于同一业务目标时必须合并为一个重点事项，避免把每个 commit 机械拆成领导看不懂的技术项。
- 如用户还需要明细，再在 Top 3 后补充两列表格：`任务`、`完成情况`；任务标题推荐使用“（模块）任务内容”格式，例如“（生产任务委托）新增紧急插单功能，支持保存草稿和提交审核”。
- 不要把 token、临时调试信息、个人环境地址、未提交变更或未确认计划写入周任务列表。

## 开发完成检查

- 接口联调页面确认真实 sample 字段已覆盖当前展示需求。
- 表格、筛选、分页、按钮 loading、空值兜底不因接口字段缺失而报错。
- 新增业务样式没有污染历史系统页面。
- 注释聚焦职责和关键处理，不保留临时调试注释。
- 提交前默认运行与本次改动直接相关的轻量检查，例如 Vue SFC 解析、`git diff --check`、必要的接口文档读取或页面局部验证。
- `npm run build` 不是日常页面开发、弹窗、接口联调或样式调整的默认验证项。
- 只有修改 Vite 配置、构建配置、依赖、全局入口、路由生成、公共组件大范围改动，或用户明确要求时，才运行 `npm run build`。
- 如果确实运行构建且失败，需要区分本次改动问题和既有无关依赖或历史页面问题。
