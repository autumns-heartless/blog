<script setup lang="ts">
import { ref, computed, reactive, watch } from 'vue'
import { releaseFields } from './resource.js'
import type { SetupRules } from './types'
interface Row {
  asset: string
  category: string
  extra?: {
    releaseId: number
    tag: string
    fields: Record<string, string>
    title: string
    single: boolean
    filename: string
  }
}
const props = defineProps<{ entries: Row[]; repo: string; rules?: SetupRules }>()
const emit = defineEmits<{ busy: [value: boolean] }>()
const records = computed(() =>
  props.entries.filter(
    (r, i, list) =>
      r.extra &&
      r.extra.tag !== 'setup-2026-12-15' &&
      list.findIndex((x) => x.extra?.releaseId === r.extra?.releaseId) === i,
  ),
)
const groups = computed(() => [
  ...new Set([
    '开发工具',
    '后端环境',
    '前端环境',
    '系统工具',
    '开发资源',
    ...props.entries.map((r) => r.category),
  ]),
])
const id = ref(0)
const current = computed(() => records.value.find((x) => x.extra?.releaseId === id.value))
const edit = computed(() => current.value?.extra)
const form = reactive({
  title: '',
  category: '开发工具',
  method: '手动',
  winget: '',
  folder: '',
  home: '',
  note: '',
})
const file = ref<File>()
const code = ref('')
const busy = ref(false)
const status = ref('')
const success = ref('')
const picked = ref<HTMLInputElement>()
const local = 'http://127.0.0.1:18379'
const webUrl = computed(
  () => props.repo + (edit.value ? '/edit/' + encodeURIComponent(edit.value.tag) : '/new'),
)
function reset() {
  const e = edit.value
  const f = e?.fields || {}
  Object.assign(form, {
    title: e?.title || '',
    category: current.value?.category || '开发工具',
    method:
      !e || e.single
        ? f['安装方式'] === '解压'
          ? '解压'
          : f.winget && f['安装方式'] !== '手动'
          ? 'WinGet'
          : '手动'
        : '手动',
    winget: f.winget || '',
    folder: f['安装目录'] || '',
    home: f['官网'] || f['官方网站'] || '',
    note: f['说明'] || '',
  })
  file.value = undefined
  if (picked.value) picked.value.value = ''
  status.value = success.value = ''
}
watch(id, reset)
function another() {
  if (id.value) id.value = 0
  else reset()
}
const fields = computed(() => {
  try {
    const value = releaseFields(form)
    if (
      form.method === 'WinGet' &&
      Object.entries(props.rules?.packages || {}).some(
        ([key, p]) =>
          key !== current.value?.asset && p.id?.toLowerCase() === form.winget.trim().toLowerCase(),
      )
    )
      throw Error('此包已存在于一键装机中，可选手动保留其他版本。')
    if (
      form.method === '解压' &&
      (edit.value || file.value) &&
      !/\.zip$/i.test(edit.value?.filename || file.value?.name || '')
    )
      throw Error('解压只支持 ZIP 文件。')
    return { value }
  } catch (e) {
    return { error: (e as Error).message }
  }
})
function choose(event: Event) {
  file.value = (event.target as HTMLInputElement).files?.[0]
  if (file.value && !form.title) form.title = file.value.name.replace(/\.[^.]+$/, '').slice(0, 120)
  status.value = ''
}
async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    status.value = '已复制，可粘贴到 GitHub。'
  } catch {
    status.value = '请选中下方内容手动复制。'
  }
}
async function publish() {
  if (!fields.value.value || busy.value || success.value) return
  const attachment = file.value
  if (!edit.value && (!attachment?.size || attachment.size >= 2 ** 31)) {
    status.value = '请选择非空且小于 2 GB 的文件。'
    return
  }
  if (!/^\d{6}$/.test(code.value)) {
    status.value = '请输入助手窗口里的 6 位配对码。'
    return
  }
  busy.value = true
  emit('busy', true)
  status.value = '正在连接本机发布助手…'
  try {
    const meta = {
      ...fields.value.value,
      tag: edit.value?.tag || 'tool-' + Date.now(),
      releaseId: edit.value?.releaseId,
      filename: attachment?.name,
    }
    const ping = await fetch(local + '/status', {
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    })
    if (!ping.ok || !(await ping.json()).ready) throw Error()
    status.value = edit.value ? '正在保存发布信息…' : '正在上传，请保留本页和助手窗口…'
    const result = await fetch(local + '/publish', {
      method: 'POST',
      redirect: 'error',
      headers: {
        'X-Setup-Code': code.value,
        'X-Setup-Meta': encodeURIComponent(JSON.stringify(meta)),
        'Content-Type': 'application/octet-stream',
      },
      body: attachment || null,
    })
    const value = await result.json()
    if (!result.ok) {
      status.value = value.error || '发布未确认，请到 GitHub 检查。'
      return
    }
    if (!value.url?.startsWith(props.repo + '/tag/')) throw Error()
    success.value = value.url
    status.value = '已提交到 GitHub。同步完成后，点击顶部「刷新清单」查看。'
  } catch {
    status.value =
      '未确认发布结果。请检查助手是否运行、是否允许浏览器访问本机，并在 GitHub 核对后再试。'
  } finally {
    busy.value = false
    emit('busy', false)
  }
}
</script>
<template>
  <section class="manager">
    <div>
      <h2>维护装机资源</h2>
      <p>每条发布可以带多个附件，共用一组信息。原始备份单独保留。</p>
      <form @submit.prevent="publish">
        <fieldset :disabled="busy || !!success">
          <label class="wide">
            操作
            <select v-model="id">
              <option :value="0">新增一条发布</option>
              <option v-for="r in records" :key="r.extra!.releaseId" :value="r.extra!.releaseId">
                编辑 · {{ r.extra!.title }}（{{ r.extra!.tag }}）
              </option>
            </select>
          </label>
          <label>
            软件或资源名称
            <input v-model="form.title" maxlength="120" placeholder="例如 FinalShell" />
          </label>
          <label>
            分类
            <input
              v-model="form.category"
              maxlength="24"
              list="setup-groups"
              placeholder="选择或自定义"
            />
          </label>
          <datalist id="setup-groups"><option v-for="g in groups" :key="g" :value="g" /></datalist>
          <label>
            安装方式
            <select v-model="form.method" :disabled="edit && !edit.single">
              <option value="手动">手动下载</option>
              <option value="WinGet">WinGet 自动安装</option>
              <option value="解压">ZIP 解压到指定目录</option>
            </select>
          </label>
          <label>
            官网（可选）
            <input v-model="form.home" maxlength="400" placeholder="https://" />
          </label>
          <p class="wide" v-if="edit && !edit.single">
            修改会影响这条发布的所有附件。多附件请手动下载。
          </p>
          <template v-if="form.method === 'WinGet'">
            <label>
              WinGet 包 ID
              <input v-model="form.winget" maxlength="100" placeholder="发布者.包名" />
            </label>
            <p>
              在终端用 winget search 软件名 查询。同步后可在「一键装机」搜索并勾选，安装来源为
              WinGet。
            </p>
          </template>
          <label v-if="form.method !== '手动'" class="wide">
            安装目录
            <input v-model="form.folder" maxlength="180" placeholder="D:\Tools\Example" />
            <small>
              {{
                form.method === '解压'
                  ? '请使用未加密 ZIP，填写尚不存在的目录。同步后可在资源下载中获取解压脚本。'
                  : '仅对支持指定目录的软件填写，留空使用软件默认位置。'
              }}
            </small>
          </label>
          <label class="wide">
            说明（可选）
            <input v-model="form.note" maxlength="400" placeholder="用途、版本或恢复提示" />
          </label>
          <p class="wide" v-if="form.title && fields.error" role="alert">{{ fields.error }}</p>
        </fieldset>
        <details v-if="fields.value">
          <summary>查看并复制 GitHub 发布信息</summary>
          <pre>{{ fields.value.title }}</pre>
          <button type="button" @click="copy(fields.value.title)">复制标题</button>
          <pre>{{ fields.value.body }}</pre>
          <button type="button" @click="copy(fields.value.body)">复制说明</button>
        </details>
        <fieldset :disabled="busy || !!success" class="local">
          <h3 class="wide">用本机助手{{ edit ? '编辑' : '发布' }}</h3>
          <label class="wide" v-if="!edit">
            上传附件（单个，小于 2 GB）
            <input type="file" ref="picked" @change="choose" />
          </label>
          <p class="wide" v-else>只更新发布信息。替换或追加附件请在 GitHub 操作。</p>
          <label>
            助手配对码
            <input
              v-model.trim="code"
              inputmode="numeric"
              autocomplete="off"
              maxlength="6"
              placeholder="6 位数字"
            />
          </label>
          <button class="primary" type="submit" :disabled="!fields.value">
            {{ busy ? '处理中…' : edit ? '保存到 GitHub' : '发布到 GitHub' }}
          </button>
        </fieldset>
        <p role="status" v-if="status">{{ status }}</p>
        <template v-if="success">
          <a :href="success" target="_blank" rel="noopener noreferrer">查看发布记录 ↗</a>
          <button type="button" @click="another">继续新增</button>
        </template>
      </form>
    </div>
    <aside>
      <h3>直接在 GitHub 操作</h3>
      <p>
        无需助手。新增时创建一个未用过的标签，粘贴标题和说明，添加附件，点击 Publish
        release。编辑时保留原标签。
      </p>
      <a :href="webUrl" target="_blank" rel="noopener noreferrer">
        {{ edit ? '在 GitHub 编辑' : '去 GitHub 新建发布' }} ↗
      </a>
      <h3>从这里上传</h3>
      <p>Windows 电脑需有 Node.js 20 或更高版本，且 Git 已登录可写入仓库的账号。</p>
      <a
        :href="repo.replace(/\/releases$/, '') + '/archive/refs/heads/main.zip'"
        target="_blank"
        rel="noopener noreferrer"
      >
        下载含助手的仓库 ZIP ↗
      </a>
      <p>解压并双击「启动资源管理.cmd」，保留窗口，填入配对码。如果浏览器询问，允许访问本机。</p>
      <h3>何时能看见更新？</h3>
      <p>
        发布或编辑后由 GitHub 自动同步。只改附件时，可手动运行同步，也可等每 6
        小时一次的定时检查。刷新清单会清空当前表单。
      </p>
      <a
        :href="repo.replace(/\/releases$/, '') + '/actions/workflows/sync.yml'"
        target="_blank"
        rel="noopener noreferrer"
      >
        查看同步记录或 Run workflow ↗
      </a>
    </aside>
  </section>
</template>
<style scoped>
.manager {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: 36px;
  margin-top: 30px;
  font-size: 14px;
  line-height: 1.7;
  overflow-wrap: anywhere;
}
.manager > div,
fieldset,
label {
  min-width: 0;
}
h2,
h3,
label {
  font-weight: 600;
}
h2 {
  font-size: 22px;
}
h3 {
  font-size: 16px;
}
p,
small {
  color: var(--sub);
  margin: 6px 0;
  font-weight: 400;
}
small {
  font-size: 13px;
}
fieldset {
  border: none;
  padding: 0;
  margin: 20px 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  align-items: start;
}
input,
select,
pre {
  display: block;
  width: 100%;
  border: 1px solid var(--rule);
  padding: 10px;
  border-radius: 8px;
  margin-top: 5px;
  font-weight: 400;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}
pre {
  white-space: pre-wrap;
}
input:focus,
select:focus {
  outline: 2px solid var(--blue);
}
select {
  appearance: auto;
}
.wide {
  grid-column: 1/-1;
}
.local {
  border-top: 1px solid var(--rule);
  padding-top: 18px;
}
aside {
  padding: 22px;
  align-self: start;
  border-radius: 16px;
  background: var(--wash);
}
aside h3:not(:first-child) {
  margin-top: 24px;
}
a,
button,
summary {
  font-weight: 600;
  color: var(--blue);
  cursor: pointer;
}
button.primary {
  color: white;
  background: #345bd7;
  border-radius: 9px;
  align-self: end;
  padding: 11px;
}
button:disabled {
  opacity: 0.55;
  cursor: default;
}
[role='alert'] {
  color: var(--vp-c-danger-1);
}
a:hover,
summary:hover {
  text-decoration: underline;
}
@media (max-width: 800px) {
  .manager {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
}
@media (max-width: 530px) {
  fieldset {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }
}
</style>
