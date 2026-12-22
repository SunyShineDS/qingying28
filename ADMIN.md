# 轻盈 28 · 运营与远程维护说明

- 线上地址：<https://sunyshineds.github.io/qingying28/>
- 仓库：<https://github.com/SunyShineDS/qingying28>

## 一、发布方式

应用是纯静态 PWA，托管在 GitHub Pages。向 `main` 分支提交后，GitHub Pages 会自动更新。用户不需要重新安装；重新打开应用，或在“我的 → 检查更新”里拉取最新内容即可。

## 二、日常改内容：只改 `content.json`

**不需要改代码，也不需要重新发布。** 直接在 GitHub 网页打开 `content.json`，点编辑，改完提交即可。用户下次打开应用会通过网络优先拉取新内容；离线时继续用上一次缓存。

### 最常见的修改

**1. 发公告 / 紧急提示**

```json
"notice": "本周四手臂视频更换了链接，已更新，直接点开即可。"
```

或带按钮：

```json
"notice": {
  "text": "本周六直播跟练暂停一次。",
  "label": "查看说明",
  "url": "https://你的说明页面"
}
```

恢复无公告：改回 `"notice": null`。

**2. 更换视频（例如原视频下架）**

在 `videos` 里找到对应键（`arms` / `legs` / `yoga` / `walk` / `baduanjin` / `back` / `stretch` / `barre` / `fb0` / `fbA` / `fbB` / `upper` / `lower` / `cardio`），修改：

- `bvid`：B 站视频的 BV 号（例如 `BV1psW465EUY`）
- `title` / `owner` / `minutes` / `desc` / `tags` / `cues`：按需修改
- `cover`：保持 `covers/arms.jpg` 这种路径；如果换图，覆盖同名文件最省事

改完把 `version` 加一（例如 `2026-12-21.3`）。

**3. 改每周提示 / 每日安排**

- `weekInfo`：第 1–4 周的时长、强度、说明
- `weekDays`：**第 1–4 周各自的 7 天视频顺序**（现在改这个；`dayPlan` 只是旧字段/兜底）
- `dayPlan`：保留作兜底，新计划以 `weekDays` 为准
- `checkItems`：每日打卡项的 `key` / `label` / `sub`。**不要改 `workout` 等 key**，否则老用户的历史记录会对不上；改文案没问题。

**4. 动态调整逻辑**

- 每日状态（`status`）和练后反馈（`feedback`）保存在用户本机。
- 下一周显示“轻量版 / 按计划 / 状态不错”是前端规则算出的，不需要写在 `content.json` 里。
- 规则在 `app.js` 的 `getWeekModifier()`；要改判定阈值改那里，属于代码发版。
- 阶段说明与设计依据在 `app.js` 的 `DEFAULT_STAGE_GUIDE`；要改文案也是代码发版。

**5. 改完后检查**

- 必须是合法 JSON（不能有注释、结尾不能多逗号）
- 改完用手机或电脑打开线上地址，看“我的 → 检查内容更新”是否生效
- 如果改坏了：在 GitHub 的提交记录里回退这一次修改即可

## 三、代码层面的修复 / 更新

改 `app.js`、`styles.css`、`index.html`、图标或封面时：

1. 修改文件。
2. 把 `sw.js` 里的 `CACHE = 'qingying28-vN'` 版本号加一（不然老用户可能继续用旧缓存）。
3. 如果新增了封面/图标文件，把它加进 `sw.js` 的 `ASSETS` 列表。
4. 提交到 `main`。GitHub Pages 自动部署。
5. 用户重新打开应用；如果页面已开着，会在顶部看到“新版本已就绪 → 立即刷新”。

> 用户数据（打卡、体重、围度）只存在用户自己的手机浏览器里。发版不会清掉数据；但用户换手机/清缓存前应导出备份。

## 四、回滚

- 内容改坏：GitHub 上打开 `content.json` 的历史版本，回退到上一个 commit。
- 代码发坏：在 GitHub 的 Commits 里“Revert”该提交，或在本地 `git revert` 后推送。
- 紧急停用某个提示：把 `notice` 设为 `null`。

## 五、数据保护

- 存储键仍是 `qingying28.v1`；新版数据结构 `schemaVersion: 2`，加载时自动迁移。
- 迁移前自动备份到 `qingying28.backups.v1`，最多保留 5 份；升级、导入、清空前也会自动备份。
- 旧方案如果开始日期超过 28 天，新阶段从升级当天开始；旧开始日期保留在 `legacyStartDate`，旧记录仍按日期保留。
- 导入文件默认合并（同一天以文件为准），不再默认覆盖；“恢复备份”会先备份当前状态。
- 页面右上角版本更新通过 service worker 自动完成；发版后用户重新打开或点顶部“立即刷新”。

## 六、关于多用户

- 当前按**单用户**使用设计：无账号、无后端，数据保存在本机；没有做多人排行或教练后台。
- 公开链接可以被任何拿到地址的人使用；页面不含个人数据，视频链接和封面来自 B 站，版权归原作者。
- 如果以后需要“老师/教练看到打卡”或多人汇总，需要另加登录和后端数据库。
