import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { execSync } from 'node:child_process'

const root = process.cwd()
const targets = [
  ['admin', 'apps/admin/dist'],
  ['admin-webpack-vue2', 'apps/admin-webpack-vue2/dist'],
  ['admin-webpack-react', 'apps/admin-webpack-react/dist'],
  ['h5', 'apps/h5/dist']
]

function walk(dir) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    return entry.isDirectory() ? walk(full) : [full]
  })
}

console.log('[measure] 开始全量构建计时...')
const started = Date.now()
execSync('pnpm -r build', { stdio: 'inherit', cwd: root })
const buildMs = Date.now() - started

const result = {
  measuredAt: new Date().toISOString(),
  environment: {
    node: process.version,
    pnpm: execSync('pnpm -v', { encoding: 'utf8' }).trim(),
    platform: `${process.platform}-${process.arch}`
  },
  buildMs,
  bundles: {}
}

for (const [name, relative] of targets) {
  const files = walk(path.join(root, relative)).filter((f) => /\.(js|css)$/.test(f))
  let raw = 0
  let gzip = 0
  for (const file of files) {
    const buffer = fs.readFileSync(file)
    raw += buffer.length
    gzip += zlib.gzipSync(buffer, { level: 9 }).length
  }
  result.bundles[name] = {
    files: files.length,
    rawKB: +(raw / 1024).toFixed(1),
    gzipKB: +(gzip / 1024).toFixed(1)
  }
}

const docsDir = path.join(root, 'docs')
fs.mkdirSync(docsDir, { recursive: true })
fs.writeFileSync(path.join(docsDir, 'metrics.json'), JSON.stringify(result, null, 2) + '\n')
const lines = [
  '',
  '## 实测记录（由 `pnpm measure` 生成）',
  '',
  `- 时间：${result.measuredAt}`,
  `- 环境：Node ${result.environment.node} / pnpm ${result.environment.pnpm} / ${result.environment.platform}`,
  `- 全量构建耗时：${(buildMs / 1000).toFixed(2)} s`,
  '',
  '| 项目 | 产物文件数 | 原始体积(KB) | gzip 后(KB) |',
  '| --- | ---: | ---: | ---: |'
]
for (const [name, value] of Object.entries(result.bundles)) {
  lines.push(`| ${name} | ${value.files} | ${value.rawKB} | ${value.gzipKB} |`)
}
fs.appendFileSync(path.join(docsDir, 'metrics.md'), lines.join('\n') + '\n')
console.log(`[measure] 完成，结果写入 docs/metrics.json 与 docs/metrics.md，构建耗时 ${buildMs}ms`)
