import './App.css'

const chromeWebStoreUrl =
  'https://chromewebstore.google.com/detail/chatdown/iflmadkkcjfgoomhkiooangpnjpjjboa'

const highlights = [
  '支持 ChatGPT、Gemini、DeepSeek',
  '使用你自己的 OpenAI-compatible API',
  '可编辑、可复制、可下载，也可直接发到 Notion',
]

const features = [
  {
    eyebrow: '跨平台解析',
    title: '从聊天窗口直接进入写作流程',
    description:
      '不需要复制粘贴对话。Chatdown 会在支持的平台里注入入口，把会话内容提取成可处理的上下文。',
  },
  {
    eyebrow: '流式生成',
    title: '边生成边预览，而不是盯着空白页等待',
    description:
      '文章生成过程会实时显示在侧边面板里，便于你快速判断结构是否正确，及时决定是否继续。',
  },
  {
    eyebrow: 'Typora 风格编辑',
    title: '生成后还能像写文档一样继续打磨',
    description:
      '完成后的内容可以直接切换到编辑模式，在渲染视图和原始 Markdown 之间来回切换，不丢格式感。',
  },
  {
    eyebrow: '智能缓存',
    title: '相同对话不会重复跑，必要时再强制重生成',
    description:
      '系统会根据对话内容缓存结果，减少重复调用。想跳过缓存时，依旧可以手动重新生成。',
  },
  {
    eyebrow: '导出闭环',
    title: '从 AI 对话直接落到你的知识库',
    description:
      '支持复制到剪贴板、下载为 `.md` 文件，也支持把整理后的文章直接导出到 Notion。',
  },
  {
    eyebrow: '来源保留',
    title: '文章不脱离上下文，原会话链接会被保留',
    description:
      '导出的内容会附带源会话 URL，后续回查讨论过程、补全文档或复盘 prompt 都更顺手。',
  },
]

const workflow = [
  {
    step: '01',
    title: '打开任意支持的 AI 对话',
    body: '在 ChatGPT、Google Gemini 或 DeepSeek 的聊天页面里继续你原本的工作流。',
  },
  {
    step: '02',
    title: '点击 Chatdown 按钮',
    body: '扩展会抓取当前会话内容，并根据你的配置调用 OpenAI-compatible API 开始生成。',
  },
  {
    step: '03',
    title: '在侧边面板里实时检查文章',
    body: '你可以看到流式输出，必要时调整轮次、重生成，确保最终结构和重点都对。',
  },
  {
    step: '04',
    title: '编辑、导出、沉淀',
    body: '确认内容后继续编辑，或直接复制、下载 Markdown、同步进 Notion 工作区。',
  },
]

const platforms = [
  {
    name: 'ChatGPT',
    domain: 'chat.openai.com / chatgpt.com',
    note: '适合把长对话、方案讨论、技术问答收束为可发布文稿。',
  },
  {
    name: 'Google Gemini',
    domain: 'gemini.google.com',
    note: '适合保留多轮研究型对话，再整理成更清晰的笔记或说明。',
  },
  {
    name: 'DeepSeek',
    domain: 'chat.deepseek.com',
    note: '适合把模型推演和中文长文本讨论快速折叠成结构化输出。',
  },
]

const faqs = [
  {
    question: 'Chatdown 会把内容发到自己的服务器吗？',
    answer:
      '核心设计是使用你自己配置的 OpenAI-compatible API endpoint。也就是说，模型调用走你提供的服务，而不是被锁定在单一平台里。',
  },
  {
    question: '它适合什么样的内容？',
    answer:
      '适合把聊天式内容整理成文章、方案文档、项目总结、技术笔记、会议复盘，尤其适合已经在 AI 聊天里完成大半思考的人。',
  },
  {
    question: '如果生成结果不满意怎么办？',
    answer:
      '你可以继续编辑，也可以重新生成。Chatdown 还提供缓存机制和强制重生成路径，避免每次都从头来过。',
  },
  {
    question: '现在怎么安装？',
    answer:
      '当前仓库提供的是 Chrome 扩展源码。安装方式是本地构建后，在 Chrome 的扩展管理页通过 “Load unpacked” 加载 `dist/` 目录。',
  },
]

function App() {
  return (
    <div className="page-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Chatdown 首页">
          <span className="brand-mark">
            <img src="/chatdown-icon.png" alt="" />
          </span>
          <span className="brand-text">
            <strong>Chatdown</strong>
            <span>AI conversations to clean Markdown</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="页面导航">
          <a href="#features">能力</a>
          <a href="#workflow">流程</a>
          <a href="#platforms">平台</a>
          <a href="#faq">FAQ</a>
        </nav>

        <div className="header-actions">
          <a
            className="button button-ghost"
            href="https://github.com/dev-lake/Chatdown"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="button button-primary"
            href={chromeWebStoreUrl}
            target="_blank"
            rel="noreferrer"
          >
            Chrome 应用商店
          </a>
        </div>
      </header>

      <main>
        <section className="hero-section" id="top">
          <div className="hero-copy">
            <p className="eyebrow">Chrome Extension for AI-first writers</p>
            <h1>
              <span>把 AI 对话，</span>
              <span>整理成一篇</span>
              <span>真正能继续写的</span>
              <span>Markdown 文章。</span>
            </h1>
            <p className="hero-lead">
              Chatdown 是一个 Chrome 扩展，专门把聊天式输出折叠成结构化文章。
              它在你熟悉的 AI 页面里工作，边生成边预览，最后还能继续编辑、导出或同步到 Notion。
            </p>

            <div className="hero-actions">
              <a
                className="button button-primary"
                href={chromeWebStoreUrl}
                target="_blank"
                rel="noreferrer"
              >
                Chrome 应用商店
              </a>
              <a
                className="button button-secondary"
                href="https://github.com/dev-lake/Chatdown"
                target="_blank"
                rel="noreferrer"
              >
                打开仓库
              </a>
            </div>

            <ul className="highlight-list">
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="hero-proof">
              <div>
                <strong>3</strong>
                <span>已支持平台</span>
              </div>
              <div>
                <strong>Live</strong>
                <span>流式生成预览</span>
              </div>
              <div>
                <strong>Markdown</strong>
                <span>可编辑输出格式</span>
              </div>
            </div>
          </div>

          <div className="hero-stage" aria-hidden="true">
            <div className="halo halo-blue" />
            <div className="halo halo-amber" />

            <div className="mock-window chat-window">
              <div className="window-bar">
                <span />
                <span />
                <span />
              </div>
              <div className="window-label">
                <strong>Conversation</strong>
                <span>chat.openai.com</span>
              </div>
              <div className="chat-bubbles">
                <div className="bubble bubble-user">帮我把这段产品讨论整理成一篇文章。</div>
                <div className="bubble bubble-ai">
                  可以，我会保留核心观点、行动项和上下文来源。
                </div>
                <div className="bubble bubble-user">重点突出目标用户、功能设计和发布建议。</div>
              </div>
              <div className="floating-action">
                <img src="/chatdown-icon.png" alt="" />
                <span>Chatdown</span>
              </div>
            </div>

            <div className="mock-window article-window">
              <div className="window-headline">
                <div>
                  <p>Article Workspace</p>
                  <h2>Preview / Markdown</h2>
                </div>
                <span className="status-pill">Streaming</span>
              </div>

              <div className="article-toolbar">
                <span className="toolbar-pill active">Preview</span>
                <span className="toolbar-pill">Markdown</span>
                <span className="toolbar-pill">Edit</span>
              </div>

              <div className="article-content">
                <p className="article-kicker">从对话到文章</p>
                <h3>Chatdown 将聊天记录整理为结构化文稿</h3>
                <p>
                  适合把零散问答、项目讨论和研究过程快速压缩成更清晰的 Markdown
                  输出，并保留来源链接与后续编辑能力。
                </p>
                <ul>
                  <li>支持多平台会话解析</li>
                  <li>实时显示生成中的文章结构</li>
                  <li>可复制、下载或发到 Notion</li>
                </ul>
              </div>

              <div className="article-footer">
                <span className="footer-chip">Copy</span>
                <span className="footer-chip">Download .md</span>
                <span className="footer-chip">Export to Notion</span>
              </div>
            </div>

            <div className="signal-panel">
              <p>Live generation</p>
              <strong>正在整理会话重点、生成标题和目录...</strong>
              <div className="signal-track">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </section>

        <section className="value-strip" aria-label="Chatdown 价值概览">
          <article>
            <span>输入</span>
            <strong>聊天式对话</strong>
            <p>不用手动复制上下文，不需要另开文档重新整理。</p>
          </article>
          <article>
            <span>处理</span>
            <strong>流式结构化生成</strong>
            <p>在生成过程中就能看到文章骨架，而不是等完整结果后才发现偏题。</p>
          </article>
          <article>
            <span>输出</span>
            <strong>可继续写的 Markdown</strong>
            <p>不是一次性摘要，而是能进入编辑、导出和沉淀流程的真正文稿。</p>
          </article>
        </section>

        <section className="content-section" id="features">
          <div className="section-heading">
            <p className="eyebrow">核心能力</p>
            <h2>不是再做一次总结，而是把对话直接接进文档工作流。</h2>
            <p>
              Chatdown 的价值不在于“生成一段文本”，而在于让对话内容变成一篇能继续使用、继续编辑、继续归档的文章。
            </p>
          </div>

          <div className="feature-grid">
            {features.map((feature) => (
              <article key={feature.title} className="feature-card">
                <span>{feature.eyebrow}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section workflow-section" id="workflow">
          <div className="section-heading">
            <p className="eyebrow">工作流</p>
            <h2>从会话到成稿，动作很少，反馈很快。</h2>
            <p>整个过程尽量留在你已经在使用的 AI 页面里完成，不打断思路，不打散上下文。</p>
          </div>

          <div className="workflow-grid">
            {workflow.map((item) => (
              <article key={item.step} className="workflow-card">
                <span className="workflow-step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section platforms-section" id="platforms">
          <div className="section-heading">
            <p className="eyebrow">支持平台</p>
            <h2>为当前主流 AI 聊天场景准备，而不是只绑定单一入口。</h2>
            <p>你在哪个聊天产品里完成思考，就能从那里直接把内容整理成文章。</p>
          </div>

          <div className="platform-grid">
            {platforms.map((platform) => (
              <article key={platform.name} className="platform-card">
                <div className="platform-head">
                  <h3>{platform.name}</h3>
                  <span className="platform-status">Available</span>
                </div>
                <p className="platform-domain">{platform.domain}</p>
                <p>{platform.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section builder-section">
          <div className="section-heading">
            <p className="eyebrow">为可控性而设计</p>
            <h2>模型、导出、归档，都留给你自己决定。</h2>
            <p>
              Chatdown 不试图替你绑定平台，而是把关键环节开放出来，让它更像是你现有内容系统里的一个组件。
            </p>
          </div>

          <div className="builder-layout">
            <article className="builder-panel primary-panel">
              <p className="panel-label">Bring your own stack</p>
              <h3>接入任何 OpenAI-compatible endpoint</h3>
              <p>
                在设置里填入 API Base URL、API Key 和模型名，就能让扩展按你的推理成本、速度和模型偏好工作。
              </p>
              <div className="chip-row">
                <span>API Base URL</span>
                <span>API Key</span>
                <span>Model Name</span>
              </div>
            </article>

            <article className="builder-panel">
              <p className="panel-label">Knowledge sink</p>
              <h3>把整理结果推到 Notion</h3>
              <p>
                配置 Integration Token 与 Database ID 后，文章可以直接导入 Notion，省掉再搬运一次的步骤。
              </p>
            </article>

            <article className="builder-panel">
              <p className="panel-label">Traceability</p>
              <h3>保留原始会话 URL</h3>
              <p>文章不只是一份结果，也是一条可回溯的工作链路，方便复盘提示词和原始推理过程。</p>
            </article>
          </div>
        </section>

        <section className="content-section faq-section" id="faq">
          <div className="section-heading">
            <p className="eyebrow">FAQ</p>
            <h2>实现方式、安装方式和适用边界都很直接。</h2>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <details key={faq.question} open={index === 0}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="cta-section">
          <div className="cta-card">
            <p className="eyebrow">准备开始</p>
            <h2>如果你已经在 AI 聊天里完成思考，接下来只差一个把内容落地成文稿的入口。</h2>
            <p>
              Clone 仓库，构建扩展，加载到 Chrome，之后就能把对话直接整理成可编辑 Markdown。
            </p>
            <div className="hero-actions">
              <a
                className="button button-primary"
                href={chromeWebStoreUrl}
                target="_blank"
                rel="noreferrer"
              >
                Chrome 应用商店
              </a>
              <a
                className="button button-secondary"
                href="https://github.com/dev-lake/Chatdown"
                target="_blank"
                rel="noreferrer"
              >
                查看源码
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>Chatdown 是一个 MIT License 开源项目，用于把 AI 对话转换为结构化 Markdown 文章。</p>
        <div>
          <a href={chromeWebStoreUrl} target="_blank" rel="noreferrer">
            Chrome Web Store
          </a>
          <a href="https://github.com/dev-lake/Chatdown" target="_blank" rel="noreferrer">
            Repository
          </a>
          <a href="https://github.com/dev-lake/Chatdown/blob/main/README.md" target="_blank" rel="noreferrer">
            README
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
