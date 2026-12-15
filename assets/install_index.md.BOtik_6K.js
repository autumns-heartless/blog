import{d as ne,o,c as s,j as e,k as w,a as C,a4 as I,a5 as D,F as O,C as U,ay as Q,t as i,e as x,p as L,h as A,_ as te,q as fe,ad as de,ax as oe,Z as le,a8 as $e,v as me,a1 as ke,E as Y,ar as K,b as ye,n as se}from"./chunks/framework.DMRs1T3j.js";import{u as be}from"./chunks/usePrivateCollection.DnjSwfd8.js";import"./chunks/theme.DgkjnG8S.js";function ge(g,d){const r=new Set;for(const[$,f]of Object.entries(d.packages)){if(!g.some(S=>S.asset===$&&(S.installable||/\.(exe|msi)$/i.test($))))throw Error("无效的安装包");if(f.id){if(!/^[a-zA-Z0-9][\w.-]{1,99}$/.test(f.id)||r.has(f.id))throw Error("无效或重复的 WinGet ID");r.add(f.id)}if(f.folder&&q(d.root+"\\"+f.folder),f.common&&!f.id)throw Error("常用方案缺少包名")}return d}function q(g){const d=g.split("\\");if(g.length>180||!/^[A-Za-z]:$/.test(d.shift())||d.length<1||d.some(r=>!/^[\p{L}\d_][\p{L}\d_ .()-]*$/u.test(r)||/[. ]$/.test(r)||/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(r))||/^(windows|programdata|users|program files( \(x86\))?)$/i.test(d[0]))throw Error("请使用本地磁盘上的独立软件目录，检查盘符、空格及特殊字符。");return g}function we(g,d,r,$,f,S=!1){ge(g,d);const h=[];return g.filter(u=>r.includes(u.asset)).map(({asset:u,name:p})=>{const P=d.packages[u]||{},W=S&&P.offline===!1?"":P.id||"",V=P.folder||"",T=P.path||(V?$.replace(/\\$/,"")+"\\"+V:""),y=S||!W||!P.location?"":f[u]??T;if(y){const c=q(y).toLowerCase()+"\\";if(h.some(E=>E.startsWith(c)||c.startsWith(E)))throw Error("每款软件需要独立的安装目录，请检查重复或嵌套路径。");h.push(c)}return{name:p,id:W,path:y,manual:!W,asset:u,suggested:T}})}function xe(g,d,r,$={}){const f=d.map(({id:h,name:_,path:u,manual:p})=>({kind:p?"manual":r?"download":"install",id:h,name:_,path:r?"":u}));if(!r){if($.volta)for(const h of["node","pnpm"]){if(!/^\d+\.\d+\.\d+$/.test($[h]))throw Error("请填写完整的 Node.js 和 pnpm 版本号。");f.push({kind:"volta",name:h,id:h+"@"+$[h]})}if($.git){if(!/^[\p{L}\d_][\p{L}\d_. -]{0,79}$/u.test($.user)||!/^[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test($.email))throw Error("请填写有效的 Git 用户名和邮箱。");f.push({kind:"git",name:"Git 用户名",id:"user.name",value:$.user},{kind:"git",name:"Git 邮箱",id:"user.email",value:$.email})}if($.code){const h=[...new Set($.extensions.trim().split(/[\s,，]+/))];if(!h.every(_=>/^[a-z0-9][\w-]*\.[a-z0-9][\w-]*$/i.test(_)))throw Error("扩展 ID 格式为 发布者.扩展名，多项用空格分隔。");for(const _ of h)f.push({kind:"extension",name:_,id:_})}}if(!f.some(h=>h.kind!=="manual"))throw Error("请先选择可批量处理的软件或开发环境任务。");const S=JSON.stringify(f,null,2).replace(/['\u2018-\u201b]/g,h=>"\\u"+h.charCodeAt(0).toString(16).padStart(4,"0"));return"\uFEFF"+g.replace("__TASKS__",()=>S).replace(/\r?\n/g,`\r
`)}const Pe="D:\\02_BackendEnv",ee=[{key:"jdk",name:"Temurin JDK 8",id:"EclipseAdoptium.Temurin.8.JDK",folder:"java\\temurin-8",command:"javac.exe",bin:"bin\\javac.exe",note:"WinGet 安装 JDK 8，检查 Java 编译器。"},{key:"maven",name:"Maven 3.9.12",folder:"maven\\apache-maven-3.9.12",command:"mvn.cmd",bin:"bin\\mvn.cmd",note:"校验 Apache 官方 ZIP，需先具备 JDK。"},{key:"python",name:"Python 3.12",id:"astral-sh.uv",folder:"python\\uv",command:"python3.12.exe",note:"uv 使用默认位置，按 3.12 系列安装 Python。"},{key:"mysql",name:"MySQL 8.4",id:"Oracle.MySQL",folder:"mysql\\mysql-8.4",bin:"bin\\mysqld.exe",command:"mysqld.exe",ports:[3306],service:"mysql|mariadb",note:"使用 8.4 系列安装包，配置时保留原有数据库。"},{key:"redis",name:"Memurai Developer",id:"Memurai.MemuraiDeveloper",folder:"redis\\memurai-4.3",bin:"memurai.exe",command:"memurai.exe",ports:[6379],service:"memurai|redis",note:"Redis 兼容服务，仅供开发。版本以 WinGet 为准。"},{key:"postgres",name:"PostgreSQL 16",id:"PostgreSQL.PostgreSQL.16",folder:"postgresql\\16",bin:"pgsql\\bin\\postgres.exe",command:"postgres.exe",ports:[15432,5432],service:"postgres",note:"默认端口 5432，也检查自定义端口 15432。"}];function ae(g,d){const r=q(d.trim().replace(/\\$/,"")),$=ee.filter(f=>g.includes(f.key));if(!$.length)throw Error("请至少选择一项后端环境。");return $.map(f=>({...f,path:q(r+"\\"+f.folder)}))}function Se(g,d,r,$){const f=ae(d,r),S=JSON.stringify(f,null,2),[h,_]=g.split("# --- INSTALL ---");if(!_||!h.includes("__TOOLS__"))throw Error("脚本模板不完整。");const u=ae(["jdk"],r)[0];return"\uFEFF"+(h.replace("__TOOLS__",()=>S)+($?_.replace("__JDK__",()=>u.path):"")).replace(/\r?\n/g,`\r
`)}const _e=`# Windows x64 · PowerShell 5.1 / 7
# 检查程序路径、服务和本机监听端口，不访问数据库内容。
param([switch]$Preview)
$ErrorActionPreference = 'Stop'
$tools = @('__TOOLS__' | ConvertFrom-Json)

function Find-BackendFile($tool) {
    if ($tool.key -eq 'python') {
        $dir = $tool.path
        if (Test-Path -LiteralPath $dir -PathType Container) {
            foreach ($child in Get-ChildItem -LiteralPath $dir -Directory -Filter 'cpython-3.12*-windows-*') {
                $exe = Join-Path $child.FullName 'python.exe'
                if (Test-Path -LiteralPath $exe -PathType Leaf) { return $exe }
            }
        }
    } else {
        $exe = Join-Path $tool.path $tool.bin
        if (Test-Path -LiteralPath $exe -PathType Leaf) { return $exe }
    }
    $command = Get-Command $tool.command -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($command -and $command.Source -notlike '*\\Microsoft\\WindowsApps\\*') { return $command.Source }
    if ($tool.key -eq 'python') {
        foreach ($key in 'HKCU:\\Software\\Python\\PythonCore\\3.12\\InstallPath','HKLM:\\Software\\Python\\PythonCore\\3.12\\InstallPath') {
            if (Test-Path $key) {
                $exe = (Get-Item $key).GetValue('ExecutablePath')
                if ($exe -and (Test-Path -LiteralPath $exe -PathType Leaf)) { return $exe }
            }
        }
    }
}

function Get-BackendState($tool) {
    $flags = @()
    $exe = Find-BackendFile $tool
    if ($exe) {
        $version = (Get-Item -LiteralPath $exe).VersionInfo.ProductVersion
        $flags += "程序 $exe $version"
    }
    if ($tool.ports) {
        $services = @(Get-CimInstance -ClassName Win32_Service -Property Name,State |
            Where-Object { $_.Name -match $tool.service })
        foreach ($s in $services) { $flags += "服务 $($s.Name) $($s.State)" }
        $ports = [Net.NetworkInformation.IPGlobalProperties]::GetIPGlobalProperties().GetActiveTcpListeners().Port
        foreach ($port in $tool.ports) {
            if ($ports -contains $port) { $flags += "端口 $port 有监听" }
            else { Write-Host "$($tool.name) 端口 $port 未监听" }
        }
    }
    if (!$exe -and (Test-Path -LiteralPath $tool.path)) { $flags += '指定位置已存在，请核对' }
    if ($flags.Count) { return $flags -join '；' }
}

$pending = @()
foreach ($tool in $tools) {
    try {
        $state = Get-BackendState $tool
        if ($state) { Write-Host "[$($tool.name)] 已有迹象，跳过安装。$state" }
        else {
            Write-Host "[$($tool.name)] 未检测到。参考目录 $($tool.path)"
            $pending += $tool
        }
    } catch { Write-Warning "[$($tool.name)] 检查失败，跳过。$($_.Exception.Message)" }
}
Write-Host '端口监听不能证明数据库可登录，未检测到也可能是自定义路径或版本。'
# --- INSTALL ---
if ($Preview -or !$pending.Count) { return }
if ((Read-Host '只处理以上未检测到的项。核对许可及目录后输入 YES 继续') -cne 'YES') { return }
if (![Environment]::Is64BitOperatingSystem) { throw '需要 Windows x64。' }

function Invoke-BackendWinGet([string[]]$Options) {
    & winget.exe @Options | Out-Host
    if ($LASTEXITCODE -ne 0) { throw "WinGet 返回 $LASTEXITCODE，请核对软件源和许可。" }
}

function Add-BackendHome($name, $path) {
    $current = [Environment]::GetEnvironmentVariable($name, 'User')
    if ($current -and $current -ne $path) { Write-Warning "$name 已配置，请自行核对。"; return }
    [Environment]::SetEnvironmentVariable($name, $path, 'User')
    $bin = Join-Path $path 'bin'
    $old = [Environment]::GetEnvironmentVariable('Path','User')
    if (($old -split ';') -notcontains $bin) {
        [Environment]::SetEnvironmentVariable('Path', ($old + ';' + $bin).TrimStart(';'), 'User')
    }
}

function Install-BackendMaven($dest) {
    $compiler = Find-BackendFile $jdk
    if (!$compiler) { throw '未找到 javac，请先安装 JDK 后再试。' }
    $temp = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString('N') + '.zip')
    $source = 'https://archive.apache.org/dist/maven/maven-3/3.9.12/binaries/apache-maven-3.9.12-bin.zip'
    $expected = '0ef0d074761a55e7b982fd7f2cd6ea2da028289c73156ebd488c0513efbff8a64ac5bc0c11c3b8bbced930ce15238ecef344b0e065ae54f7cdca8c86cf39e736'
    try {
        Invoke-WebRequest -UseBasicParsing -Uri $source -OutFile $temp -TimeoutSec 300
        if ((Get-FileHash -LiteralPath $temp -Algorithm SHA512).Hash -ne $expected) { throw 'Maven 校验失败。' }
        $parent = Split-Path -Parent $dest
        if (Test-Path -LiteralPath $dest) { throw '目录已存在。' }
        Expand-Archive -LiteralPath $temp -DestinationPath $parent
        if (!(Test-Path -LiteralPath (Join-Path $dest 'bin\\mvn.cmd'))) { throw '未找到 Maven 启动文件。' }
        Add-BackendHome 'MAVEN_HOME' $dest
    } finally { if (Test-Path -LiteralPath $temp) { Remove-Item -LiteralPath $temp } }
}

function Start-BackendWizard($tool) {
    Write-Host "请在向导中确认位置及端口。参考路径 $($tool.path)，请勿选已有数据目录。"
    if ((Read-Host "只下载并打开 $($tool.name) 安装向导？输入 OPEN 继续") -cne 'OPEN') { return }
    $dest = Join-Path $env:TEMP ('backend-' + [guid]::NewGuid().ToString('N'))
    $opts = @('download','--exact','--id',$tool.id,'--source','winget','--architecture','x64',
        '--download-directory',$dest,'--skip-dependencies')
    if ($tool.key -eq 'mysql') {
        $versions = & winget.exe show --exact --id $tool.id --source winget --versions
        if ($LASTEXITCODE -ne 0) { throw 'MySQL 版本查询失败。' }
        $selected = $versions | ForEach-Object { $_.Trim() } | Where-Object { $_ -match '^8\\.4\\.\\d+$' } |
            Sort-Object { [version]$_ } -Descending | Select-Object -First 1
        if (!$selected) { throw '未找到 MySQL 8.4，请在官网选择。' }
        $opts += @('--version',$selected)
    }
    Invoke-BackendWinGet $opts
    $files = @(Get-ChildItem -LiteralPath $dest -Recurse -File | Where-Object { $_.Extension -in '.exe','.msi' })
    if ($files.Count -ne 1) { throw "未找到唯一的安装器，请检查 $dest" }
    $file = $files[0].FullName
    if ((Get-AuthenticodeSignature -LiteralPath $file).Status -ne 'Valid') { throw '安装器签名未通过，已取消。' }
    if (Get-BackendState $tool) { throw '环境已变化，取消打开向导。' }
    Write-Host "安装包已保存到 $file"
    $proc = Start-Process -FilePath $file -Wait -PassThru
    if ($proc.ExitCode -ne 0) { throw "向导退出码 $($proc.ExitCode)" }
    Write-Host '向导已关闭，请重新运行检查。'
}

$jdk = $tools | Where-Object { $_.key -eq 'jdk' }
if (!$jdk) { $jdk = [pscustomobject]@{ key='jdk'; command='javac.exe'; path='__JDK__'; bin='bin\\javac.exe' } }
foreach ($tool in $pending) {
    try {
        if (Get-BackendState $tool) { Write-Warning '环境已变化，跳过。'; continue }
        if ($tool.ports) { Start-BackendWizard $tool; continue }
        if (!(Test-Path -LiteralPath ([IO.Path]::GetPathRoot($tool.path)))) { throw '目标盘不存在，请修改根目录。' }
        $dest = $tool.path
        switch ($tool.key) {
            'jdk' {
                Invoke-BackendWinGet @('install','--exact','--id',$tool.id,'--source','winget','--architecture','x64',
                    '--location',$dest,'--no-upgrade','--silent')
                if (!(Test-Path -LiteralPath (Join-Path $dest $tool.bin))) { throw 'JDK 未在预期位置出现，请检查安装器实际路径。' }
                Add-BackendHome 'JAVA_HOME' $dest
            }
            'maven' { Install-BackendMaven $dest }
            'python' {
                if (!(Get-Command uv.exe -ErrorAction SilentlyContinue)) {
                    Invoke-BackendWinGet @('install','--exact','--id',$tool.id,'--source','winget','--no-upgrade','--silent')
                    $env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
                }
                & uv.exe python install 3.12 --install-dir $dest
                if ($LASTEXITCODE -ne 0 -or !(Find-BackendFile $tool)) { throw 'Python 3.12 未检测到，请检查 uv 输出。' }
            }
        }
        Write-Host "[$($tool.name)] 已检测到程序。请重开终端再检查。"
    } catch { Write-Warning "[$($tool.name)] $($_.Exception.Message)" }
}
`,Ce={class:"backend"},Ee={class:"bar"},Te={class:"base"},Ie={class:"tools"},Le=["aria-label","value"],Oe={class:"note"},Ge={"aria-live":"polite"},Ae={key:0},Me={key:1},We={key:2,role:"alert"},He=["disabled"],je=["disabled"],De={class:"bar"},Ve={id:"backend-dialog-title"},Fe={key:0},Ue={key:1},Ne={key:1},Re={role:"status"},ze=ne({__name:"BackendSetup",setup(g){const d=ee.map(y=>y.key),r=L([...d]),$=L(Pe),f=L(),S=L(!1),h=L(""),_=L(""),u=A(()=>S.value?"setup-backend.ps1":"check-backend.ps1"),p=A(()=>ee.filter(y=>y.ports&&r.value.includes(y.key)).length),P=A(()=>{try{return ae(r.value,$.value),""}catch(y){return y.message}});function W(y){var c;P.value||(S.value=y,h.value="",_.value=Se(_e,r.value,$.value,y),(c=f.value)==null||c.showModal(),f.value&&(f.value.scrollTop=0))}async function V(){try{await navigator.clipboard.writeText(`& {\r
`+_.value.trim()+`\r
}`),h.value="已复制。请在 Windows PowerShell 中粘贴。"}catch{h.value="无法访问剪贴板，请下载脚本文件。"}}function T(){const y=document.createElement("a");y.href=URL.createObjectURL(new Blob([_.value],{type:"text/plain;charset=utf-8"})),y.download=u.value,y.click(),setTimeout(()=>URL.revokeObjectURL(y.href),1e4),h.value="已请求下载，请在下载目录查看。"}return(y,c)=>(o(),s("section",Ce,[e("div",null,[e("div",Ee,[c[7]||(c[7]=e("h2",null,"后端开发环境",-1)),e("div",null,[e("button",{onClick:c[0]||(c[0]=E=>r.value=[...w(d)])},"全选"),e("button",{onClick:c[1]||(c[1]=E=>r.value=[])},"清空")])]),c[9]||(c[9]=e("p",null,"先检查现有环境，再为缺少的组件生成安装脚本。",-1)),e("label",Te,[c[8]||(c[8]=C(" 环境根目录 ",-1)),I(e("input",{type:"text","onUpdate:modelValue":c[2]||(c[2]=E=>$.value=E),spellcheck:"false"},null,512),[[D,$.value]])]),e("div",Ie,[(o(!0),s(O,null,U(w(ee),E=>(o(),s("label",{key:E.key,class:"tool"},[I(e("input",{type:"checkbox","aria-label":E.name,"onUpdate:modelValue":c[3]||(c[3]=H=>r.value=H),value:E.key},null,8,Le),[[Q,r.value]]),e("span",null,[e("b",null,i(E.name),1),e("small",null,i(E.ports?"安装向导":"自动安装"),1),e("span",Oe,i(E.note),1),e("code",null,i(E.ports?"参考目录  ":"")+i($.value.trim().replace(/\\$/,""))+"\\"+i(E.folder),1)])]))),128))])]),e("aside",null,[c[10]||(c[10]=e("h2",null,"执行计划",-1)),e("p",Ge," 已选 "+i(r.value.length)+" 项，自动安装 "+i(r.value.length-p.value)+" 项，安装向导 "+i(p.value)+" 项。 ",1),c[11]||(c[11]=e("p",null," 检测到已有程序、目标目录、相关服务或端口占用时会跳过。不会自动导入数据、初始化数据库或改动服务。 ",-1)),p.value?(o(),s("p",Ae," 数据库和缓存使用安装器默认位置。需要指定目录、端口和密码时，请在向导中设置。 ")):x("",!0),r.value.includes("maven")&&!r.value.includes("jdk")?(o(),s("p",Me," 只安装 Maven 时，请确保已有 JDK。 ")):x("",!0),P.value?(o(),s("p",We,i(P.value),1)):x("",!0),e("button",{class:"action",disabled:!!P.value,onClick:c[4]||(c[4]=E=>W(!1))},"生成检查脚本",8,He),e("button",{class:"action primary",disabled:!!P.value,onClick:c[5]||(c[5]=E=>W(!0))},"生成安装脚本",8,je),c[12]||(c[12]=e("p",null,"适用于 Windows x64。检查和安装都在你的电脑上执行，网页不会读取本机环境。",-1))]),e("dialog",{ref_key:"preview",ref:f,"aria-labelledby":"backend-dialog-title"},[e("div",De,[e("h2",Ve,i(S.value?"安装后端环境":"检查后端环境"),1),e("button",{"aria-label":"关闭后端脚本",onClick:c[6]||(c[6]=E=>{var H;return(H=f.value)==null?void 0:H.close()})},"关闭")]),e("p",null,i(w(ee).filter(E=>r.value.includes(E.key)).map(E=>E.name).join("、")),1),S.value?(o(),s(O,{key:0},[c[13]||(c[13]=e("p",null," 需要近期版本的 WinGet 和可用网络。建议先下载检查脚本。确认路径、来源和条款后，在 PowerShell 输入 YES 才会安装，部分安装器需要管理员授权。 ",-1)),r.value.includes("jdk")||r.value.includes("maven")?(o(),s("p",Fe," 新装 JDK 和 Maven 会设置对应的用户环境变量并追加到用户 Path。请重开终端生效。 ")):x("",!0),p.value?(o(),s("p",Ue," 每个向导还需输入 OPEN 才会下载并打开，其他输入跳过。核对数据目录和服务信息后再操作。安装包保存在临时目录中。 ")):x("",!0)],64)):(o(),s("p",Ne," 仅检查本机程序路径、相关服务和端口，不连接数据库、不写入配置。未检测到不一定表示未安装。 ")),(o(),s("details",{key:_.value},[c[14]||(c[14]=e("summary",null,"查看 PowerShell 脚本",-1)),e("pre",null,i(_.value),1)])),e("button",{class:"action primary",onClick:V},"复制 PowerShell 命令"),e("button",{class:"action",onClick:T},"下载 "+i(u.value),1),e("p",null,[c[15]||(c[15]=C(" 复制后直接粘贴到 PowerShell。也可下载后在允许执行脚本的目录运行 ",-1)),e("code",null,".\\"+i(u.value),1),c[16]||(c[16]=C(" 。 ",-1))]),e("p",Re,i(h.value),1)],512)]))}}),Be=te(ze,[["__scopeId","data-v-8c5cf5ed"]]);function Je(g){const{title:d,category:r,method:$,home:f,note:S,folder:h,winget:_}=Object.fromEntries(Object.entries(g).map(([p,P])=>[p,P.trim()]));if(!d||!r||/[\[\]【】]/.test(r)||r.length>24||d.length>120)throw Error("请填写名称和分类，分类中请勿使用方括号。");if(Object.values(g).some(p=>p.length>400||/[\x00-\x1f\x7f]/.test(p)))throw Error("每项请使用单行文字，最长 400 字。");if(f){let p;try{p=new URL(f)}catch{}if((p==null?void 0:p.protocol)!=="https:"||p.username||p.password)throw Error("请填写以 https:// 开头的官网地址。")}if($==="WinGet"&&(_.length>100||!/^[a-zA-Z0-9][\w.-]{0,79}\.[a-zA-Z0-9][\w-]{0,79}$/.test(_)))throw Error("请填写正确的 WinGet 包 ID。");($==="解压"||$==="WinGet"&&h)&&q(h);const u={分类:r,安装方式:$,WinGet:$==="WinGet"?_:"",安装目录:$==="手动"?"":h,官网:f,说明:S};return{title:"["+r+"] "+d,body:Object.entries(u).filter(([,p])=>p).map(([p,P])=>p+"："+P).join(`
`)}}function ie(g,d){if(!/^[a-f0-9]{64}$/.test(d))throw Error("缺少校验值");return["$ErrorActionPreference = 'Stop'","$target = '"+q(g)+"'","$expected = '"+d+"'",`$source = (Read-Host '请粘贴下载的 ZIP 完整路径').Trim().Trim('"')`,"if ([IO.Path]::GetExtension($source) -ine '.zip' -or !(Test-Path -LiteralPath $source -PathType Leaf)) {throw '请选择 ZIP 文件'}","if (Test-Path -LiteralPath $target) {throw '目录已存在，已停止以免覆盖'}","Add-Type -AssemblyName System.IO.Compression.FileSystem","$lock = [IO.File]::OpenRead($source)","try {"," if ((Get-FileHash -InputStream $lock -Algorithm SHA256).Hash -ine $expected) {throw '文件校验失败'}"," $archive = [IO.Compression.ZipFile]::OpenRead($source)"," try {","  $root = [IO.Path]::GetFullPath($target) + '\\'","  foreach ($entry in $archive.Entries) {","   $file = [IO.Path]::GetFullPath([IO.Path]::Combine($root, $entry.FullName))","   if ($entry.FullName.Contains(':') -or !$file.StartsWith($root,[StringComparison]::OrdinalIgnoreCase)) { throw 'ZIP 内路径无效' }","  }",`  if ((Read-Host "即将解压至 $target ，输入 YES 继续") -cne 'YES') { return }`,"  New-Item -Path $target -ItemType Directory | Out-Null","  [IO.Compression.ZipFileExtensions]::ExtractToDirectory($archive,$target)",'  Write-Host "已解压至 $target"'," } finally { $archive.Dispose() }","} finally { $lock.Dispose() }"].join(`\r
`)}const Ze={class:"manager"},qe=["disabled"],Xe={class:"wide"},Ke=["value"],Qe={id:"setup-groups"},Ye=["value"],et=["disabled"],tt={key:0,class:"wide"},nt={key:2,class:"wide"},lt={class:"wide"},at={key:3,class:"wide",role:"alert"},ot={key:0},st=["disabled"],it={class:"wide"},rt={key:0,class:"wide"},ut={key:1,class:"wide"},dt=["disabled"],pt={key:1,role:"status"},ct=["href"],vt=["href"],ht=["href"],ft=["href"],re="http://127.0.0.1:18379",$t=ne({__name:"ResourceManager",props:{entries:{},repo:{},rules:{}},emits:["busy"],setup(g,{emit:d}){const r=g,$=d,f=A(()=>r.entries.filter((k,a,l)=>k.extra&&k.extra.tag!=="setup-2026-12-15"&&l.findIndex(M=>{var F,z;return((F=M.extra)==null?void 0:F.releaseId)===((z=k.extra)==null?void 0:z.releaseId)})===a)),S=A(()=>[...new Set(["开发工具","后端环境","前端环境","系统工具","开发资源",...r.entries.map(k=>k.category)])]),h=L(0),_=A(()=>f.value.find(k=>{var a;return((a=k.extra)==null?void 0:a.releaseId)===h.value})),u=A(()=>{var k;return(k=_.value)==null?void 0:k.extra}),p=le({title:"",category:"开发工具",method:"手动",winget:"",folder:"",home:"",note:""}),P=L(),W=L(""),V=L(!1),T=L(""),y=L(""),c=L(),E=A(()=>r.repo+(u.value?"/edit/"+encodeURIComponent(u.value.tag):"/new"));function H(){var l;const k=u.value,a=(k==null?void 0:k.fields)||{};Object.assign(p,{title:(k==null?void 0:k.title)||"",category:((l=_.value)==null?void 0:l.category)||"开发工具",method:!k||k.single?a.安装方式==="解压"?"解压":a.winget&&a.安装方式!=="手动"?"WinGet":"手动":"手动",winget:a.winget||"",folder:a.安装目录||"",home:a.官网||a.官方网站||"",note:a.说明||""}),P.value=void 0,c.value&&(c.value.value=""),T.value=y.value=""}fe(h,H);function N(){h.value?h.value=0:H()}const b=A(()=>{var k,a,l;try{const M=Je(p);if(p.method==="WinGet"&&Object.entries(((k=r.rules)==null?void 0:k.packages)||{}).some(([F,z])=>{var B,J;return F!==((B=_.value)==null?void 0:B.asset)&&((J=z.id)==null?void 0:J.toLowerCase())===p.winget.trim().toLowerCase()}))throw Error("此包已存在于一键装机中，可选手动保留其他版本。");if(p.method==="解压"&&(u.value||P.value)&&!/\.zip$/i.test(((a=u.value)==null?void 0:a.filename)||((l=P.value)==null?void 0:l.name)||""))throw Error("解压只支持 ZIP 文件。");return{value:M}}catch(M){return{error:M.message}}});function v(k){var a;P.value=(a=k.target.files)==null?void 0:a[0],P.value&&!p.title&&(p.title=P.value.name.replace(/\.[^.]+$/,"").slice(0,120)),T.value=""}async function j(k){try{await navigator.clipboard.writeText(k),T.value="已复制，可粘贴到 GitHub。"}catch{T.value="请选中下方内容手动复制。"}}async function R(){var a,l,M;if(!b.value.value||V.value||y.value)return;const k=P.value;if(!u.value&&(!(k!=null&&k.size)||k.size>=2**31)){T.value="请选择非空且小于 2 GB 的文件。";return}if(!/^\d{6}$/.test(W.value)){T.value="请输入助手窗口里的 6 位配对码。";return}V.value=!0,$("busy",!0),T.value="正在连接本机发布助手…";try{const F={...b.value.value,tag:((a=u.value)==null?void 0:a.tag)||"tool-"+Date.now(),releaseId:(l=u.value)==null?void 0:l.releaseId,filename:k==null?void 0:k.name},z=await fetch(re+"/status",{cache:"no-store",signal:AbortSignal.timeout(15e3)});if(!z.ok||!(await z.json()).ready)throw Error();T.value=u.value?"正在保存发布信息…":"正在上传，请保留本页和助手窗口…";const B=await fetch(re+"/publish",{method:"POST",redirect:"error",headers:{"X-Setup-Code":W.value,"X-Setup-Meta":encodeURIComponent(JSON.stringify(F)),"Content-Type":"application/octet-stream"},body:k||null}),J=await B.json();if(!B.ok){T.value=J.error||"发布未确认，请到 GitHub 检查。";return}if(!((M=J.url)!=null&&M.startsWith(r.repo+"/tag/")))throw Error();y.value=J.url,T.value="已提交到 GitHub。同步完成后，点击顶部「刷新清单」查看。"}catch{T.value="未确认发布结果。请检查助手是否运行、是否允许浏览器访问本机，并在 GitHub 核对后再试。"}finally{V.value=!1,$("busy",!1)}}return(k,a)=>(o(),s("section",Ze,[e("div",null,[a[25]||(a[25]=e("h2",null,"维护装机资源",-1)),a[26]||(a[26]=e("p",null,"每条发布可以带多个附件，共用一组信息。原始备份单独保留。",-1)),e("form",{onSubmit:de(R,["prevent"])},[e("fieldset",{disabled:V.value||!!y.value},[e("label",Xe,[a[12]||(a[12]=C(" 操作 ",-1)),I(e("select",{"onUpdate:modelValue":a[0]||(a[0]=l=>h.value=l)},[a[11]||(a[11]=e("option",{value:0},"新增一条发布",-1)),(o(!0),s(O,null,U(f.value,l=>(o(),s("option",{key:l.extra.releaseId,value:l.extra.releaseId}," 编辑 · "+i(l.extra.title)+"（"+i(l.extra.tag)+"） ",9,Ke))),128))],512),[[oe,h.value]])]),e("label",null,[a[13]||(a[13]=C(" 软件或资源名称 ",-1)),I(e("input",{"onUpdate:modelValue":a[1]||(a[1]=l=>p.title=l),maxlength:"120",placeholder:"例如 FinalShell"},null,512),[[D,p.title]])]),e("label",null,[a[14]||(a[14]=C(" 分类 ",-1)),I(e("input",{"onUpdate:modelValue":a[2]||(a[2]=l=>p.category=l),maxlength:"24",list:"setup-groups",placeholder:"选择或自定义"},null,512),[[D,p.category]])]),e("datalist",Qe,[(o(!0),s(O,null,U(S.value,l=>(o(),s("option",{key:l,value:l},null,8,Ye))),128))]),e("label",null,[a[16]||(a[16]=C(" 安装方式 ",-1)),I(e("select",{"onUpdate:modelValue":a[3]||(a[3]=l=>p.method=l),disabled:u.value&&!u.value.single},[...a[15]||(a[15]=[e("option",{value:"手动"},"手动下载",-1),e("option",{value:"WinGet"},"WinGet 自动安装",-1),e("option",{value:"解压"},"ZIP 解压到指定目录",-1)])],8,et),[[oe,p.method]])]),e("label",null,[a[17]||(a[17]=C(" 官网（可选） ",-1)),I(e("input",{"onUpdate:modelValue":a[4]||(a[4]=l=>p.home=l),maxlength:"400",placeholder:"https://"},null,512),[[D,p.home]])]),u.value&&!u.value.single?(o(),s("p",tt," 修改会影响这条发布的所有附件。多附件请手动下载。 ")):x("",!0),p.method==="WinGet"?(o(),s(O,{key:1},[e("label",null,[a[18]||(a[18]=C(" WinGet 包 ID ",-1)),I(e("input",{"onUpdate:modelValue":a[5]||(a[5]=l=>p.winget=l),maxlength:"100",placeholder:"发布者.包名"},null,512),[[D,p.winget]])]),a[19]||(a[19]=e("p",null," 在终端用 winget search 软件名 查询。同步后可在「一键装机」搜索并勾选，安装来源为 WinGet。 ",-1))],64)):x("",!0),p.method!=="手动"?(o(),s("label",nt,[a[20]||(a[20]=C(" 安装目录 ",-1)),I(e("input",{"onUpdate:modelValue":a[6]||(a[6]=l=>p.folder=l),maxlength:"180",placeholder:"D:\\Tools\\Example"},null,512),[[D,p.folder]]),e("small",null,i(p.method==="解压"?"请使用未加密 ZIP，填写尚不存在的目录。同步后可在资源下载中获取解压脚本。":"仅对支持指定目录的软件填写，留空使用软件默认位置。"),1)])):x("",!0),e("label",lt,[a[21]||(a[21]=C(" 说明（可选） ",-1)),I(e("input",{"onUpdate:modelValue":a[7]||(a[7]=l=>p.note=l),maxlength:"400",placeholder:"用途、版本或恢复提示"},null,512),[[D,p.note]])]),p.title&&b.value.error?(o(),s("p",at,i(b.value.error),1)):x("",!0)],8,qe),b.value.value?(o(),s("details",ot,[a[22]||(a[22]=e("summary",null,"查看并复制 GitHub 发布信息",-1)),e("pre",null,i(b.value.value.title),1),e("button",{type:"button",onClick:a[8]||(a[8]=l=>j(b.value.value.title))},"复制标题"),e("pre",null,i(b.value.value.body),1),e("button",{type:"button",onClick:a[9]||(a[9]=l=>j(b.value.value.body))},"复制说明")])):x("",!0),e("fieldset",{disabled:V.value||!!y.value,class:"local"},[e("h3",it,"用本机助手"+i(u.value?"编辑":"发布"),1),u.value?(o(),s("p",ut,"只更新发布信息。替换或追加附件请在 GitHub 操作。")):(o(),s("label",rt,[a[23]||(a[23]=C(" 上传附件（单个，小于 2 GB） ",-1)),e("input",{type:"file",ref_key:"picked",ref:c,onChange:v},null,544)])),e("label",null,[a[24]||(a[24]=C(" 助手配对码 ",-1)),I(e("input",{"onUpdate:modelValue":a[10]||(a[10]=l=>W.value=l),inputmode:"numeric",autocomplete:"off",maxlength:"6",placeholder:"6 位数字"},null,512),[[D,W.value,void 0,{trim:!0}]])]),e("button",{class:"primary",type:"submit",disabled:!b.value.value},i(V.value?"处理中…":u.value?"保存到 GitHub":"发布到 GitHub"),9,dt)],8,st),T.value?(o(),s("p",pt,i(T.value),1)):x("",!0),y.value?(o(),s(O,{key:2},[e("a",{href:y.value,target:"_blank",rel:"noopener noreferrer"},"查看发布记录 ↗",8,ct),e("button",{type:"button",onClick:N},"继续新增")],64)):x("",!0)],32)]),e("aside",null,[a[27]||(a[27]=e("h3",null,"直接在 GitHub 操作",-1)),a[28]||(a[28]=e("p",null," 无需助手。新增时创建一个未用过的标签，粘贴标题和说明，添加附件，点击 Publish release。编辑时保留原标签。 ",-1)),e("a",{href:E.value,target:"_blank",rel:"noopener noreferrer"},i(u.value?"在 GitHub 编辑":"去 GitHub 新建发布")+" ↗ ",9,vt),a[29]||(a[29]=e("h3",null,"从这里上传",-1)),a[30]||(a[30]=e("p",null,"Windows 电脑需有 Node.js 20 或更高版本，且 Git 已登录可写入仓库的账号。",-1)),e("a",{href:g.repo.replace(/\/releases$/,"")+"/archive/refs/heads/main.zip",target:"_blank",rel:"noopener noreferrer"}," 下载含助手的仓库 ZIP ↗ ",8,ht),a[31]||(a[31]=e("p",null,"解压并双击「启动资源管理.cmd」，保留窗口，填入配对码。如果浏览器询问，允许访问本机。",-1)),a[32]||(a[32]=e("h3",null,"何时能看见更新？",-1)),a[33]||(a[33]=e("p",null," 发布或编辑后由 GitHub 自动同步。只改附件时，可手动运行同步，也可等每 6 小时一次的定时检查。刷新清单会清空当前表单。 ",-1)),e("a",{href:g.repo.replace(/\/releases$/,"")+"/actions/workflows/sync.yml",target:"_blank",rel:"noopener noreferrer"}," 查看同步记录或 Run workflow ↗ ",8,ft)])]))}}),mt=te($t,[["__scopeId","data-v-522ffe99"]]);function kt(g,d,r){const $=r.trim().toLowerCase().split(/\s+/);return g.filter(f=>{if(d&&f.category!==d)return!1;const S=[f.name,f.category,f.original,f.asset,f.description||""].join(" ").toLowerCase();return $.every(h=>S.includes(h))})}function yt(g){return g<1024?g+" B":g<1024**2?(g/1024).toFixed(1)+" KiB":g>=1024**3?(g/1024**3).toFixed(2)+" GiB":(g/1024**2).toFixed(1)+" MiB"}const bt=`# Windows PowerShell 5.1 / PowerShell 7
# 先检查下方任务。使用 -Preview 只打印计划，不执行更改。
param([switch]$Preview)
$ErrorActionPreference = 'Stop'
$tasks = @('__TASKS__' | ConvertFrom-Json)
$tasks | Format-Table kind,name,id,path -AutoSize -Wrap
if ($Preview) { return }
if (@($tasks | Where-Object { $_.kind -in 'install','download' }).Count -and
    !(Get-Command winget.exe -ErrorAction SilentlyContinue)) {
    throw '请先从 Microsoft Store 安装或更新“应用安装程序”，再打开新的终端。'
}
if ((Read-Host '核对清单和目标目录，空白表示使用默认位置。输入 YES 执行') -cne 'YES') { return }

$outputDir = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }
$session = Join-Path $outputDir ('Setup-' + (Get-Date -Format 'yyyyMMdd-HHmmss-fff'))
New-Item -ItemType Directory -Path $session | Out-Null
$report = Join-Path $session 'report.json'
$results = [ordered]@{}
function Invoke-PackageTask($task) {
    $common = @('--id', $task.id, '--exact', '--source', 'winget')
    if ($task.kind -eq 'download') {
        $dir = Join-Path $session $task.id
        & winget.exe download @common --download-directory $dir | Out-Host
        if ($LASTEXITCODE -ne 0) { throw "WinGet 下载失败 $LASTEXITCODE" }
        if (!(Test-Path -LiteralPath $dir -PathType Container)) { throw '未找到下载目录' }
        return '已下载'
    }
    & winget.exe list @common | Out-Host
    if ($LASTEXITCODE -eq 0) { return '已安装，跳过' }
    # APPINSTALLER_CLI_ERROR_NO_APPLICATIONS_FOUND
    if ($LASTEXITCODE -ne -1978335212) { throw "无法确认安装状态 $LASTEXITCODE" }
    $dest = $task.path
    $options = @('--silent','--no-upgrade')
    if ($dest) {
        $drive = [IO.Path]::GetPathRoot($dest)
        if (!(Test-Path -LiteralPath $drive -PathType Container)) { throw "未找到目标盘 $drive" }
        if ((Test-Path -LiteralPath $dest) -and
            (!(Test-Path -LiteralPath $dest -PathType Container) -or
            (Get-ChildItem -LiteralPath $dest -Force | Select-Object -First 1))) {
            return '需手动确认，目标位置已有文件'
        }
        $parent = Split-Path -Parent $dest
        if (!(Test-Path -LiteralPath $parent)) { New-Item -ItemType Directory -Path $parent | Out-Null }
        $options += @('--location', $dest)
    }
    & winget.exe install @common @options | Out-Host
    if ($LASTEXITCODE -ne 0) { throw "WinGet 安装失败 $LASTEXITCODE" }
    if ($dest -and (!(Test-Path -LiteralPath $dest -PathType Container) -or
        !(Get-ChildItem -LiteralPath $dest -File -Recurse -Filter '*.exe' | Select-Object -First 1))) {
        return '需手动确认，目标目录未检测到程序'
    }
    return '已安装'
}

function Invoke-SetupTask($task) {
    if ($task.kind -eq 'manual') { return '需手动处理' }
    if ($task.kind -in 'install','download') { return Invoke-PackageTask $task }
    # 在当前进程刷新 PATH，让新装的开发工具可见。
    $env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' +
        [Environment]::GetEnvironmentVariable('Path','User')
    switch ($task.kind) {
        'volta' {
            $volta = (Get-Command volta.exe -CommandType Application).Source
            if ($task.name -eq 'pnpm') { $env:VOLTA_FEATURE_PNPM = '1' }
            & $volta install $task.id | Out-Host
            if ($LASTEXITCODE -ne 0) { throw "Volta 失败 $LASTEXITCODE" }
            if ($task.name -eq 'pnpm') { [Environment]::SetEnvironmentVariable('VOLTA_FEATURE_PNPM','1','User') }
        }
        'git' {
            $git = (Get-Command git.exe -CommandType Application).Source
            & $git config --global --get $task.id | Out-Null
            if ($LASTEXITCODE -eq 0) { return '已有配置，跳过' }
            if ($LASTEXITCODE -ne 1) { throw '读取 Git 配置失败' }
            & $git config --global $task.id $task.value | Out-Host
            if ($LASTEXITCODE -ne 0) { throw "Git 配置失败 $LASTEXITCODE" }
        }
        'extension' {
            $code = (Get-Command code.cmd -CommandType Application).Source
            $installed = & $code --list-extensions
            if ($LASTEXITCODE -ne 0) { throw '读取扩展列表失败' }
            if ($installed -contains $task.id) { return '已安装，跳过' }
            & $code --install-extension $task.id | Out-Host
            if ($LASTEXITCODE -ne 0) { throw "VS Code 扩展安装失败 $LASTEXITCODE" }
        }
        default { throw '不支持的任务' }
    }
    return '已配置'
}

$pending = $tasks
do {
    $failed = @()
    foreach ($task in $pending) {
        Write-Host "正在处理 $($task.name)"
        $detail = ''
        $originalPath = $env:Path
        try { $state = Invoke-SetupTask $task }
        catch {
            $state = '失败'
            $detail = $_.Exception.Message
            Write-Warning $detail
            $failed += $task
        }
        finally { $env:Path = $originalPath }
        $key = "$($task.kind)/$($task.id)/$($task.name)"
        $results[$key] = [pscustomobject]@{
            Name=$task.name
            Status=$state
            Target=$task.path
            Detail=$detail
        }
        ConvertTo-Json -InputObject @($results.Values) | Set-Content -LiteralPath $report -Encoding UTF8
    }
    $results.Values | Format-Table -AutoSize -Wrap
    Write-Host "报告保存在 $report"
    $pending = $failed
} while ($failed.Count -gt 0 -and (Read-Host '输入 R 仅重试失败项，回车结束') -eq 'R')
`,gt={class:"planner"},wt={class:"layout"},xt={class:"choices"},Pt={class:"row"},St={class:"buttons"},_t={class:"filters"},Ct=["aria-pressed","onClick"],Et={key:0},Tt={class:"cards"},It=["innerHTML"],Lt={key:1,class:"glyph","aria-hidden":"true"},Ot={class:"info"},Gt=["title"],At=["aria-label","value"],Mt={key:0,class:"empty"},Wt={"aria-live":"polite"},Ht={class:"row"},jt={class:"row"},Dt={class:"warm"},Vt={class:"row"},Ft={class:"path"},Ut=["disabled"],Nt=["disabled"],Rt={key:0,class:"manual"},zt=["href"],Bt=["href"],Jt={class:"inside"},Zt={class:"row"},qt={id:"plan-title"},Xt={class:"root"},Kt={class:"row"},Qt=["onClick"],Yt={key:1},en=["aria-label","value","onInput"],tn={key:1,class:"row"},nn=["onClick"],ln={role:"alert"},an={key:0},on={key:1},sn={key:2},rn={class:"review"},un={key:3,role:"status"},dn=ne({__name:"InstallPlan",props:{entries:{},rules:{}},setup(g){const d=g,r=d.rules.packages,$=d.entries.filter(m=>m.installable||/\.(exe|msi)$/i.test(m.asset)),f=$.filter(m=>{var t;return(t=r[m.asset])==null?void 0:t.common}).map(m=>m.asset),S=L([...f]),h=L(d.rules.root),_=le({}),u=le({volta:!1,git:!1,code:!1,user:"",email:"",extensions:"",node:d.rules.node,pnpm:d.rules.pnpm}),p=A(()=>[u.volta,u.git,u.code].filter(Boolean).length),P=L(""),W=L("常用"),V=["常用","全部","已有目录","需手动","已选"],T=A(()=>$.filter(m=>S.value.includes(m.asset))),y=A(()=>T.value.filter(m=>{var t;return(t=r[m.asset])==null?void 0:t.id})),c=A(()=>T.value.filter(m=>{var t;return!((t=r[m.asset])!=null&&t.id)})),E=A(()=>$.filter(m=>{const t=P.value.trim().toLowerCase(),n=r[m.asset];if(t)return[m.name,m.category,m.asset,n==null?void 0:n.id,n==null?void 0:n.folder,n==null?void 0:n.path].join(" ").toLowerCase().includes(t);switch(W.value){case"常用":return n==null?void 0:n.common;case"需手动":return!(n!=null&&n.id);case"已有目录":return(n==null?void 0:n.folder)||(n==null?void 0:n.path);case"已选":return S.value.includes(m.asset);default:return!0}}));function H(m){var n,G;if((n=r[m])!=null&&n.path)return r[m].path;const t=(G=r[m])==null?void 0:G.folder;return t?h.value.replace(/\\$/,"")+"\\"+t:""}function N(m){return _[m]??H(m)}const b=A(()=>y.value.filter(m=>r[m.asset].location&&N(m.asset))),v=L(),j=L("paths"),R=L(""),k=L(""),a=A(()=>j.value==="download"?"download-apps.ps1":"setup-apps.ps1"),l=L(""),M=A(()=>{const m=y.value.map(t=>{var n;return(n=r[t.asset])==null?void 0:n.runtime});return m.includes("nvm")&&(m.includes("volta")||u.volta)});function F(m){var t;if(j.value=m,l.value="",R.value="",k.value="",m!=="paths")try{const n=m==="download";if(!n&&M.value)throw Error("请在 NVM 和 Volta 中选择一种 Node.js 管理方式。");k.value=xe(bt,we($,d.rules,S.value,h.value,_,n),n,u)}catch(n){R.value=n.message}(t=v.value)==null||t.showModal(),v.value&&(v.value.scrollTop=0)}function z(){if(!k.value)return;const m=document.createElement("a");m.href=URL.createObjectURL(new Blob([k.value],{type:"text/plain;charset=utf-8"})),m.download=a.value,m.click(),setTimeout(()=>URL.revokeObjectURL(m.href),1e4),l.value="已请求下载。请在下载目录检查脚本。"}function B(m){W.value=m,P.value=""}function J(){S.value=[...f],W.value="常用",P.value=""}async function pe(){try{await navigator.clipboard.writeText(`& {\r
`+k.value.trim()+`\r
}`),l.value="已复制完整命令。请在可写目录打开 PowerShell，核对内容后粘贴。"}catch{l.value="无法访问剪贴板，请下载脚本文件。"}}async function ce(m){try{await navigator.clipboard.writeText(m),l.value="已复制 "+m}catch{l.value="请手动复制 "+m}}const ve=['<path fill="#f45133" d="M20 0 40 20 20 40 0 20Z"/><path d="m12 8 16 16m-9-9v15" stroke="white" stroke-width="3"/><g fill="white"><circle cx="19" cy="15" r="3.5"/><circle cx="28" cy="24" r="3.5"/><circle cx="19" cy="30" r="3.5"/></g>','<circle cx="20" cy="20" r="19" fill="#242038"/><path d="M23 3 8 23h11l-3 14 16-22H21z" fill="#ffd72e"/>','<path fill="#208de3" d="m3 11 5-3 29 22-10 6z"/><path fill="#0872c5" d="m3 29 5 3L37 10 27 4z"/><path d="m27 4 10 5v22l-10 5z" fill="#40b5f3"/>','<circle cx="20" cy="20" r="19" fill="#f8be15"/><path fill="#e84439" d="M3.5 10.5A19 19 0 0 1 37 11H20l-8 14z"/><path fill="#12a368" d="M3.5 10.5A19 19 0 0 0 19 39l9-15H13z"/><circle cx="20" cy="20" r="8" stroke="white" stroke-width="2" fill="#2086ee"/>','<rect width="40" height="40" rx="11" fill="#09bf60"/><path fill="white" d="M8 22C-6 5 23 0 26 15Q14 15 15 26L11 25 7 28Z"/><path fill="white" d="M32 31Q41 23 31 18C17 12 9 33 28 33l5 2Z"/><g fill="#159052"><circle cx="11" cy="14" r="1.6"/><circle cx="20" cy="14" r="1.6"/><circle cx="22" cy="24" r="1.3"/><circle cx="30" cy="24" r="1.3"/></g>','<rect width="40" height="40" rx="10" fill="#eb3745"/><path d="M6 10h7l4 4h6l4-4h7l-7 9H13Zm2 9h5l3 8 4-6 4 6 3-8h5l-5 12h-5l-2-3-2 3h-5Z" fill="white"/>','<rect x="0" y="8" width="40" height="24" fill="#121723" rx="2"/><path d="M2 10h14v20H2z" fill="white"/><text x="3" y="27" font-size="20" font-weight="900" font-family="Arial">7</text><text x="17" y="26" font-size="13" font-weight="bold" fill="white">ZIP</text>','<circle cx="20" cy="20" r="19" fill="#168efa"/><path d="M11 12v9a9 9 0 0 0 18 0v-9" stroke="white" stroke-width="5" stroke-linecap="round" fill="none"/>','<rect x="1" y="1" width="38" height="38" rx="10" fill="#5656de"/><path d="M12 32V10h12a7 7 0 0 1 0 14h-6" stroke="white" stroke-width="5" fill="none"/><circle cx="29" cy="11" r="6" fill="#ff6d95"/>'];return(m,t)=>(o(),s("div",gt,[e("div",wt,[e("div",xt,[e("div",Pt,[t[20]||(t[20]=e("h2",null,"我的装机清单",-1)),e("div",St,[e("button",{onClick:J},"恢复常用"),e("button",{onClick:t[0]||(t[0]=n=>S.value=[])},"清空")])]),I(e("input",{type:"search","aria-label":"查找安装软件","onUpdate:modelValue":t[1]||(t[1]=n=>P.value=n),placeholder:"搜索全部软件、包名或目录"},null,512),[[D,P.value]]),e("div",_t,[(o(),s(O,null,U(V,n=>e("button",{key:n,"aria-pressed":!P.value.trim()&&W.value===n,onClick:G=>B(n)},[C(i(n)+" ",1),n==="已选"?(o(),s("span",Et,i(S.value.length),1)):x("",!0)],8,Ct)),64))]),e("div",Tt,[(o(!0),s(O,null,U(E.value,n=>{var G,X,Z;return o(),s("label",{key:n.asset,class:"card"},[((G=w(r)[n.asset])==null?void 0:G.icon)!=null?(o(),s("svg",{key:0,width:"32",height:"32",viewBox:"0 0 40 40","aria-hidden":"true",innerHTML:ve[w(r)[n.asset].icon]},null,8,It)):(o(),s("span",Lt,i(n.name.slice(0,1)),1)),e("span",Ot,[e("b",null,i(n.name),1),e("small",{title:N(n.asset)},i((X=w(r)[n.asset])!=null&&X.id?((Z=N(n.asset))==null?void 0:Z.split("\\").pop())||"默认位置":"手动安装"),9,Gt)]),I(e("input",{type:"checkbox","aria-label":n.name,"onUpdate:modelValue":t[2]||(t[2]=he=>S.value=he),value:n.asset},null,8,At),[[Q,S.value]])])}),128))]),E.value.length?x("",!0):(o(),s("p",Mt,[t[21]||(t[21]=C(" 没有匹配的软件。 ",-1)),e("button",{onClick:t[3]||(t[3]=n=>B("全部"))},"查看全部")]))]),e("aside",null,[t[36]||(t[36]=e("div",{class:"row"},[e("h2",null,"装机计划"),e("small",null,"Windows x64")],-1)),e("p",Wt,[t[22]||(t[22]=C(" 已选择 ",-1)),e("strong",null,i(S.value.length),1),t[23]||(t[23]=C(" 款软件 ",-1))]),e("div",Ht,[t[24]||(t[24]=e("b",null,"WinGet 批量安装",-1)),e("em",null,i(y.value.length)+" 款",1)]),e("div",jt,[t[25]||(t[25]=e("b",null,"手动安装",-1)),e("em",Dt,i(c.value.length)+" 款",1)]),t[37]||(t[37]=e("hr",null,null,-1)),e("div",Vt,[t[26]||(t[26]=e("b",null,"安装目录",-1)),e("button",{onClick:t[4]||(t[4]=n=>F("paths"))},"查看与修改")]),e("p",Ft,i(h.value),1),e("p",null,i(b.value.length)+" 款尝试指定目录，"+i(y.value.length-b.value.length)+" 款使用默认位置，可能装在 C 盘。已安装的软件会跳过。 ",1),e("details",null,[e("summary",null,"开发环境恢复 · "+i(p.value?p.value+" 项":"可选"),1),t[34]||(t[34]=e("p",null,"需要已安装或同时选中对应工具。设置仅写入本次安装脚本。",-1)),e("label",null,[I(e("input",{type:"checkbox","onUpdate:modelValue":t[5]||(t[5]=n=>u.volta=n)},null,512),[[Q,u.volta]]),t[27]||(t[27]=C(" 用 Volta 设置 Node.js 和 pnpm ",-1))]),u.volta?(o(),s(O,{key:0},[t[30]||(t[30]=e("p",null,"切换默认版本，并启用当前用户的 VOLTA_FEATURE_PNPM。",-1)),e("label",null,[t[28]||(t[28]=C(" Node.js ",-1)),I(e("input",{"onUpdate:modelValue":t[6]||(t[6]=n=>u.node=n),type:"text"},null,512),[[D,u.node,void 0,{trim:!0}]])]),e("label",null,[t[29]||(t[29]=C(" pnpm ",-1)),I(e("input",{"onUpdate:modelValue":t[7]||(t[7]=n=>u.pnpm=n),type:"text"},null,512),[[D,u.pnpm,void 0,{trim:!0}]])])],64)):x("",!0),e("label",null,[I(e("input",{type:"checkbox","onUpdate:modelValue":t[8]||(t[8]=n=>u.git=n)},null,512),[[Q,u.git]]),t[31]||(t[31]=C(" 补齐 Git 全局身份 ",-1))]),u.git?(o(),s(O,{key:1},[t[32]||(t[32]=e("p",null,"保留已有配置。填写的信息会明文保存在脚本中。",-1)),I(e("input",{"onUpdate:modelValue":t[9]||(t[9]=n=>u.user=n),type:"text","aria-label":"Git 用户名",placeholder:"Git 用户名"},null,512),[[D,u.user,void 0,{trim:!0}]]),I(e("input",{"onUpdate:modelValue":t[10]||(t[10]=n=>u.email=n),type:"text","aria-label":"Git 邮箱",placeholder:"Git 邮箱"},null,512),[[D,u.email,void 0,{trim:!0}]])],64)):x("",!0),e("label",null,[I(e("input",{type:"checkbox","onUpdate:modelValue":t[11]||(t[11]=n=>u.code=n)},null,512),[[Q,u.code]]),t[33]||(t[33]=C(" 安装 VS Code 稳定版扩展 ",-1))]),u.code?I((o(),s("textarea",{key:2,"onUpdate:modelValue":t[12]||(t[12]=n=>u.extensions=n),"aria-label":"扩展 ID",placeholder:"粘贴可信的扩展 ID，每行一个"},null,512)),[[D,u.extensions]]):x("",!0)]),e("button",{class:"primary",disabled:!y.value.length&&!p.value,onClick:t[13]||(t[13]=n=>F("install"))}," 生成自动安装脚本 ",8,Ut),e("button",{class:"secondary",disabled:!y.value.length,onClick:t[14]||(t[14]=n=>F("download"))}," 批量下载 ",8,Nt),t[38]||(t[38]=e("p",null,"采用 WinGet 软件源，版本可能与官网不同。下载脚本后由你在 Windows 上确认运行。",-1)),c.value.length?(o(),s("div",Rt,[t[35]||(t[35]=e("b",null,"需手动处理",-1)),(o(!0),s(O,null,U(c.value,n=>(o(),s("div",{key:n.asset},[e("span",null,i(n.name),1),n.official?(o(),s("a",{key:0,href:n.official.url||n.official.page,target:"_blank",rel:"noopener noreferrer"}," 官网 ",8,zt)):x("",!0),e("a",{href:n.url,target:"_blank",rel:"noopener noreferrer"},"备份",8,Bt)]))),128))])):x("",!0)])]),e("dialog",{ref_key:"modal",ref:v,"aria-labelledby":"plan-title",onClick:t[19]||(t[19]=de(n=>{var G;return n.target===v.value&&((G=v.value)==null?void 0:G.close())},["self"]))},[e("div",Jt,[e("div",Zt,[e("h2",qt,i(j.value==="paths"?"安装目录":j.value==="install"?"确认安装脚本":"批量下载脚本"),1),e("button",{class:"close","aria-label":"关闭",onClick:t[15]||(t[15]=n=>{var G;return(G=v.value)==null?void 0:G.close()})},"×")]),j.value==="paths"?(o(),s(O,{key:0},[t[40]||(t[40]=e("p",null," 只给已匹配的目录预填路径，编号不随勾选顺序改变。修改根目录只影响未单独编辑的预填路径。留空的软件使用默认位置。 ",-1)),e("label",Xt,[t[39]||(t[39]=C(" 软件根目录 ",-1)),I(e("input",{type:"text","onUpdate:modelValue":t[16]||(t[16]=n=>h.value=n)},null,512),[[D,h.value]])]),t[41]||(t[41]=e("p",null," WinGet 会请求安装器使用指定路径。安装器可能忽略请求，报告会标出未在目标目录发现程序的项目。数据、缓存和项目目录不做迁移。 ",-1)),(o(!0),s(O,null,U(T.value,n=>{var G,X;return o(),s("div",{key:n.asset,class:"entry"},[e("div",Kt,[e("b",null,i(n.name),1),_[n.asset]!==void 0?(o(),s("button",{key:0,onClick:Z=>delete _[n.asset]}," 还原 ",8,Qt)):(o(),s("small",Yt,i((G=w(r)[n.asset])!=null&&G.id?w(r)[n.asset].location?"可指定目录":"仅默认位置":"手动安装"),1))]),(X=w(r)[n.asset])!=null&&X.location?(o(),s("input",{key:0,type:"text","aria-label":n.name+" 安装目录",value:N(n.asset),placeholder:"使用软件默认位置",onInput:Z=>_[n.asset]=Z.target.value},null,40,en)):H(n.asset)?(o(),s("div",tn,[e("code",null,i(H(n.asset)),1),e("button",{onClick:Z=>ce(H(n.asset))},"复制",8,nn)])):x("",!0)])}),128)),e("button",{class:"primary",onClick:t[17]||(t[17]=n=>{var G;return(G=v.value)==null?void 0:G.close()})},"返回清单")],64)):R.value?(o(),s(O,{key:1},[e("p",ln,i(R.value),1),e("button",{class:"secondary",onClick:t[18]||(t[18]=n=>{var G;return(G=v.value)==null?void 0:G.close()})},"返回修改")],64)):(o(),s(O,{key:2},[j.value==="install"?(o(),s("p",an," 将交给 WinGet 安装 "+i(y.value.length)+" 款，另有 "+i(p.value)+" 项开发设置。已有软件会跳过，安装器可能请求授权。请先核对路径和许可条款。 ",1)):(o(),s("p",on," 仅下载 "+i(y.value.length)+" 款 WinGet 软件包，按包名分目录保存，不安装软件或应用开发设置。 ",1)),c.value.length?(o(),s("p",sn," 手动处理项仅列在报告中。"+i(c.value.map(n=>n.name).join("、")),1)):x("",!0),e("ol",rn,[(o(!0),s(O,null,U(y.value,n=>(o(),s("li",{key:n.asset},[e("b",null,i(n.name),1),e("code",null,i(j.value==="download"?w(r)[n.asset].id:(w(r)[n.asset].external?w(r)[n.asset].id+" · ":"")+(N(n.asset)||"默认位置")),1)]))),128))]),e("details",null,[t[42]||(t[42]=e("summary",null,"查看完整 PowerShell 脚本",-1)),e("pre",null,i(k.value),1)]),t[45]||(t[45]=e("p",null," 需要 WinGet。先检查上方脚本，再复制到 PowerShell。输入 YES 确认执行，失败时输入 R 只重试失败项。安装报告和下载文件保存在当前目录下的新文件夹中。 ",-1)),e("button",{class:"primary",onClick:pe},"复制 PowerShell 命令"),e("p",null,[t[43]||(t[43]=C(" 也可以下载脚本，在允许执行该文件的电脑上，从文件所在目录运行 ",-1)),e("code",null,".\\"+i(a.value),1),t[44]||(t[44]=C(" 。请遵循本机的执行策略。 ",-1))]),e("button",{class:"secondary",onClick:z},"下载 "+i(a.value),1)],64)),l.value?(o(),s("p",un,i(l.value),1)):x("",!0)])],512)]))}}),pn=te(dn,[["__scopeId","data-v-301a886f"]]),cn={},vn={class:"setup-art",width:"360",height:"240",viewBox:"0 0 360 240",fill:"none","aria-hidden":"true"};function hn(g,d){return o(),s("svg",vn,[...d[0]||(d[0]=[$e('<g stroke="#23345d" stroke-width="3.5" stroke-linejoin="round" data-v-f69a2b1e><ellipse cx="188" cy="212" rx="145" ry="13" fill="#4367bb" stroke="none" opacity=".16" data-v-f69a2b1e></ellipse><path d="M251 170c73 0 29 31 61 31 23 0 19-26 2-26h-9" stroke-linecap="round" data-v-f69a2b1e></path><rect x="104" y="137" width="130" height="30" rx="7" fill="#99add6" data-v-f69a2b1e></rect><rect x="70" y="24" width="212" height="131" rx="14" fill="#b1c5e7" data-v-f69a2b1e></rect><rect x="55" y="24" width="207" height="131" rx="14" fill="#f5f4e8" data-v-f69a2b1e></rect><rect x="69" y="37" width="176" height="101" rx="9" fill="#8097c0" data-v-f69a2b1e></rect><rect x="75" y="43" width="170" height="95" rx="7" fill="#253769" data-v-f69a2b1e></rect><path d="M83 53h150" stroke="#455e99" stroke-linecap="round" data-v-f69a2b1e></path><path fill="#ffbf47" d="M112 119V70h31l9 9h45v40z" data-v-f69a2b1e></path><path fill="#fff4ce" d="M124 110V84l57-15 10 40z" data-v-f69a2b1e></path><path fill="#ffda69" d="M112 119l10-32h86l-10 32z" data-v-f69a2b1e></path><g class="fall" data-v-f69a2b1e><path fill="#65efdb" d="M156 57h15v15h12l-19 19-20-19h12z" data-v-f69a2b1e></path></g><path d="M277 60v38m-7-38v38M81 145h18" stroke-width="3" stroke-linecap="round" data-v-f69a2b1e></path><rect x="49" y="161" width="240" height="37" rx="6" fill="#a7bbde" data-v-f69a2b1e></rect><rect x="41" y="161" width="226" height="37" rx="6" fill="#f5f4e8" data-v-f69a2b1e></rect><path d="M64 175h30m-30 8h30m66-8h86" stroke-linecap="round" data-v-f69a2b1e></path><circle cx="115" cy="179" r="6" fill="#63d9c3" data-v-f69a2b1e></circle><path fill="#b1c5e7" d="M85 198h143l15 18v7H67v-7z" data-v-f69a2b1e></path><path fill="#f5f4e8" d="M85 196h143l15 20H67z" data-v-f69a2b1e></path><path d="M90 203h133m-140 7h65m10 0h73" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 5" data-v-f69a2b1e></path><g transform="rotate(10 277 144)" data-v-f69a2b1e><path fill="#4c73fc" d="M236 104h68l11 11v70h-79z" data-v-f69a2b1e></path><path fill="#f9f9ee" d="M247 104h44v30h-44z" data-v-f69a2b1e></path><path fill="#23345d" d="M272 107h11v21h-11z" data-v-f69a2b1e></path><path fill="#ecefff" d="M247 185v-38h56v38z" data-v-f69a2b1e></path><path d="M254 158h42m-42 9h29" stroke="#8398dd" stroke-width="2.5" data-v-f69a2b1e></path></g></g><path fill="#5482ff" d="M25 73h5v8h8v5h-8v8h-5v-8h-8v-5h8zm282-37h5v8h8v5h-8v8h-5v-8h-8v-5h8z" data-v-f69a2b1e></path><path fill="#ffb638" d="M33 115h6v6h-6zm288-42h7v7h-7zM95 12h5v5h-5z" data-v-f69a2b1e></path>',3)])])}const ue=te(cn,[["render",hn],["__scopeId","data-v-f69a2b1e"]]),fn={class:"setup","data-pagefind-ignore":""},$n={key:0,class:"cover"},mn={class:"welcome"},kn={role:"status"},yn={key:3},bn={key:0},gn={key:1},wn={class:"repo"},xn=["disabled"],Pn=["href"],Sn={key:0,role:"status"},_n={class:"switcher","aria-label":"装机模式"},Cn=["aria-pressed","onClick"],En={key:1},Tn={class:"toolbar"},In={class:"search"},Ln={class:"library"},On={"aria-label":"装机资源分类"},Gn=["aria-pressed","onClick"],An={class:"listing"},Mn={"aria-live":"polite"},Wn={key:0,class:"empty"},Hn={class:"info"},jn={key:0},Dn={key:1},Vn={key:0},Fn={key:1},Un={key:2},Nn=["onClick"],Rn=["onClick"],zn={role:"status"},Bn={key:0},Jn=["href"],Zn={key:2},qn={key:3},Xn={class:"actions"},Kn=["href","aria-label"],Qn=["href","aria-label"],Yn=ne({__name:"InstallCenter",setup(g){const{data:d,state:r,signIn:$,load:f}=be("/.netlify/functions/install",b=>{if(!(b!=null&&b.release)||!Array.isArray(b.entries)||!b.entries.length)throw new Error;return b}),S={library:"资源下载",plan:"一键装机",backend:"后端环境",manage:"资源管理"},h=L("library"),_=L(!1);function u(){const b=location.hash.slice(1);h.value=Object.hasOwn(S,b)?b:"library"}function p(b){h.value=b,history.replaceState(history.state,"",location.pathname+location.search+(b==="library"?"":"#"+b))}me(()=>{u(),window.addEventListener("hashchange",u)}),ke(()=>window.removeEventListener("hashchange",u));const P=L("");async function W(b){try{await navigator.clipboard.writeText(`& {\r
`+ie(b.unpackPath,b.sha256)+`\r
}`),P.value="已复制命令，请粘贴到 PowerShell。"}catch{P.value="无法复制，请下载脚本。"}}function V(b){var j;const v=document.createElement("a");v.href=URL.createObjectURL(new Blob(["\uFEFF",ie(b.unpackPath,b.sha256)],{type:"text/plain;charset=utf-8"})),v.download="extract-"+((j=b.extra)==null?void 0:j.releaseId)+".ps1",v.click(),setTimeout(()=>URL.revokeObjectURL(v.href),1e4)}const T=L(""),y=L(""),c=A(()=>{var b;return((b=d.value)==null?void 0:b.entries)??[]}),E=A(()=>{const b=new Map([["",c.value.length]]);for(const{category:v}of c.value)b.set(v,(b.get(v)??0)+1);return Array.from(b)}),H=A(()=>kt(c.value,T.value,y.value));function N(){T.value="",y.value=""}return(b,v)=>{var j,R,k,a;return o(),s("main",fn,[w(d)?(o(),s(O,{key:1},[e("header",null,[Y(ue),e("div",null,[v[11]||(v[11]=e("h1",null,"装机中心",-1)),(j=w(d).sync)!=null&&j.date?(o(),s("p",bn," 共 "+i(c.value.length)+" 项 · 最近同步 "+i(new Date(w(d).sync.date).toLocaleString("zh-CN",{hour12:!1})),1)):(o(),s("p",gn,"Windows 备份 · "+i(w(d).date),1))]),e("div",wn,[e("button",{class:"link",disabled:_.value,onClick:v[3]||(v[3]=(...l)=>w(f)&&w(f)(...l))},"刷新清单",8,xn),e("a",{class:"link",href:((R=w(d).sync)==null?void 0:R.repo)||w(d).release,target:"_blank",rel:"noopener noreferrer"}," 在 GitHub 查看 ↗ ",8,Pn)])]),(k=w(d).sync)!=null&&k.error?(o(),s("p",Sn,"暂时无法读取增量清单，当前显示原始备份。")):x("",!0),e("div",_n,[(o(),s(O,null,U(S,(l,M)=>e("button",{key:M,"aria-pressed":h.value===M,onClick:F=>p(M)},i(l),9,Cn)),64))]),I(Y(Be,null,null,512),[[K,h.value==="backend"]]),I(Y(mt,{entries:c.value,rules:w(d).plan,repo:((a=w(d).sync)==null?void 0:a.repo)||w(d).release.split("/tag/")[0],onBusy:v[4]||(v[4]=l=>_.value=l)},null,8,["entries","rules","repo"]),[[K,h.value==="manage"]]),h.value==="plan"&&!w(d).plan?(o(),s("p",En,"安装规则暂时不可用，请刷新清单。")):x("",!0),w(d).plan?I((o(),ye(pn,{key:2,entries:c.value,rules:w(d).plan},null,8,["entries","rules"])),[[K,h.value==="plan"]]):x("",!0),I(e("div",Tn,[e("label",In,[v[12]||(v[12]=e("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true"},[e("circle",{cx:"10",cy:"10",r:"7"}),e("path",{d:"m15 15 6 6"})],-1)),I(e("input",{"onUpdate:modelValue":v[5]||(v[5]=l=>y.value=l),type:"search",placeholder:"搜索软件、文件名或用途","aria-label":"搜索资源"},null,512),[[D,y.value]])]),v[13]||(v[13]=e("p",null,"官方版由软件厂商提供。下载备份需登录有仓库权限的 GitHub 账号。",-1))],512),[[K,h.value==="library"]]),I(e("div",Ln,[e("nav",On,[(o(!0),s(O,null,U(E.value,([l,M])=>(o(),s("button",{key:l,"aria-pressed":T.value===l,onClick:F=>T.value=l},[C(i(l||"全部资源")+" ",1),e("span",null,i(M),1)],8,Gn))),128))]),e("section",An,[e("h2",Mn,[C(i(T.value||"全部资源")+" ",1),e("span",null,i(H.value.length)+" 项",1)]),H.value.length?x("",!0):(o(),s("div",Wn,[v[14]||(v[14]=e("p",null,"没有找到匹配的资源",-1)),e("button",{class:"link",onClick:N},"清除搜索和分类")])),(o(!0),s(O,null,U(H.value,l=>{var M;return o(),s("article",{key:l.asset},[e("div",{class:se(["file",{archive:l.category==="开发资源"}]),"aria-hidden":"true"},i((M=l.asset.split(".").pop())==null?void 0:M.toUpperCase()),3),e("div",Hn,[e("h3",null,[C(i(l.name)+" ",1),l.extra?(o(),s("span",jn,"GitHub")):x("",!0),l.encrypted?(o(),s("span",Dn,"加密")):x("",!0)]),e("p",null,[C(i(l.category)+" · "+i(l.extra?"附件":"备份")+" "+i(w(yt)(l.bytes))+" ",1),l.fileCount>1?(o(),s(O,{key:0},[C("· "+i(l.fileCount)+" 个文件",1)],64)):x("",!0)]),l.description?(o(),s("p",Vn,i(l.description),1)):x("",!0),l.installable?(o(),s("p",Fn,"可在「一键装机」中搜索并勾选")):x("",!0),l.unpackPath?(o(),s("details",Un,[e("summary",null,"解压到 "+i(l.unpackPath),1),v[15]||(v[15]=e("p",null," 先下载 ZIP 备份，再用 PowerShell 运行解压脚本，按提示粘贴 ZIP 的完整路径。仅支持未加密的压缩包，校验后解压至全新目录。 ",-1)),e("button",{class:"link",onClick:F=>W(l)},"复制解压命令",8,Nn),e("button",{class:"link",onClick:F=>V(l)},"下载解压脚本",8,Rn),e("p",zn,i(P.value),1)])):x("",!0),e("details",null,[v[16]||(v[16]=e("summary",null,"备份详情",-1)),e("p",null,i(l.original),1),l.encrypted?(o(),s("p",Bn,"使用 7-Zip 和单独保存的密码解压。")):x("",!0),l.extra?(o(),s("a",{key:1,href:l.extra.url,class:"link",target:"_blank",rel:"noopener noreferrer"}," 查看发布记录 ↗ ",8,Jn)):x("",!0),l.sha256?(o(),s("p",Zn,"备份 SHA-256")):x("",!0),l.sha256?(o(),s("code",qn,i(l.sha256),1)):x("",!0)])]),e("div",Xn,[l.official?(o(),s("a",{key:0,class:se(["official",{primary:l.official.url,link:!l.official.url}]),href:l.official.url||l.official.page,target:"_blank",rel:"noopener noreferrer","aria-label":(l.official.url?"下载官方最新版 ":"前往官网 ")+l.name},i(l.official.url?"下载官方最新版":"前往官网 ↗"),11,Kn)):x("",!0),e("a",{class:"download",href:l.url,target:"_blank",rel:"noopener noreferrer","aria-label":"下载备份 "+l.name},[...v[17]||(v[17]=[e("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},[e("path",{d:"M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"})],-1),C(" 下载备份 ",-1)])],8,Qn)])])}),128))])],512),[[K,h.value==="library"]])],64)):(o(),s("section",$n,[Y(ue),e("div",mn,[v[10]||(v[10]=e("h1",null,"装机中心",-1)),e("div",kn,[w(r)==="guest"?(o(),s(O,{key:0},[v[6]||(v[6]=e("p",null,[C(" 登录博客查看 Windows 安装包和开发资源。 "),e("br"),C(" 下载私人备份时，需使用有仓库权限的 GitHub 账号。 ")],-1)),e("button",{class:"primary",onClick:v[0]||(v[0]=(...l)=>w($)&&w($)(...l))},"登录后查看")],64)):w(r)==="mirror"?(o(),s(O,{key:1},[v[7]||(v[7]=e("p",null,"请前往博客主站登录，查看安装包和开发资源。",-1)),v[8]||(v[8]=e("a",{class:"primary",href:"https://qtmyx.netlify.app/install/"},"前往主站",-1))],64)):w(r)==="error"?(o(),s(O,{key:2},[v[9]||(v[9]=e("p",null,"暂时无法加载装机清单，请重试或重新登录。",-1)),e("button",{class:"primary",onClick:v[1]||(v[1]=(...l)=>w(f)&&w(f)(...l))},"重新加载"),e("button",{class:"link",onClick:v[2]||(v[2]=(...l)=>w($)&&w($)(...l))},"重新登录")],64)):(o(),s("p",yn,"正在确认登录状态…"))])])]))])}}}),el=te(Yn,[["__scopeId","data-v-dc541312"]]),ol=JSON.parse('{"title":"装机中心","description":"登录博客后查找 Windows 安装包和开发资源。","frontmatter":{"title":"装机中心","description":"登录博客后查找 Windows 安装包和开发资源。","layout":"page","comment":false,"sidebar":false,"head":[["meta",{"name":"robots","content":"noindex, noarchive"}]]},"headers":[],"relativePath":"install/index.md","filePath":"install/index.md","lastUpdated":1797326360000}'),tl={name:"install/index.md"},sl=Object.assign(tl,{setup(g){return(d,r)=>(o(),s("div",{"data-pagefind-body":!0,"data-pagefind-meta":"date:1797326360000"},[Y(el)]))}});export{ol as __pageData,sl as default};
