// Visual prototype. Scene state lives only in the current browser session.
window.playgroundPrototype = {
  render(checkedIn) {
    return `<section class="playground" aria-labelledby="playground-title">
      <div class="playground-floor" aria-hidden="true"></div>
      <h1 class="playground-title" id="playground-title">好奇心<span>不设边界。</span></h1>
      <p class="playground-intro">秋天没有心的开发游乐场<br>从前端出发，探索 AI 与完整交付。</p>
      <div class="playground-sculpture">
        <button class="sculpture-control" type="button" aria-label="切换三维核心的光谱配色">
          <canvas class="sculpture-canvas" aria-hidden="true"></canvas>
          <span class="sculpture-hint">点击核心，切换光谱</span>
        </button>
        <span class="sculpture-orbit" aria-hidden="true"></span>
      </div>
      <a class="floating-work floating-piece" href="#work">
        <div class="window-strip"><span>我的作品</span><span aria-hidden="true">↗</span></div>
        <div class="mini-river"><canvas class="map-art" width="680" height="420" aria-hidden="true"></canvas>
          <span class="project-cursor">River patrol</span></div>
        <div class="floating-work-caption"><h2>把巡河工作流<br>装进口袋。</h2><span>河道巡查移动端</span></div>
      </a>
      <section class="floating-lab floating-piece" aria-labelledby="play-lab-title">
        <div class="window-strip"><h2 id="play-lab-title">AI 实验室</h2><span aria-hidden="true">↗</span></div>
        <p>让 AI 的建议经得起验证。</p>
        <div class="play-flow" aria-label="查看 AI 协作示例步骤">
          <button type="button" data-play-step="0" aria-pressed="true" aria-controls="play-result">上下文</button>
          <span aria-hidden="true">↗</span>
          <button type="button" data-play-step="1" aria-pressed="false" aria-controls="play-result">假设</button>
          <span aria-hidden="true">↗</span>
          <button type="button" data-play-step="2" aria-pressed="false" aria-controls="play-result">验证</button>
        </div>
        <p id="play-result" class="play-result" aria-live="polite">给出 Auth0 报错与初始化代码，补齐问题上下文。</p>
        <a href="#lab" class="play-lab-link">进入实验室 <span aria-hidden="true">↗</span></a>
      </section>
      <a class="floating-note floating-piece" href="#notes">
        <span class="note-pin" aria-hidden="true"></span>
        <span>开发笔记</span>
        <h2>这个 bug，<br>我好像见过。</h2>
        <p>把踩过的坑写下来。<span aria-hidden="true">↗</span></p>
      </a>
      <a class="floating-profile floating-piece" href="#about">
        <img src="./avatar.webp" alt="" width="62" height="62">
        <div><span>角色档案</span><h2>秋天没有心</h2><p>前端开发 / 持续进化中</p></div>
        <span class="profile-open" aria-hidden="true">↗</span>
      </a>
      <a class="floating-learning floating-piece" href="#roadmap">
        <span class="learning-spark" aria-hidden="true">+</span>
        <div><span>每日学习</span><strong>${
          checkedIn ? '今天又前进了一点。' : '今天，解锁一点新东西。'
        }</strong></div>
        <span aria-hidden="true">↗</span>
      </a>
      <div class="playground-controls"><button type="button" class="motion-toggle" aria-pressed="false">暂停动效</button><button type="button" class="palette-toggle">切换光谱</button></div>
      <a href="#playground-projects" class="playground-scroll">往下探索 <span aria-hidden="true">↓</span></a>
      <p class="playground-feedback visually-hidden" role="status"></p>
    </section>
    <div class="playground-ribbon" aria-label="内容栏目"><div>
      <a href="#work">做点东西</a><span aria-hidden="true">✳</span><a href="#lab">试试 AI</a><span aria-hidden="true">✳</span><a href="#notes">记录问题</a><span aria-hidden="true">✳</span><a href="#roadmap">继续升级</a>
    </div></div>
    <section class="playground-projects" id="playground-projects" aria-labelledby="project-title">
      <div class="project-heading"><h2 id="project-title">想法要落地。<br>作品会说话。</h2><p>把项目背景、个人分工、技术取舍和验证过程，整理成可以追问的案例。</p><a href="#work" class="play-button">打开作品集 <span aria-hidden="true">↗</span></a></div>
      <a class="project-poster" href="#work">
        <div class="poster-map"><canvas class="map-art" width="680" height="420" aria-hidden="true"></canvas></div>
        <div class="poster-copy"><span>作品案例草稿</span><h3>从河道现场，<br>到手机屏幕。</h3><p>河道巡查移动端</p><span class="poster-open" aria-hidden="true">↗</span></div>
      </a>
      <span class="project-outline" aria-hidden="true">build.</span>
    </section>
    <section class="playground-afterthought" aria-labelledby="afterthought-title">
      <h2 id="afterthought-title">还没做完的，<br>也值得记录。</h2>
      <a class="afterthought-entry" href="#idea"><span>灵感收集</span><h3>技能能不能有自己的证据地图？</h3><p>一个关于个人档案的小想法。</p></a>
      <a class="afterthought-entry" href="#roadmap"><span>成长路线</span><h3>下一站，完整交付。</h3><p>让每一次学习都留下可回顾的东西。</p></a>
    </section>`
  },

  mount(root) {
    const scene = root.querySelector('.playground')
    const canvas = root.querySelector('.sculpture-canvas')
    const motionButton = scene.querySelector('.motion-toggle')
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    const messages = [
      '给出 Auth0 报错与初始化代码，补齐问题上下文。',
      '沿着初始化调用栈，检查安全上下文的要求。',
      '切换到 localhost，用 isSecureContext 核对结果。',
    ]
    let paused = reducedMotion.matches
    let visible = true
    let frame = 0
    let time = 0
    let previousTime = 0
    let pointerX = 0
    let pointerY = 0
    let targetX = 0
    let targetY = 0
    let palette = 0
    const renderer = createSculptureRenderer(canvas)

    function draw(timestamp) {
      frame = 0
      if (!active()) {
        syncMotion()
        return
      }
      if (timestamp - previousTime >= 1000 / 30) {
        time += Math.min(timestamp - previousTime, 45) * 0.00035
        previousTime = timestamp
        pointerX += (targetX - pointerX) * 0.08
        pointerY += (targetY - pointerY) * 0.08
        renderer.draw(time, pointerX, pointerY, palette)
      }
      frame = requestAnimationFrame(draw)
    }

    function active() {
      return !paused && visible && !document.hidden && !reducedMotion.matches
    }

    function syncMotion() {
      const stopped = !active()
      scene.dataset.paused = String(stopped)
      motionButton.textContent = reducedMotion.matches
        ? '低动态模式'
        : paused
        ? '开启动效'
        : '暂停动效'
      motionButton.disabled = reducedMotion.matches
      motionButton.setAttribute('aria-pressed', String(paused))
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      previousTime = performance.now()
      if (active()) frame = requestAnimationFrame(draw)
    }

    function resize() {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      const scale = Math.min(devicePixelRatio || 1, 1.5)
      renderer.resize(Math.round(width * scale), Math.round(height * scale))
      renderer.draw(time, pointerX, pointerY, palette)
    }

    function onPointerMove(event) {
      if (paused || reducedMotion.matches || event.pointerType !== 'mouse') return
      const bounds = scene.getBoundingClientRect()
      targetX = (event.clientX - bounds.left) / bounds.width - 0.5
      targetY = (event.clientY - bounds.top) / bounds.height - 0.5
      scene.style.setProperty('--look-x', targetX)
      scene.style.setProperty('--look-y', targetY)
    }

    function onPointerLeave() {
      targetX = targetY = 0
      scene.style.setProperty('--look-x', 0)
      scene.style.setProperty('--look-y', 0)
    }

    function onClick(event) {
      if (event.target.closest('.playground-scroll')) {
        event.preventDefault()
        root.querySelector('#playground-projects').scrollIntoView({
          behavior: reducedMotion.matches ? 'instant' : 'smooth',
        })
      }
      if (event.target.closest('.motion-toggle')) {
        paused = !paused
        syncMotion()
      }
      if (event.target.closest('.sculpture-control, .palette-toggle')) {
        palette = (palette + 1) % 3
        renderer.draw(time, pointerX, pointerY, palette)
        scene.dataset.palette = palette
        scene.querySelector('.playground-feedback').textContent = [
          '蓝紫光谱',
          '青绿光谱',
          '落日光谱',
        ][palette]
      }
      const step = event.target.closest('[data-play-step]')
      if (step) {
        scene
          .querySelectorAll('[data-play-step]')
          .forEach((button) => button.setAttribute('aria-pressed', String(button === step)))
        scene.querySelector('#play-result').textContent = messages[Number(step.dataset.playStep)]
      }
    }

    function onPreferenceChange() {
      paused = reducedMotion.matches
      syncMotion()
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        syncMotion()
      },
      { threshold: 0.05 },
    )
    intersectionObserver.observe(scene)
    scene.addEventListener('pointermove', onPointerMove)
    scene.addEventListener('pointerleave', onPointerLeave)
    scene.addEventListener('click', onClick)
    reducedMotion.addEventListener('change', onPreferenceChange)
    document.addEventListener('visibilitychange', syncMotion)
    resize()
    syncMotion()

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      scene.removeEventListener('pointermove', onPointerMove)
      scene.removeEventListener('pointerleave', onPointerLeave)
      scene.removeEventListener('click', onClick)
      reducedMotion.removeEventListener('change', onPreferenceChange)
      document.removeEventListener('visibilitychange', syncMotion)
      renderer.dispose()
    }
  },
}

function createSculptureRenderer(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false })
  if (!gl) {
    const ctx = canvas.getContext('2d')
    return {
      resize(width, height) {
        canvas.width = width
        canvas.height = height
      },
      draw(time, x, y, palette) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ctx.save()
        ctx.translate(canvas.width / 2, canvas.height / 2)
        ctx.rotate(-0.6)
        for (let i = 0; i < 34; i++) {
          ctx.beginPath()
          ctx.ellipse(
            0,
            0,
            canvas.width * (0.25 + i * 0.003),
            canvas.height * (0.1 + i * 0.004),
            i * 0.036,
            0,
            Math.PI * 2,
          )
          ctx.strokeStyle = ['#a5a3ff', '#8ff1d4', '#f5bba2'][palette]
          ctx.lineWidth = 1.3
          ctx.stroke()
        }
        ctx.restore()
      },
      dispose() {},
    }
  }
  const vertexSource = `
    attribute vec3 position;
    attribute vec3 normal;
    uniform float time;
    uniform vec2 pointer;
    uniform float aspect;
    varying vec3 vNormal;
    varying vec3 vPosition;
    void main() {
      float a = time * .38 + pointer.x * .48;
      float b = -.42 + sin(time * .24) * .12 + pointer.y * .38;
      mat3 ry = mat3(cos(a), 0., -sin(a), 0., 1., 0., sin(a), 0., cos(a));
      mat3 rx = mat3(1., 0., 0., 0., cos(b), sin(b), 0., -sin(b), cos(b));
      mat3 rotation = rx * ry;
      vec3 p = rotation * position;
      vNormal = rotation * normal;
      vPosition = p;
      float depth = 4.9 - p.z;
      gl_Position = vec4(p.x * 2.75 / aspect, p.y * 2.75, depth * .94 - .28, depth);
    }`
  const fragmentSource = `
    precision mediump float;
    varying vec3 vNormal;
    varying vec3 vPosition;
    uniform float palette;
    void main() {
      vec3 n = normalize(vNormal);
      vec3 eye = normalize(vec3(0.,0.,4.9) - vPosition);
      vec3 reflected = reflect(-eye, n);
      float phase = reflected.y * 2.4 + reflected.x * 1.6 + vPosition.y * .6;
      vec3 blue = vec3(.18,.30,.96);
      vec3 violet = vec3(.72,.39,.95);
      if (palette > .5 && palette < 1.5) { blue=vec3(.05,.6,.62); violet=vec3(.58,.9,.32); }
      if (palette > 1.5) { blue=vec3(.9,.26,.30); violet=vec3(.99,.72,.35); }
      vec3 base = mix(blue,violet,.5+.5*sin(phase));
      float fresnel = pow(1.-abs(dot(n,eye)),2.);
      float key = pow(max(0.,dot(reflected,normalize(vec3(-.8,1.2,1.6)))),16.);
      float strip = pow(max(0.,1.-abs(reflected.y*.8+reflected.x*.3-.3)),24.);
      float shade = .42 + .4*max(0.,dot(n,normalize(vec3(-.4,.8,1.))));
      vec3 color = base*shade + vec3(.7,.83,1.) * strip*.75 + vec3(1.)*key*.8 + base*fresnel*.36;
      gl_FragColor=vec4(color,1.);
    }`
  function compile(type, source) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw new Error(gl.getShaderInfoLog(shader))
    return shader
  }
  const program = gl.createProgram()
  const shaders = [
    compile(gl.VERTEX_SHADER, vertexSource),
    compile(gl.FRAGMENT_SHADER, fragmentSource),
  ]
  shaders.forEach((shader) => gl.attachShader(program, shader))
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw new Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)

  const normalize = (v) => {
    const length = Math.hypot(...v)
    return v.map((value) => value / length)
  }
  const cross = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ]
  const center = (t) => {
    const r = 0.88 + 0.28 * Math.cos(3 * t)
    return [r * Math.cos(2 * t), r * Math.sin(2 * t), 0.44 * Math.sin(3 * t)]
  }
  const positions = [],
    normals = [],
    indices = []
  const rings = 160,
    sides = 24
  for (let i = 0; i <= rings; i++) {
    const t = (i / rings) * Math.PI * 2
    const c = center(t),
      next = center(t + 0.001)
    const tangent = normalize(next.map((value, index) => value - c[index]))
    const normal = normalize(cross(tangent, [0, 0, 1]))
    const binormal = cross(tangent, normal)
    for (let j = 0; j <= sides; j++) {
      const angle = (j / sides) * Math.PI * 2
      const n = normal.map(
        (value, index) => value * Math.cos(angle) + binormal[index] * Math.sin(angle),
      )
      positions.push(...c.map((value, index) => value + n[index] * 0.235))
      normals.push(...n)
      if (i < rings && j < sides) {
        const a = i * (sides + 1) + j,
          b = a + sides + 1
        indices.push(a, b, a + 1, b, b + 1, a + 1)
      }
    }
  }
  const buffers = []
  for (const [name, data] of [
    ['position', positions],
    ['normal', normals],
  ]) {
    const buffer = gl.createBuffer()
    buffers.push(buffer)
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW)
    const location = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(location)
    gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 0, 0)
  }
  const indexBuffer = gl.createBuffer()
  buffers.push(indexBuffer)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer)
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW)
  const uniforms = Object.fromEntries(
    ['time', 'pointer', 'aspect', 'palette'].map((name) => [
      name,
      gl.getUniformLocation(program, name),
    ]),
  )
  gl.enable(gl.DEPTH_TEST)
  return {
    resize(width, height) {
      canvas.width = width
      canvas.height = height
      gl.viewport(0, 0, width, height)
    },
    draw(time, x, y, palette) {
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.uniform1f(uniforms.time, time)
      gl.uniform2f(uniforms.pointer, x, y)
      gl.uniform1f(uniforms.aspect, canvas.width / canvas.height)
      gl.uniform1f(uniforms.palette, palette)
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0)
    },
    dispose() {
      buffers.forEach((buffer) => gl.deleteBuffer(buffer))
      shaders.forEach((shader) => gl.deleteShader(shader))
      gl.deleteProgram(program)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}
