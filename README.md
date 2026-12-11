# Starlight Gatherer · Waline 评论服务端

留言墙（`/message-wall`）的评论后端。负责存储、接口防刷/反垃圾、后台管理，
并通过 `waline-plugin-llm-reviewer` 用大模型对每条留言自动审核为 **approved / waiting / spam** 三态。

## 部署（Vercel）

1. 在 Vercel 新建项目，根目录指向此 `waline/` 文件夹。
2. 配置环境变量（见 `.env.example`）：数据库、`AKISMET_KEY=false`、`OPENAI_*` 以及**自定义** `OPENAI_PROMPT`。
3. 部署后访问 `/ui` 注册管理员（首位注册者为管理员），即可在后台查看/删除/审核评论。
4. 把部署得到的服务地址填到站点 `starlight-gatherer-web` 的 `NEXT_PUBLIC_WALINE_SERVER_URL`。

## 审核三态

| 模型输出 | Waline 状态 | 站内表现 |
|---|---|---|
| `approved` | approved | 立即展示在留言墙 |
| `waiting`（含异常/超时兜底） | waiting | 不展示，进后台待审队列，管理员可放行 |
| `spam` | spam | 不展示，后台标记为垃圾，可删除 |

> ⚠️ 三态依赖自定义 `OPENAI_PROMPT`。插件默认提示词只产出 `approved`/`spam` 两态。
> 管理员本人发布的评论会跳过审核。

## 本地运行

在 `waline/` 目录下使用 Node.js 22.9 或更新版本。首次使用 SQLite 时，从 [Waline 官方仓库](https://github.com/walinejs/waline/blob/main/assets/waline.sqlite) 下载 `waline.sqlite` 到当前目录。在 `.env` 中设置 `SQLITE_PATH=.` 和随机生成的 `JWT_TOKEN`，并配置审核插件所需的 `OPENAI_*`。已有 `.env` 时直接编辑，首次配置可从 `.env.example` 复制。

```sh
npm install
npm start
```

服务默认监听 `http://127.0.0.1:8360`，可在 `.env` 中通过 `HOST` 和 `PORT` 覆盖。管理后台位于 `http://127.0.0.1:8360/ui`。本地默认使用空的第三方登录服务列表，可通过 `OAUTH_URL` 指定实际的 OAuth 服务。

在 `starlight-gatherer-web` 的本地环境文件中设置 `NEXT_PUBLIC_WALINE_SERVER_URL=http://127.0.0.1:8360`，然后重启前端开发服务。可以直接请求留言列表验证连接。

```sh
curl "http://127.0.0.1:8360/api/comment?path=%2Fmessage-wall&page=1&pageSize=10"
```
