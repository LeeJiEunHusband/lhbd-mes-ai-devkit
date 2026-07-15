#!/usr/bin/env node

/**
 * 从 Knife4j 链接或 OpenAPI 分组读取接口定义，并可选请求真实接口样例数据。
 *
 * 典型用法：
 * node scripts/dev/openapi-api-check.mjs --doc "http://host/doc.html#/GROUP/tag/operationId"
 * node scripts/dev/openapi-api-check.mjs --doc "http://host/doc.html#/GROUP/tag/operationId" --sample --token "xxx" --params "{\"current\":1,\"size\":6}"
 *
 * 设计目的：
 * - 接口定义从 /v3/api-docs/{group} 自动读取，避免人工解析 Knife4j 页面。
 * - 接口真实返回用 sample 请求确认，避免只按文档字段写页面映射。
 * - token 只从参数或环境变量读取，不写入仓库文件。
 */

const HTTP_METHODS = ['get', 'post', 'put', 'delete', 'patch']

const args = parseArgs(process.argv.slice(2))

if (!args.doc && !args.group) {
	console.error('缺少 --doc 或 --group 参数')
	process.exit(1)
}

const docInfo = args.doc ? parseKnife4jUrl(args.doc) : {}
const origin = args.origin || docInfo.origin
const group = args.group || docInfo.group
const operationId = args.operation || docInfo.operationId

if (!origin || !group) {
	console.error('无法解析 OpenAPI 地址，请传入 --doc 或同时传入 --origin 与 --group')
	process.exit(1)
}

const openApiUrl = `${origin.replace(/\/$/, '')}/v3/api-docs/${encodeURIComponent(group)}`
const openApi = await fetchJson(openApiUrl)
const operation = findOperation(openApi, {
	operationId,
	path: args.path,
	method: args.method
})

if (!operation) {
	console.error('未找到目标接口，请检查 --operation 或 --path')
	process.exit(1)
}

printOperationSummary(openApiUrl, operation)

if (args.sample) {
	const token = args.token || process.env.MES_TOKEN || process.env.TOKEN
	const params = parseParams(args.params)
	const sample = await requestSample(origin, operation, params, token)
	printSample(sample)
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

function parseKnife4jUrl(urlText) {
	const url = new URL(urlText)
	const hashParts = decodeURIComponent(url.hash.replace(/^#\/?/, '')).split('/').filter(Boolean)

	return {
		origin: url.origin,
		group: hashParts[0],
		operationId: hashParts.at(-1)
	}
}

function parseParams(paramsText) {
	if (!paramsText) {
		return {}
	}

	try {
		return JSON.parse(paramsText)
	} catch {
		const params = new URLSearchParams(paramsText)
		const result = {}

		for (const [key, value] of params.entries()) {
			result[key] = value
		}

		if (Object.keys(result).length > 0) {
			return result
		}

		throw new Error('--params 需要是 JSON 字符串或 URLSearchParams 格式，例如 {"current":1,"size":6} 或 current=1&size=6')
	}
}

async function fetchJson(url, options) {
	const response = await fetch(url, options)

	if (!response.ok) {
		throw new Error(`${response.status} ${response.statusText}: ${url}`)
	}

	return response.json()
}

function findOperation(openApi, options) {
	const methodFilter = options.method?.toLowerCase()

	for (const [path, pathItem] of Object.entries(openApi.paths || {})) {
		for (const method of HTTP_METHODS) {
			if (methodFilter && method !== methodFilter) {
				continue
			}

			const operation = pathItem?.[method]
			if (!operation) {
				continue
			}

			const pathMatched = options.path && path === options.path
			const operationMatched = options.operationId && operation.operationId === options.operationId

			if (pathMatched || operationMatched) {
				return {
					path,
					method,
					operation
				}
			}
		}
	}

	return null
}

function printOperationSummary(openApiUrl, matched) {
	const { path, method, operation } = matched
	const parameters = operation.parameters || []
	const requestBody = operation.requestBody
	const responseSchema = operation.responses?.['200']?.content?.['*/*']?.schema || operation.responses?.['200']?.content?.['application/json']?.schema
	const recordSchema = findRecordsItemSchema(openApi, responseSchema)

	console.log('\nOpenAPI:', openApiUrl)
	console.log('Operation:', operation.operationId || '-')
	console.log('Summary:', operation.summary || '-')
	console.log('Method:', method.toUpperCase())
	console.log('Path:', path)

	console.log('\nParameters:')
	if (parameters.length === 0) {
		console.log('  - none')
	} else {
		for (const parameter of parameters) {
			console.log(`  - ${parameter.name} (${parameter.in}, ${parameter.schema?.type || 'unknown'}): ${parameter.description || '-'}`)
		}
	}

	console.log('\nRequest Body:')
	console.log(`  ${requestBody ? JSON.stringify(requestBody.content || requestBody, null, 2) : 'none'}`)

	console.log('\nResponse Schema:')
	console.log(`  ${formatSchemaRef(responseSchema)}`)

	console.log('\nRecords Fields:')
	if (!recordSchema?.properties) {
		console.log('  - none')
	} else {
		for (const [field, schema] of Object.entries(recordSchema.properties)) {
			console.log(`  - ${field} (${schema.type || formatSchemaRef(schema)}): ${schema.description || '-'}`)
		}
	}
}

function formatSchemaRef(schema) {
	if (!schema) {
		return '-'
	}

	if (schema.$ref) {
		return schema.$ref
	}

	return JSON.stringify(schema)
}

function findRecordsItemSchema(openApi, responseSchema) {
	const rootSchema = resolveSchema(openApi, responseSchema)
	const dataSchema = resolveSchema(openApi, rootSchema?.properties?.data)
	const recordsSchema = resolveSchema(openApi, dataSchema?.properties?.records)
	const itemSchema = resolveSchema(openApi, recordsSchema?.items)

	return itemSchema
}

function resolveSchema(openApi, schema) {
	if (!schema?.$ref) {
		return schema
	}

	const path = schema.$ref.replace(/^#\//, '').split('/')

	return path.reduce((target, key) => target?.[key], openApi)
}

async function requestSample(origin, matched, params, token) {
	const { path, method } = matched
	const url = new URL(path, origin)
	const headers = {}

	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined && value !== null && value !== '') {
			url.searchParams.set(key, String(value))
		}
	}

	if (token) {
		headers.token = token
	}

	return fetchJson(url.toString(), {
		method: method.toUpperCase(),
		headers
	})
}

function printSample(response) {
	const data = response?.data ?? response
	const records = Array.isArray(data?.records) ? data.records : []
	const firstRecord = records[0]

	console.log('\nSample Response:')
	console.log('  code:', response?.code ?? '-')
	console.log('  message:', response?.msg ?? response?.message ?? '-')
	console.log('  data keys:', data && typeof data === 'object' ? Object.keys(data).join(', ') : '-')
	console.log('  total:', data?.total ?? '-')
	console.log('  records:', records.length)
	console.log('  first record keys:', firstRecord ? Object.keys(firstRecord).join(', ') : '-')

	if (firstRecord) {
		console.log('\nFirst Record:')
		console.log(JSON.stringify(firstRecord, null, 2))
	}
}
