# 团队 AI 提示词库 · 本机试用

基于 [prompts.chat 的 Compose 配置](https://github.com/f/prompts.chat/blob/main/compose.yml) 整理。此包不含镜像、真实账号或任何生产凭据。先用虚构数据试用。首次启动需要能访问 GHCR 和 Docker Hub，后续团队部署见文末。若要求完全离线，请运维先审查镜像、外部请求与网络策略。

## 1. 启动

Windows 安装并启动支持 Linux 容器的 Docker Desktop，或使用已装好 Docker Engine 和 Compose v2 的 Linux 主机。建议试用环境准备 2 核、4 GB 内存和 10 GB 可用磁盘。仅从运行服务的机器访问。请使用较新版本的 Docker，并检查主机防火墙。

解压到空目录，在包含 compose.yml 的目录打开 PowerShell，执行以下命令。若公司限制脚本运行，请按内部流程审核后运行，无需更改全局执行策略。

```powershell
docker compose version
.\init.ps1
docker compose config --quiet
docker compose up -d
docker compose ps
Invoke-RestMethod http://127.0.0.1:4444/api/health
```

Linux 用户改用以下命令。只在新目录初始化一次，已有 .env 时不要重置密码。

```bash
umask 077
if [ ! -e .env ]; then
  printf 'TEAM_DB_PASSWORD=%s\nTEAM_AUTH_SECRET=%s\nTEAM_URL=http://127.0.0.1:4444\nTEAM_SIGNUP=true\nTEAM_MCP=false\n' "$(openssl rand -hex 32)" "$(openssl rand -hex 32)" > .env
fi
docker compose config --quiet && docker compose up -d
docker compose ps
curl -fsS http://127.0.0.1:4444/api/health
```

初次启动需拉取镜像和迁移数据库。等健康检查返回 healthy 和 connected 后再使用。若失败，运行 `docker compose logs --tail=80 app db` 核对镜像、迁移或连接错误。不要公开日志、渲染后的 Compose 配置或 .env。保留 .env 并限制其访问权限，数据库卷初始化后只改 .env 不会同步修改数据库密码。

## 2. 建立账号

1. 在本机打开 http://127.0.0.1:4444/register 。用独立邮箱和强密码建立试用管理员候选账号，用户名填 team_owner。另建一个普通测试账号。此时仅回环访问，尚未向内网开放。
2. 首个注册用户默认是 USER。如果需要管理权限，由数据库维护人员在本机执行 `docker compose exec db psql -U prompts -d prompts`，先核实候选账号。仅适用于新建试用库，若已有同名用户或身份有疑问，停止授权。

```sql
SELECT id, username, email, role FROM users WHERE username='team_owner';
```

3. 确认邮箱属于本人，再把下一行的 owner@example.invalid 改为查询得到的真实邮箱。必须只返回一个已核对的账号。输入 `\q` 退出，网页注销后重新登录。

```sql
UPDATE users SET role='ADMIN'
WHERE username='team_owner' AND email='owner@example.invalid' AND role='USER'
RETURNING username, role;
```

4. 用文本编辑器把 .env 里的 TEAM_SIGNUP=true 改为 TEAM_SIGNUP=false，保存。运行 `docker compose up -d --force-recreate app`，等待应用重新就绪。Windows 运行 `.\check.ps1` 核对健康状态和注册接口的 403 响应。Linux 可用 `curl -i -H 'Content-Type: application/json' -d '{}' http://127.0.0.1:4444/api/auth/register` 核对。该检查不会创建用户。
5. 后续新增成员时，先限制到受邀人员或公司身份网关内，再短时开放注册。关注册仅限制注册行为，不能保护可公开读取的条目。

## 3. 建第一批内容

在 /prompts 页面点击 Create Prompt 或打开 /prompts/new。将 templates 里的文件逐项录入，标题用文件名，正文用文件内容，把方括号替换为实际信息。八个文件没有自动导入。先用已有分类或标签，统一使用文件名里的分类名。正式条目加上适用项目、维护人、验证日期和版本；状态用草稿、试用、已验证、废弃。

第一轮用两个账号测试：作者能保存私有草稿，另一个普通用户无法读取；发布一份无敏感信息的共享模板，另一个账号能搜索、复制、提交修改建议。再由负责人复核版本和修改记录。不要默认普通用户具有部门级隔离，也不要把标签当权限。正式的 Skill 存公司 Git，平台只保存说明和固定版本链接。示例 08 是索引卡，不是可执行技能。

## 4. 从试用转到公司内部

- 在公司服务器用独立环境部署。先核实镜像版本和依赖，再在 .env 设置 TEAM_IMAGE=ghcr.io/f/prompts.chat@sha256:实际摘要，固定测试过的版本。不要在生产环境盲目拉取 latest。数据库镜像也要纳入更新和回滚计划。
- 保留 127.0.0.1:4444 绑定和不发布数据库端口的配置。由同一主机上的 Nginx 或公司网关反代到该地址，配公司内网 DNS、HTTPS、VPN 或内网访问限制及员工身份认证。网关位于容器内时需另行配置私有容器网络。由网关覆盖 Host 与 X-Forwarded-Proto 等转发头，限制允许的域名。把 TEAM_URL 改为实际 HTTPS 地址并重建 app。网关认证和应用内账号是两层登录，单点登录需要另行集成。
- 对所有页面与 API 实施访问控制。未接 MCP 时在网关封闭 /api/mcp 及其子路径，不能仅依赖应用开关。上线前用未登录浏览器和无凭据请求检查 /prompts、/api/prompts、/api/mcp 及具体共享条目地址，应被拒绝或跳转到公司登录页，不应返回内部数据。外网无法连接，非授权员工无法直接绕过网关。
- 要接 Codex 时，先建立适用于非浏览器客户端的网关认证方案并核对应用 API Key 的转发方式。不要让网关的 Authorization 和应用的 Bearer 凭据相互覆盖。设 TEAM_MCP=true，重建应用，测试自己的 /api/mcp。团队只读场景需要单独限制写工具，不能靠提示词约束权限。只允许公司批准的模型处理内部内容。
- 对团队库做定期异机加密备份。以下命令只备份数据库，另需妥善保管配置、密钥和外部附件。用新文件名避免覆盖。备份完成后在隔离环境实际演练恢复，不能仅凭文件存在判断成功。

```bash
docker compose exec -T db pg_dump -U prompts -d prompts -Fc -f /tmp/pilot-01.dump
docker compose cp db:/tmp/pilot-01.dump ./pilot-01.dump
docker compose exec -T db pg_restore -l /tmp/pilot-01.dump
```

停止试用用 `docker compose stop`，重新启动用 `docker compose up -d`。不要使用会删除数据卷的 down -v。

参考 [Docker 指南](https://github.com/f/prompts.chat/blob/main/DOCKER.md) · [注册接口](https://github.com/f/prompts.chat/blob/main/src/app/api/auth/register/route.ts) · [数据模型](https://github.com/f/prompts.chat/blob/main/prisma/schema.prisma) · [MCP 文档](https://prompts.chat/docs/api)。
