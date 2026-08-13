import 'dotenv/config';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Codex } from '@openai/codex-sdk';

const projectDirectory = path.dirname(fileURLToPath(import.meta.url));
const codexHome = path.join(projectDirectory, '.codex-runtime');
const modelCatalog = path.join(projectDirectory, 'deepseek-models.json');

async function runDeepSeekCodex() {
  mkdirSync(codexHome, { recursive: true });

  const codex = new Codex({
    env: {
      ...process.env,
      CODEX_HOME: codexHome,
    },
    config: {
      model_provider: 'deepseek',
      model_catalog_json: modelCatalog,
      model_reasoning_effort: process.env.DEEPSEEK_REASONING_EFFORT || 'high',
      check_for_update_on_startup: false,
      features: {
        plugins: false,
      },
      model_providers: {
        deepseek: {
          name: 'DeepSeek',
          base_url: 'https://api.deepseek.com',
          env_key: 'DEEPSEEK_API_KEY',
          env_key_instructions: 'Set DEEPSEEK_API_KEY in the project .env file.',
          wire_api: 'responses',
          supports_websockets: false,
        },
      },
    },
  });

  try {
    const thread = codex.startThread({
      model: process.env.DEEPSEEK_MODEL || 'deepseek-v4-flash',
      workingDirectory: projectDirectory,
      skipGitRepoCheck: true,
      sandboxMode: 'workspace-write',
      approvalPolicy: 'never',
    });
    const prompt = process.argv.slice(2).join(' ') || 'Inspect this project and summarize its structure.';
    const turn = await thread.run(prompt);

    console.log('Codex Response:', turn.finalResponse);
  } catch (error) {
    console.error('DeepSeek Codex Error:', error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}

async function main() {
  if (!process.env.DEEPSEEK_API_KEY || process.env.DEEPSEEK_API_KEY === 'your_deepseek_api_key_here') {
    console.error('DEEPSEEK_API_KEY is missing. Add it to this project\'s .env file.');
    process.exitCode = 1;
    return;
  }

  await runDeepSeekCodex();
}

await main();
