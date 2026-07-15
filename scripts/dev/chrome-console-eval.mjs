#!/usr/bin/env node

/**
 * 通过 Chrome DevTools Protocol 获取浏览器页面的控制台输出。
 *
 * 前置条件：
 * 1. Chrome 需要用远程调试端口启动，例如：
 *    chrome.exe --remote-debugging-port=9222 --user-data-dir="D:\chrome-debug-profile"
 * 2. 目标页面需要已经打开并完成登录。
 *
 * 典型用法：
 * - 捕获表达式产生的控制台输出：
 *   node scripts/dev/chrome-console-eval.mjs --url "localhost:5174" --expr "console.log($TOOL.dictList('DemandItemStatusEnum'))"
 *
 * - 监听页面后续控制台输出：
 *   node scripts/dev/chrome-console-eval.mjs --url "localhost:5174" --timeout 10000
 *
 * 注意：
 * - Chrome DevTools Protocol 不能可靠读取已经发生过的历史控制台输出。
 * - 这个脚本捕获的是脚本连接之后产生的 console.log / warn / error / info 等输出。
 */

const args = parseArgs(process.argv.slice(2))
const port = args.port || '9222'
const expression = args.expr
const timeout = Number(args.timeout || (expression ? 800 : 10000))

const target = await findTarget(port, args.url)

if (!target) {
	console.error('未找到可用页面，请确认 Chrome 已开启 --remote-debugging-port，且目标页面已打开')
	process.exit(1)
}

const consoleEntries = await collectConsoleOutput(target.webSocketDebuggerUrl, {
	expression,
	timeout
})

if (consoleEntries.length === 0) {
	console.log('[no console output captured]')
} else {
	for (const entry of consoleEntries) {
		console.log(formatConsoleEntry(entry))
	}
}

function parseArgs(argv) {
	const parsed = {}

	for (let index = 0; index < argv.length; index += 1) {
		const item = argv[index]
		if (!item.startsWith('--')) {
			continue
		}

		const key = item.slice(2)
		const next = argv[index + 1]

		if (!next || next.startsWith('--')) {
			parsed[key] = true
			continue
		}

		parsed[key] = next
		index += 1
	}

	return parsed
}

async function findTarget(port, urlKeyword) {
	const response = await fetch(`http://127.0.0.1:${port}/json/list`)

	if (!response.ok) {
		throw new Error(`无法连接 Chrome DevTools: ${response.status} ${response.statusText}`)
	}

	const targets = await response.json()
	const pages = targets.filter((item) => item.type === 'page' && item.webSocketDebuggerUrl)

	if (urlKeyword) {
		return pages.find((item) => item.url.includes(urlKeyword) || item.title.includes(urlKeyword))
	}

	return pages[0]
}

async function collectConsoleOutput(webSocketUrl, options) {
	const socket = new WebSocket(webSocketUrl)
	const pending = new Map()
	const consoleEntries = []
	let messageId = 0

	socket.addEventListener('message', (event) => {
		const message = JSON.parse(event.data)

		if (message.method === 'Runtime.consoleAPICalled') {
			consoleEntries.push({
				type: message.params.type,
				args: message.params.args || [],
				timestamp: message.params.timestamp
			})
			return
		}

		const resolver = pending.get(message.id)
		if (resolver) {
			pending.delete(message.id)
			resolver(message)
		}
	})

	await new Promise((resolve, reject) => {
		socket.addEventListener('open', resolve, { once: true })
		socket.addEventListener('error', reject, { once: true })
	})

	const send = (method, params = {}) => {
		messageId += 1
		const id = messageId
		const payload = { id, method, params }

		const result = new Promise((resolve) => {
			pending.set(id, resolve)
		})

		socket.send(JSON.stringify(payload))
		return result
	}

	await send('Runtime.enable')

	if (options.expression) {
		const response = await send('Runtime.evaluate', {
			expression: options.expression,
			awaitPromise: true,
			returnByValue: false
		})

		if (response.error || response.result?.exceptionDetails) {
			socket.close()
			printEvaluateError(response)
		}
	}

	await delay(options.timeout)
	socket.close()

	return consoleEntries
}

function delay(timeout) {
	return new Promise((resolve) => {
		setTimeout(resolve, timeout)
	})
}

function printEvaluateError(response) {
	if (response.error) {
		console.error(JSON.stringify(response.error, null, 2))
		process.exit(1)
	}

	const exception = response.result?.exceptionDetails
	console.error(exception?.text || 'Expression error')
	console.error(JSON.stringify(exception, null, 2))
	process.exit(1)
}

function formatConsoleEntry(entry) {
	const argsText = entry.args.map(formatRemoteObject).join(' ')
	return `[${entry.type}] ${argsText}`
}

function formatRemoteObject(remoteObject) {
	if (Object.prototype.hasOwnProperty.call(remoteObject, 'value')) {
		if (typeof remoteObject.value === 'string') {
			return remoteObject.value
		}

		return JSON.stringify(remoteObject.value)
	}

	if (remoteObject.unserializableValue) {
		return remoteObject.unserializableValue
	}

	if (remoteObject.description) {
		return remoteObject.description
	}

	return remoteObject.type || ''
}
