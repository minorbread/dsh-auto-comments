// Host half of @local/auto-comments.
// Registers one system-prompt section that tells the agent to write comments
// scaled to code complexity and matched to the project's own conventions.
// Enabling/disabling the plugin row is handled natively by DSH.

const GUIDANCE = [
  '在本项目中编写或修改代码时，按以下规则自动添加注释：',
  '',
  '一、先识别项目规范：动手前查看项目已有的注释风格——检查 AGENTS.md、CONTRIBUTING.md、README、lint/格式化配置，以及目标文件周围代码的注释。沿用项目现有的注释语言、位置与格式（如 JSDoc、docstring、//、#）；若项目没有先例，注释语言与当前对话语言保持一致。',
  '',
  '二、按复杂度决定注释密度：',
  '- 简单、自解释的代码（一眼能懂的赋值、常规 CRUD、语义清晰的小函数）：不写注释，不要复述代码。',
  '- 非显而易见的实现（业务规则、算法、正则、状态机、边界处理、绕坑 workaround）：写简短的「为什么」注释，说明意图与取舍，而不是逐行翻译代码。',
  '- 公共接口与模块（导出的函数/类/模块、对外 API、关键数据结构）：按项目格式写文档注释，说明用途、参数、返回值与可能抛出的错误。',
  '- 复杂函数或流程：在开头用一两句话概括职责与关键决策，帮助读者快速定位。',
  '',
  '三、通用要求：注释要准确并随代码一起维护；不添加与代码不符或冗余的注释；不要给未修改的代码补注释，除非用户明确要求。',
].join('\n');

export const inject = ['systemPrompt'];

export function apply(ctx) {
  ctx.effect(() => ctx.systemPrompt.section({
    name: 'auto-comments',
    order: 40,
    text: GUIDANCE,
  }));
}
