# Solana Token Intelligence Skill

用于 Codex 的 Solana 币种研究 Skill，覆盖币种结构、持仓集中度、关联币种、钱包关系、媒体时间线和交易异动。

该项目默认只读，不连接钱包、不执行交易。离线分析不要求安装 npm 包、Python 包、GitHub CLI、浏览器插件，也不要求 API Key 或环境变量。

## 1. 安装

### 方法 A：直接复制

1. 下载或复制仓库中的 `analyze-solana-token-intel` 文件夹。
2. 将整个文件夹放入目标电脑的 Codex Skills 目录。

Windows 常见位置：

```text
%USERPROFILE%\.codex\skills\analyze-solana-token-intel
```

3. 重启 Codex 或重新打开会话。
4. 在新会话中明确调用 `$analyze-solana-token-intel`。

只复制 `analyze-solana-token-intel`，不要复制仓库根目录的 `.git`、测试输出或私人案例数据。

### 方法 B：继续开发

在 Codex 中打开整个仓库，并要求：

```text
先阅读仓库根目录 AGENTS.md，再继续优化 analyze-solana-token-intel。
不要安装 CLI、插件、npm/Python 包或要求环境变量；保持离线分析可用。
```

## 2. 最简单的使用方式

```text
使用 $analyze-solana-token-intel 分析这个 Solana 代币：

<合约地址>

分析前 30 持仓、流动性、关联钱包、关联币种、媒体信息、
交易异动和可能的操盘钱包。区分事实、推断和未知项。
```

推荐首次使用：

```text
使用 $analyze-solana-token-intel 对以下 Solana CA 做完整调查：

CA：<合约地址>
观察范围：创建至今
持仓范围：前 30

要求：
1. 核实币种身份及同名仿盘；
2. 分析市值、真实流动性和退出容量；
3. 排除池子、交易所、路由和销毁地址后计算集中度；
4. 分析前 30 钱包的首次资金来源、直接转账、Bundle 和共同持币；
5. 寻找值得继续调查的关联币种，但不要给出买入指令；
6. 重建 X、Pump.fun 和公开社区的早期传播时间线；
7. 检查同步交易、异常转账、加减池和集中卖出；
8. 对疑似关联钱包给出证据、反证、置信度和失效条件；
9. 列出数据缺口、监控地址和后续观察事件；
10. 所有关键判断附公开链接或交易签名。
```

## 3. 按研究目标调用

### 持仓和庄家钱包

```text
使用 $analyze-solana-token-intel 分析 <CA> 的前 50 持仓。
重点追踪共同资金来源、直接转账、收益归集、共同 Bundle、
共同参与的冷门币，并排除 CEX/LP/路由地址。
不要仅凭同一交易所入金判定同一控制人。
```

### 关联币种机会

```text
使用 $analyze-solana-token-intel 分析 <CA> 前 30 钱包持有或交易过的其他币。
过滤垃圾空投和低于 1000 美元的非重要仓位。
按共同持有人、共同开发者、共同资金源、资金轮动和早期盈利钱包排序。
输出调查候选，不输出买卖建议。
```

### 媒体和 KOL

```text
使用 $analyze-solana-token-intel 重建 <CA> 的媒体时间线。
查找首次完整 CA、项目方首帖、独立账号首帖、KOL 首帖、
删除内容、重复文案和互动异常，并对照发帖前后的钱包交易。
```

### 交易异动

```text
使用 $analyze-solana-token-intel 分析 <CA> 的交易异动。
重点检查同区块/同 Bundle 买入、5 秒内同步交易、循环买卖、
异常成交量、加减池、巨鲸拆仓和媒体事件后的集中退出。
```

## 4. 使用结构化案例数据

如果已经有持仓、钱包、交易和媒体数据，将其整理成
`references/report-schema.md` 定义的 JSON，然后运行：

```powershell
node analyze-solana-token-intel/scripts/analyze-case.mjs case.json --format markdown
```

输出 JSON：

```powershell
node analyze-solana-token-intel/scripts/analyze-case.mjs case.json --format json
```

该命令只依赖 Node.js 标准库，不需要运行 `npm install`。

## 5. 理解报告

报告中的结论应分为：

- `fact`：链上记录、原始帖子或可复核页面；
- `derived`：根据原始数据计算的集中度、比例和评分；
- `hypothesis`：钱包控制关系、项目动机或交易目的推测；
- `unknown`：数据受限或证据不足。

风险分数衡量结构性风险，不预测价格。  
“关联币种候选”只是下一步调查线索，不是投资推荐。

重点查看：

- 数据观察时间；
- 数据完整度；
- 扣除基础设施后的 Top 10；
- 市值/流动性比例；
- 强关联边的交易签名；
- 支持和反驳庄家假设的证据；
- 可能使结论失效的新事件。

## 6. 验证

运行内置确定性测试：

```powershell
node analyze-solana-token-intel/scripts/analyze-case.test.mjs
```

成功输出：

```text
analyze-case tests passed
```

测试文件是合成数据，不代表真实币种或实时市场状态。

## 7. 数据源与限制

Skill 可以读取公开链上浏览器、市场页面、X 搜索结果和用户提供的数据。付费或认证 API 只能作为可选增强。

当 X API、Solscan、Helius 等接口不可用时：

- 使用公开只读页面或用户导出的 JSON；
- 明确标记缺失数据；
- 降低数据完整度和结论置信度；
- 不把“无法获取”解释为“没有风险”。

## 8. 安全边界

- 不输入私钥、助记词、交易所 API Secret 或登录凭证；
- 不授权 Skill 自动交易；
- 不根据单一弱信号公开指控某地址属于庄家；
- 不把历史回看结果伪装成当时可获得的早期信号；
- 重要交易决策应独立复核原始链上证据。
