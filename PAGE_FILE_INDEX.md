# 页面文件位置索引

本索引用于快速定位已经实际接触并确认过的业务页面及其相关文件，不是项目的全量文件清单。

```text
src/
├─ components/
│  ├─ BusinessConfirmDialog/
│  │  └─ index.vue                    # 业务操作确认弹窗
│  └─ BusinessTableTooltip/
│     └─ index.vue                    # 表格单行省略与浅色完整文字提示
├─ views/
│  ├─ order/                          # 订单管理
│  │  ├─ productionOrder/             # 生产委托
│  │  │  ├─ index.vue                 # 页面入口
│  │  │  └─ EmergencyInsertModal.vue  # 紧急插单弹窗
│  │  └─ demandSummary/               # 需求汇总
│  │     ├─ index.vue                 # 页面入口
│  │     ├─ DemandCreateModal.vue     # 新增需求弹窗
│  │     ├─ demandSummaryMapper.ts    # 新增/编辑弹窗 Res、View、Req 纯转换
│  │     └─ DemandDispatchModal.vue   # 需求下发弹窗
│  ├─ production/                     # 生产计划
│  │  └─ entrust/                     # 生产委托
│  │     └─ index.vue                 # 页面入口
│  └─ process/                        # 工艺管理
│     ├─ productProcessList/          # 产品工艺清单
│     │  ├─ index.vue                 # 清单页面入口
│     │  ├─ create/
│     │  │  └─ index.vue             # 新建产品工艺页面
│     │  ├─ ProcessModelingWorkspace.vue # 工艺拖拽建模工作区
│     │  └─ productProcessCreateModel.ts # 新建页 Mock View 与工序模型
│     └─ processLibrary/              # 工序库
│        ├─ index.vue                 # 页面入口
│        ├─ ProcessCreateModal.vue    # 新增/编辑工序弹窗
│        ├─ ProcessParameterConfigModal.vue # 工序参数配置弹窗
│        └─ processLibraryMapper.ts   # 页面 Res、View、Req 纯转换
├─ api/
│  ├─ process/                         # 工序管理接口
│  │  ├─ processLibraryApi.ts          # 工序库控制器接口
│  │  └─ processParamApi.ts            # 工序参数配置控制器接口
│  └─ order/
│     ├─ productionOrderApi.ts        # 订单管理生产委托接口
│     └─ demandSummaryApi.ts          # 需求汇总接口
└─ style/
   └─ business-page.less              # 业务页面公共样式
```

## 定位说明

- “订单管理 → 生产委托”对应 `src/views/order/productionOrder/index.vue`。
- “生产计划 → 生产委托”对应 `src/views/production/entrust/index.vue`。两者名称相同，定位时需要同时确认菜单归属。
- `src/api/` 下的文件负责对应业务页面的接口类型和请求封装。
- 页面目录内除 `index.vue` 外的 Vue 文件通常是该页面使用的弹窗或局部业务组件。
- `src/style/business-page.less` 提供多个业务页面共同复用的表格、分页、滚动区等样式基座。

## 维护规则

- 新接触页面时，只补充已实际检查并确认用途的页面入口、弹窗、组件、API 和公共样式。
- 同名页面必须标注菜单归属，不能只根据页面名称判断文件位置。
- 不确定业务归属或尚未检查的文件不写入索引。
- 文件移动、重命名或拆分后，应同步更新原记录，不保留失效路径。
