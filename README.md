# DeepSeek with the Codex SDK

This project runs the Codex agent with DeepSeek through DeepSeek's Responses API.
All provider configuration is passed to the Codex CLI by the SDK. Nothing needs
to be added to `~/.codex`.

At runtime, `CODEX_HOME` is set to this project's ignored `.codex-runtime/`
directory so Codex sessions, state, and caches also stay out of `~/.codex`.

The project-local model catalog describes DeepSeek's context window, reasoning
levels, shell tool, and `apply_patch` support. This follows DeepSeek's recommended
[Codex integration](https://api-docs.deepseek.com/quick_start/agent_integrations/codex)
without installing anything into the user's global Codex configuration.

## Setup

```bash
npm install
cp .env.example .env
```

Set your key in `.env`:

```dotenv
DEEPSEEK_API_KEY=your_deepseek_api_key_here
DEEPSEEK_MODEL=deepseek-v4-flash
DEEPSEEK_REASONING_EFFORT=high
```

## Run

```bash
npm start -- "Inspect this project and summarize its structure"
```

`deepseek-v4-flash` and `deepseek-v4-pro` are declared in the project-local
`deepseek-models.json`. The provider configuration is in `index.mjs`.

## Verify

```bash
npm test
```

The application starts Codex with workspace-write sandboxing and no interactive
approval prompts. Change those thread options in `index.mjs` before using it on
untrusted repositories.
