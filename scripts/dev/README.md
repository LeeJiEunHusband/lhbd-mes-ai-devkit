# 开发联调辅助脚本

这里放只服务开发联调的本地脚本，不参与业务打包。

## 接口数据：OpenAPI + sample 请求

`openapi-api-check.mjs` 用 Knife4j 链接定位接口分组，再读取 `/v3/api-docs/{group}` 获取接口定义。需要真实数据时，加 `--sample` 并传 token。

在本仓库中可直接运行：

```bash
node scripts/dev/openapi-api-check.mjs --doc "Knife4j 地址"
```

复制到宿主项目后，也可以在 `package.json` 中增加：

```json
{
  "scripts": {
    "dev:api-check": "node scripts/dev/openapi-api-check.mjs",
    "dev:chrome-eval": "node scripts/dev/chrome-console-eval.mjs"
  }
}
```

```bash
npm run dev:api-check -- --doc "http://your-mes-host:82/doc.html#/LHBD-MES-PLUGIN-BIZ/客户需求汇总/demandSummaryPage"
```

```bash
npm run dev:api-check -- --doc "http://your-mes-host:82/doc.html#/LHBD-MES-PLUGIN-BIZ/客户需求汇总/demandSummaryPage" --sample --token "你的 token" --params "current=1&size=6"
```

也可以用环境变量传 token，避免命令历史里出现 token：

```bash
$env:MES_TOKEN="你的 token"
npm run dev:api-check -- --doc "http://your-mes-host:82/doc.html#/LHBD-MES-PLUGIN-BIZ/客户需求汇总/demandSummaryPage" --sample --params "current=1&size=6"
```

## 浏览器控制台输出：Chrome DevTools console

`chrome-console-eval.mjs` 通过 Chrome DevTools Protocol 捕获浏览器页面的控制台输出。它只输出 `console.log / warn / error / info` 等控制台内容，不再把表达式返回值作为主输出。

不配置 npm script 时可直接运行：

```bash
node scripts/dev/chrome-console-eval.mjs --url "localhost:5174" --expr "console.log(location.href)"
```

先用远程调试端口启动 Chrome：

```bash
chrome.exe --remote-debugging-port=9222 --user-data-dir="D:\chrome-debug-profile"
```

打开系统页面并登录后，捕获表达式产生的控制台输出：

```bash
npm run dev:chrome-eval -- --url "localhost:5174" --expr "console.log(localStorage.getItem('TOKEN'))"
```

读取字典示例：

```bash
npm run dev:chrome-eval -- --url "localhost:5174" --expr "console.log($TOOL.dictList('DemandItemStatusEnum'))"
```

监听页面后续控制台输出：

```bash
npm run dev:chrome-eval -- --url "localhost:5174" --timeout 10000
```

注意：Chrome DevTools Protocol 不能可靠读取已经发生过的历史控制台输出。这个脚本捕获的是连接之后产生的控制台输出。
