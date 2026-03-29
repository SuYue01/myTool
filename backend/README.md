# Backend

基于 `Node.js + Express + Prisma + MySQL` 的后端服务，专门适配当前求职投递管理前端。

## 技术栈

- `Node.js 20+`
- `Express`
- `TypeScript`
- `Prisma`
- `MySQL 8`
- `JWT + bcryptjs`

## 功能范围

- 用户注册、登录、获取当前用户
- 投递记录 CRUD
- 列表筛选、排序、分页
- 状态快捷更新、复制记录
- 时间轴接口
- 首页统计、提醒、日历、近期安排接口
- 提醒已读持久化

## 启动步骤

1. 安装依赖

```bash
cd /Users/susu/Desktop/ai-project/MyTool/backend
npm install
```

2. 复制环境变量

```bash
cp .env.example .env
```

把 `.env` 里的 `DATABASE_URL` 改成你自己的 MySQL 账号密码，不要直接保留模板里的 `YOUR_MYSQL_PASSWORD`。
如果密码里包含 `@`、`#`、`:`、`/` 这类特殊字符，需要先做 URL 编码。

3. 准备 MySQL 数据库，例如新建 `job_tracker`

4. 生成 Prisma Client 并执行已有迁移

```bash
npm run prisma:generate
npm run prisma:deploy
```

如果你后面继续改表结构，再用下面的命令创建新迁移：

```bash
npm run prisma:migrate -- --name your_change_name
```

5. 可选：写入演示数据

```bash
npm run db:seed
```

6. 启动开发服务

```bash
npm run dev
```

## 默认接口前缀

`/api/v1`

## 主要接口

### 鉴权

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`

### 投递记录

- `GET /api/v1/records`
- `GET /api/v1/records/:id`
- `POST /api/v1/records`
- `PUT /api/v1/records/:id`
- `PATCH /api/v1/records/:id/status`
- `POST /api/v1/records/:id/duplicate`
- `GET /api/v1/records/:id/timeline`
- `DELETE /api/v1/records/:id`

### 看板

- `GET /api/v1/dashboard/summary`
- `GET /api/v1/dashboard/calendar`
- `GET /api/v1/dashboard/reminders`
- `PATCH /api/v1/dashboard/reminders/:reminderId/read`
- `POST /api/v1/dashboard/reminders/read-all`

## 前端联调建议

- 前端登录后把 `accessToken` 存到本地
- 请求头统一带上 `Authorization: Bearer <token>`
- 现有 Pinia 中 `localStorage` 的逻辑可以逐步替换成 API 请求
- 前端原有的统计、提醒、日历计算逻辑仍可保留作为兜底
