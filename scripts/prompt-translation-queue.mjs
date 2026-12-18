import {
  initQueue,
  statusQueue,
  claimBatch,
  validateBatch,
  completeBatch,
} from './lib/prompt-translation-queue.mjs'

const commands = {
  init: initQueue,
  status: statusQueue,
  claim: claimBatch,
  validate: validateBatch,
  complete: completeBatch,
}
async function main() {
  const [command, ...args] = process.argv.slice(2)
  if (!Object.hasOwn(commands, command))
    throw new Error(
      'Usage: node scripts/prompt-translation-queue.mjs init|status|claim|validate|complete --dir ABS [--input ABS] [--owner NAME] [--batch 0001] [--review ABS]',
    )
  const options = {}
  for (let i = 0; i < args.length; i += 2) {
    const key = args[i]?.replace(/^--/, '')
    if (
      !args[i]?.startsWith('--') ||
      !['dir', 'input', 'owner', 'batch', 'review'].includes(key) ||
      !args[i + 1] ||
      Object.hasOwn(options, key)
    )
      throw new Error('Invalid or duplicate command option')
    options[key] = args[i + 1]
  }
  if (!options.dir || (command === 'init' && !options.input))
    throw new Error('--dir is required; init also requires --input')
  const result = await commands[command](options)
  console.log(JSON.stringify(result))
  if (result.ok === false) process.exitCode = 1
}
main().catch((error) => {
  console.error(JSON.stringify({ ok: false, error: error.message }))
  process.exitCode = 1
})
