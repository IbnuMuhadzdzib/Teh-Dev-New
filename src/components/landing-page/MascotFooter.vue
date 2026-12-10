<script setup lang="ts">
// @ts-nocheck
// MascotFooter.vue: Maskot Teh Developer (daun teh) interaktif.
// Idle: hanya berkedip (ngedip) & scrolling HP dengan napas dan gerak alami.
// Klik: notif compact muncul di ruang kanan tanpa mendorong maskot ke kiri; ekspresi full-motion morphing (terkejut mulut di tengah -> senang tanpa lompat -> kembali full motion ke posisi awal tanpa fade out).
import { ref, onMounted, onBeforeUnmount } from 'vue'

const emit = defineEmits<{
  (e: 'interact'): void
}>()

const root = ref<HTMLElement | null>(null)
let cleanup = () => {}
let triggerFn = () => {}

defineExpose({
  trigger: () => triggerFn(),
})

onMounted(() => {
  const elRoot = root.value
  if (!elRoot) return

  const $ = (id: string) => elRoot.querySelector('#' + id) as SVGGElement | null
  const PI = Math.PI
  const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
  const sm = (x: number) => {
    const c = cl(x)
    return c * c * (3 - 2 * c)
  }
  const easeOutBack = (x: number) => {
    const t = cl(x) - 1
    const c = 1.35
    return 1 + (c + 1) * t * t * t + c * t * t
  }
  const tr = (px: number, py: number, tx = 0, ty = 0, r = 0, sx = 1, sy = 1) =>
    `translate(${(px + tx).toFixed(2)} ${(py + ty).toFixed(2)}) rotate(${r.toFixed(2)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)}) translate(${-px} ${-py})`

  // Element cache
  const E: Record<string, any> = {}
  ;[
    'm', 'shadow', 'upper', 'arm-l', 'phone', 'hand-r',
    'mouth', 'brow-r', 'brow-l', 'eye-r', 'eye-l', 'sw', 'sh', 'sparks',
    'bz', 'rg', 'ba', 'bd', 'bn', 'screen-feed'
  ].forEach((id) => {
    E[id] = $(id)
  })

  // Body warp helper
  const dx = (y: number, k: number) => -k * 13 * Math.pow(Math.max(0, (150 - y) / 150), 1.7)
  const ang = (y: number, k: number) => Math.atan((dx(y - 6, k) - dx(y + 6, k)) / 12) * 57.3
  const bodyEl = $('body')
  const bodyP = bodyEl ? [...bodyEl.querySelectorAll('path')] : []
  const bodyD = bodyP.map((p) => p.getAttribute('d') || '')
  const warp = (d: string, k: number) => {
    if (Math.abs(k) < 0.0005) return d
    return d.replace(/[MC][^MCZ]*/g, (s) => {
      const n = s.slice(1).trim().split(/[\s,]+/).map(Number)
      const o: string[] = []
      for (let i = 0; i < n.length; i += 2) {
        o.push((n[i] + dx(n[i + 1], k)).toFixed(2) + ' ' + n[i + 1])
      }
      return s[0] + o.join(' ')
    })
  }

  // Mouth path morphing setup: [L, T1, T2, R, B2, B1]
  const mouthFill = elRoot.querySelector('#mouth-fill') as SVGPathElement
  const mouthClipPath = elRoot.querySelector('#mouth-clip-path') as SVGPathElement
  const mouthStroke = elRoot.querySelector('#mouth-stroke') as SVGPathElement

  const M_IDLE = [
    [41.97, 96.05],
    [42.43, 100.36],
    [47.45, 102.45],
    [50.0, 101.74],
    [47.45, 102.45],
    [42.43, 100.36],
  ]
  const M_SHOCK = [
    [63.5, 100.5],
    [63.5, 93.0],
    [76.5, 93.0],
    [76.5, 100.5],
    [76.5, 108.5],
    [63.5, 108.5],
  ]
  const M_HAPPY = [
    [58.0, 97.5],
    [64.0, 99.0],
    [76.0, 99.0],
    [82.0, 97.5],
    [83.5, 111.5],
    [56.5, 111.5],
  ]

  function buildMouthPath(wShock: number, wHappy: number, xOff: number) {
    const sum = wShock + wHappy
    const sW = sum > 1 ? wShock / sum : wShock
    const hW = sum > 1 ? wHappy / sum : wHappy
    const iW = Math.max(0, 1 - sW - hW)
    const pts = M_IDLE.map((_, k) => [
      iW * M_IDLE[k][0] + sW * M_SHOCK[k][0] + hW * M_HAPPY[k][0] + xOff,
      iW * M_IDLE[k][1] + sW * M_SHOCK[k][1] + hW * M_HAPPY[k][1],
    ])
    const f = (p: number[]) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`
    return `M${f(pts[0])}C${f(pts[1])} ${f(pts[2])} ${f(pts[3])}C${f(pts[4])} ${f(pts[5])} ${f(pts[0])}Z`
  }

  // Eyes setup (both top and bottom green lids move physically, zero fade!)
  const eyes = ['eye-r', 'eye-l'].map((id) => {
    const g = $(id)!
    const p = g.querySelector('.pupil') as SVGPathElement
    const lt = g.querySelector('.lid-top') as SVGCircleElement
    const lb = g.querySelector('.lid-bot') as SVGCircleElement
    const b = p.getBBox()
    return {
      id,
      g,
      p,
      lt,
      lb,
      cx: b.x + b.width / 2,
      cy: b.y + b.height / 2,
      ex: id === 'eye-r' ? 87 : 55,
    }
  })

  // Compact notification chips (width=108, height=20) — top-to-bottom launch order so chips never overlap mid-flight!
  const defs: [string, number, number][] = [
    ['Video Editing', 0.12, -2],
    ['UI/UX Design', 0.32, 23],
    ['Company Profile', 0.52, 48],
  ]
  const chipsContainer = $('chips')!
  const CHIP_W = 108
  const CHIP_H = 20
  const chips = defs.map(([t, at, y], i) => {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g')
    g.innerHTML = `<rect x="1.5" y="2" width="${CHIP_W}" height="${CHIP_H}" rx="7" fill="#000"/><rect width="${CHIP_W}" height="${CHIP_H}" rx="7" fill="#fff" stroke="#000" stroke-width="1.4"/><rect x="3.5" y="3.5" width="13" height="13" rx="4" fill="#37B261" stroke="#000" stroke-width="1.1"/><path d="M10 6.4c-1.7 0-2.6 1.2-2.6 2.7v1.5l-.8.9h6.8l-.8-.9V9.1c0-1.5-.9-2.7-2.6-2.7zM9.2 12.2a.9.9 0 001.6 0z" fill="#fff"/><text x="20" y="8.4" font-size="3.9" fill="#5a6b5f" letter-spacing=".3">TEHDEV · ORDER</text><text x="20" y="15.8" font-size="6.1" font-weight="800">${t}</text><rect x="83" y="3.5" width="21" height="7.5" rx="3.75" fill="#FFD23F" stroke="#000" stroke-width="1"/><text x="93.5" y="9.0" font-size="4.3" font-weight="800" text-anchor="middle">NEW</text>`
    g.setAttribute('opacity', '0')
    chipsContainer.appendChild(g)
    return { g, at, y, i }
  })

  // ── Critically-Damped Smooth Springs ────────────────────────────────────────
  type SpringVal = { v: number; vel: number; target: number }
  const makeSpring = (v = 0): SpringVal => ({ v, vel: 0, target: v })
  const stepSpring = (s: SpringVal, dt: number, stiffness = 85, damping = 18.5) => {
    const force = (s.target - s.v) * stiffness
    s.vel += force * dt
    s.vel *= Math.exp(-damping * dt)
    s.v += s.vel * dt
    return s.v
  }

  const S = {
    shock: makeSpring(0),
    happy: makeSpring(0),
    front: makeSpring(0),
    lean: makeSpring(0),
    hover: makeSpring(0),
    ptrX: makeSpring(0),
    ptrY: makeSpring(0),
    squash: makeSpring(1),
  }

  let notifActive = false
  let notifAge = 0
  const NOTIF_DURATION = 4.5

  // Natural blink scheduler
  let blinkTimer = 1.5
  let blinkProgress = -1
  let doubleBlinkQueued = false
  let globalTime = 0

  function triggerInteraction() {
    notifActive = true
    notifAge = 0
    emit('interact')
    start()
  }
  triggerFn = triggerInteraction

  function update(dt: number) {
    globalTime += dt

    // ── 1. Natural Blink Scheduler ────────────────────────────────────────────
    if (blinkProgress >= 0) {
      blinkProgress += dt / 0.16
      if (blinkProgress >= 1) {
        blinkProgress = -1
        if (doubleBlinkQueued) {
          doubleBlinkQueued = false
          blinkTimer = 0.09
        } else {
          blinkTimer = 2.2 + Math.random() * 2.4
          if (Math.random() < 0.25) doubleBlinkQueued = true
        }
      }
    } else {
      blinkTimer -= dt
      if (blinkTimer <= 0) blinkProgress = 0
    }
    const blinkRaw = blinkProgress >= 0 ? Math.sin(blinkProgress * PI) : 0

    // ── 2. Continuous Smooth Expression Envelopes (Grounded, No Jumping) ───────
    let tShock = 0
    let tHappy = 0
    let tFront = 0
    let tSquash = 1
    let tLean = S.ptrX.v * 0.06 * S.hover.v

    if (notifActive) {
      notifAge += dt

      const shockIn = sm(notifAge / 0.16)
      const shockOut = sm((notifAge - 0.65) / 0.42)
      tShock = shockIn * (1 - shockOut)

      const happyIn = sm((notifAge - 0.62) / 0.5)
      const happyOut = sm((notifAge - 2.95) / 0.85)
      tHappy = happyIn * (1 - happyOut)

      const frontIn = sm(notifAge / 0.18)
      const frontOut = sm((notifAge - 3.0) / 0.85)
      tFront = frontIn * (1 - frontOut)

      const happyPulse = Math.sin((notifAge - 0.65) * 4.8) * tHappy
      tLean = -0.14 * tShock + 0.11 * happyPulse + S.ptrX.v * 0.04 * S.hover.v
      tSquash = 1 + 0.05 * tShock - 0.03 * Math.abs(happyPulse)

      if (notifAge >= NOTIF_DURATION) {
        notifActive = false
        notifAge = 0
      }
    }

    S.shock.target = tShock
    S.happy.target = tHappy
    S.front.target = tFront
    S.squash.target = tSquash
    S.lean.target = tLean

    const sh = cl(stepSpring(S.shock, dt, 190, 22), 0, 1.05)
    const hp = cl(stepSpring(S.happy, dt, 85, 18.5), 0, 1.05)
    const fr = cl(stepSpring(S.front, dt, 90, 19), 0, 1.05)
    const bk = stepSpring(S.lean, dt, 80, 18)
    const hov = stepSpring(S.hover, dt, 90, 19)
    const pxPtr = stepSpring(S.ptrX, dt, 80, 18)
    const pyPtr = stepSpring(S.ptrY, dt, 80, 18)
    const sqY = cl(stepSpring(S.squash, dt, 105, 19), 0.9, 1.1)

    // ── 3. Idle Scrolling & Breathing ─────────────────────────────────────────
    const idleW = cl(1 - Math.max(sh, hp * 0.95, fr * 0.75))
    const scrollPhase = (globalTime % 2.4) / 2.4
    const swipeWave = Math.sin(scrollPhase * PI * 2) * 0.65 + Math.sin(scrollPhase * PI * 4) * 0.35
    const sw = swipeWave * idleW
    const br = 1 - 0.016 * Math.sin(globalTime * 2.0)

    // Phone buzz when notifications launch
    let vib = 0
    let cnt = 0
    let pop = 0
    let pulse = 0
    if (notifActive) {
      defs.forEach(([, at]) => {
        const d = notifAge - at
        if (d >= 0) cnt++
        if (d > 0 && d < 0.36) vib += Math.sin(d * 85) * (1 - d / 0.36)
        if (d > 0 && d < 0.38) pulse = Math.max(pulse, d / 0.38)
        if (d > 0.04 && d < 0.5) pop = Math.max(pop, easeOutBack((d - 0.04) / 0.32))
      })
    }
    const bz = Math.sin(globalTime * 68) * (vib !== 0 ? 0.5 : 0) * Math.min(1, Math.abs(vib) * 2.2)

    // Grounded squash & stretch anchored at feet (y = 204.77)
    const sy = sqY
    const sx = 1 / Math.sqrt(sy)

    if (E.shadow) {
      E.shadow.setAttribute('transform', tr(61, 204.77, bz * 0.5, 0, 0, sx, 1))
    }
    E.m.setAttribute('transform', tr(61, 204.77, bz, 0, 0, sx, sy))

    // Upper body sway
    const swayRot = 1.1 * Math.sin(globalTime * 1.4) * idleW + hp * 2.6 * Math.sin(globalTime * 4.8)
    E.upper.setAttribute('transform', tr(60, 150, 0, 0, swayRot, 1, br))

    // Body leaf warp
    bodyP.forEach((p, i) => p.setAttribute('d', warp(bodyD[i], bk)))

    // Left arm: scrolls phone in idle, gentle happy wave, returns smoothly
    const armScrollRot = sw * 2.5 - 16 * bk
    const armHappyWave = (9 + 4.5 * Math.sin(globalTime * 5.2)) * hp
    const armShockRot = 5 * sh
    E['arm-l'].setAttribute(
      'transform',
      tr(17, 109, dx(109, bk) - 2 * hp, 2 * hp, armScrollRot + armHappyWave + armShockRot + ang(109, bk), 1, 1)
    )

    // Phone & right hand
    const pr = -10 * bk + vib * 2.2 + sw * 0.8 - 9 * hp - 5 * sh
    const ptx = dx(118, bk) - bk * 2.5 + vib * 0.8 + 1.5 * hp
    const pty = -bk * 5 + sw * 0.6 - 4 * hp - 3 * sh
    const pt = `translate(${ptx.toFixed(2)} ${pty.toFixed(2)}) rotate(${pr.toFixed(2)} 105 125)`
    E.phone.setAttribute('transform', pt)
    E['hand-r'].setAttribute('transform', pt)

    // Phone screen scrolling feed
    if (E['screen-feed']) {
      const feedY = ((globalTime * 14) % 24) * idleW
      E['screen-feed'].setAttribute('transform', `translate(0 ${(-feedY).toFixed(2)})`)
    }

    // Eyebrows
    const browLift = -7 * sh - 4.5 * hp - 1.5 * hov
    const browTilt = 5.5 * sh - 3.5 * hp
    E['brow-r'].setAttribute('transform', tr(101, 45, dx(45, bk) + 2.5 * fr, browLift, ang(45, bk) - browTilt, 1, 1 + 0.12 * sh))
    E['brow-l'].setAttribute('transform', tr(47, 45, dx(45, bk) - 6.5 * fr, browLift, ang(45, bk) + browTilt, 1, 1 + 0.12 * sh))

    // Eyes: physical top + bottom green eyelids!
    // Blink: lid-bot rises -42px (r=22 covers r=20 completely, ZERO white sliver!).
    // Happy: lid-top slides down +42px AND lid-bot rises -22px, so lid-bot's black top rim physically rises into the crescent arc (ZERO fade!).
    const eyeScaleX = 1 + 0.12 * sh - 0.02 * hp
    const eyeScaleY = 1 + 0.14 * sh - 0.02 * hp
    const pupilScaleX = 1 - 0.32 * sh
    const pupilScaleY = 1 - 0.25 * sh

    const idleLookX = 0.8 + 0.4 * Math.sin(globalTime * 1.3) * idleW
    const idleLookY = 1.6 + 1.4 * Math.sin(scrollPhase * PI * 2) * idleW
    const ptrLookX = pxPtr * 4.0 * hov * (1 - sh)
    const ptrLookY = pyPtr * 3.0 * hov * (1 - sh)
    const frontLookX = -2.0 * fr

    const finalLookX = idleLookX * (1 - hov * 0.65 - fr * 0.9) + ptrLookX + frontLookX
    const finalLookY = idleLookY * (1 - hov * 0.65 - fr * 0.9) + ptrLookY

    const effectiveBlink = blinkRaw * (1 - sh * 0.9) * (1 - hp * 0.9)
    const lidTopY = 43.23 * cl(hp)
    const lidBotY = -Math.max(43.23 * effectiveBlink, 23.2 * cl(hp)) + 6 * sh

    eyes.forEach((e) => {
      const eyeShiftX = e.id === 'eye-l' ? -4 * fr : 1 * fr
      e.g.setAttribute('transform', tr(e.ex, 72, dx(72, bk) + eyeShiftX, 0, ang(72, bk), eyeScaleX, eyeScaleY))
      e.p.setAttribute('transform', tr(e.cx, e.cy, finalLookX, finalLookY, 0, pupilScaleX, pupilScaleY))
      e.lt.setAttribute('transform', `translate(0 ${lidTopY.toFixed(2)})`)
      e.lb.setAttribute('transform', `translate(0 ${lidBotY.toFixed(2)})`)
    })

    // Mouth: pure full-motion path morphing between Idle Smile <-> Centered 'O' <-> Centered Wide Grin! (ZERO fade!)
    const mouthD = buildMouthPath(cl(sh), cl(hp), dx(103, bk))
    mouthFill.setAttribute('d', mouthD)
    mouthClipPath.setAttribute('d', mouthD)
    mouthStroke.setAttribute('d', mouthD)

    // FX: Sweat drop & shock lines & sparkles (scale smoothly, never overlap brows)
    if (E.sw) {
      const swS = cl(sh * 1.15)
      E.sw.setAttribute('opacity', swS > 0.02 ? '1' : '0')
      E.sw.setAttribute('transform', tr(105, 36, dx(36, bk), cl((notifAge - 0.08) / 0.5) * 7, 0, swS, swS))
    }
    if (E.sh) {
      const shS = cl(sh * 1.15)
      E.sh.setAttribute('opacity', shS > 0.02 ? '1' : '0')
      E.sh.setAttribute('transform', tr(52, -3, dx(0, bk), 0, 0, shS, shS))
    }
    if (E.sparks) {
      const spS = cl(hp * 1.1) * (0.92 + 0.08 * Math.sin(globalTime * 6))
      E.sparks.setAttribute('opacity', spS > 0.02 ? '1' : '0')
      E.sparks.setAttribute('transform', tr(62, -4, dx(0, bk), -2 * hp, Math.sin(globalTime * 3.5) * 5, spS, spS))
    }

    // Phone buzz rings
    E.rg.setAttribute('transform', `scale(${(0.5 + pulse * 1.5).toFixed(3)})`)
    E.rg.setAttribute('opacity', pulse > 0 && pulse < 1 ? (1 - pulse).toFixed(2) : '0')
    E.ba.setAttribute('opacity', pulse > 0 && pulse < 1 ? (1 - pulse * 0.85).toFixed(2) : '0')
    E.ba.setAttribute('transform', `scale(${(0.75 + pulse * 0.5).toFixed(3)})`)
    E.bz.setAttribute('transform', `translate(${(110 + ptx + vib * 0.8).toFixed(2)} ${(112 + pty).toFixed(2)})`)

    // Notification counter badge
    const badgeIn = sm(notifAge / 0.25)
    const badgeOut = 1 - sm((notifAge - (NOTIF_DURATION - 0.85)) / 0.45)
    const badgeScale = notifActive ? badgeIn * badgeOut * (1 + 0.12 * Math.max(0, pop - 0.9)) : 0
    E.bd.setAttribute('transform', `translate(${(114 + ptx).toFixed(2)} ${(85 + pty).toFixed(2)}) scale(${badgeScale.toFixed(3)})`)
    E.bd.setAttribute('opacity', badgeScale > 0.01 ? '1' : '0')
    E.bn.textContent = String(Math.max(1, cnt))

    // Compact notification chips: fly out to right of stationary mascot, then fly back into phone!
    // Mascot sits at translate(44, 0) inside 286px viewBox -> phone is around x=156, chips land at x=166..274!
    chips.forEach((c) => {
      if (!notifActive) {
        c.g.setAttribute('opacity', '0')
        return
      }
      const retStart = NOTIF_DURATION - 0.95 + (2 - c.i) * 0.07
      const isReturning = notifAge > retStart
      let pf = 0
      let s = 1
      if (!isReturning) {
        const ph = (notifAge - c.at) / 0.5
        if (ph <= 0) {
          c.g.setAttribute('opacity', '0')
          return
        }
        pf = sm(ph)
        s = easeOutBack(cl(ph))
      } else {
        const rph = cl((notifAge - retStart) / 0.48)
        pf = 1 - sm(rph)
        s = pf
      }

      const arc = (isReturning ? 1 : -1) * Math.sin(PI * pf) * 16
      const originX = 142 + ptx
      const originY = 104 + pty
      const targetX = 162 + CHIP_W / 2
      const targetY = c.y + CHIP_H / 2 + (!isReturning && pf >= 0.99 ? Math.sin(globalTime * 2.4 + c.i * 1.8) * 0.8 : 0)

      const cx = originX + (targetX - originX) * pf
      const cy = originY + (targetY - originY) * pf + arc
      const Scl = Math.max(0, pf * (isReturning ? 1 : 0.88 + 0.12 * s))
      const r = isReturning ? 12 * (1 - pf) : -16 * (1 - s)

      c.g.setAttribute(
        'transform',
        `translate(${cx.toFixed(2)} ${cy.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${Scl.toFixed(3)} ${Scl.toFixed(3)}) translate(${-CHIP_W / 2} ${-CHIP_H / 2})`
      )
      c.g.setAttribute('opacity', Scl > 0.01 ? '1' : '0')
    })
  }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  let lastNow = performance.now()
  let raf = 0
  let vis = false

  const frame = (now: number) => {
    raf = 0
    if (!vis || document.hidden) return
    const dt = Math.min(0.04, (now - lastNow) / 1000)
    lastNow = now
    update(dt)
    raf = requestAnimationFrame(frame)
  }

  const start = () => {
    if (reduce || raf || !vis || document.hidden) return
    lastNow = performance.now()
    raf = requestAnimationFrame(frame)
  }
  const stop = () => {
    if (raf) cancelAnimationFrame(raf)
    raf = 0
  }

  update(0.016)

  const io = new IntersectionObserver(
    ([entry]) => {
      vis = entry.isIntersecting
      vis ? start() : stop()
    },
    { threshold: 0.1 }
  )
  io.observe(elRoot)

  const onVis = () => (document.hidden ? stop() : start())
  document.addEventListener('visibilitychange', onVis)

  const onPointerMove = (e: PointerEvent) => {
    if (reduce) return
    const rect = elRoot.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    S.hover.target = 1
    S.ptrX.target = cl(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1)
    S.ptrY.target = cl(((e.clientY - rect.top) / rect.height) * 2 - 1, -1, 1)
  }

  const onPointerLeave = () => {
    S.hover.target = 0
    S.ptrX.target = 0
    S.ptrY.target = 0
  }

  elRoot.addEventListener('pointermove', onPointerMove)
  elRoot.addEventListener('pointerleave', onPointerLeave)

  cleanup = () => {
    stop()
    io.disconnect()
    document.removeEventListener('visibilitychange', onVis)
    elRoot.removeEventListener('pointermove', onPointerMove)
    elRoot.removeEventListener('pointerleave', onPointerLeave)
  }
})

onBeforeUnmount(() => cleanup())
</script>

<template>
  <div ref="root" class="tm" aria-hidden="true">
    <svg fill="none" aria-hidden="true" viewBox="6 -10 274 222" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
      <g id="stage" transform="translate(38,0)">
        <g id="m" transform="translate(8,0)">
          <ellipse id="shadow" cx="61" cy="204.77" rx="61" ry="5.5" fill="black" fill-opacity="0.5"/>
          <g id="legs">
            <path d="M75.5 193.77L72.4764 140.27L63.4764 145.77L62 198.77C57.9999 200.77 59.4763 204.77 59.4763 204.77H102.976C108.976 191.77 88.2143 179.158 75.5 193.77Z" fill="white"/>
            <path d="M75.5 193.77L72.4764 140.27L63.4764 145.77L62 198.77C57.9999 200.77 59.4763 204.77 59.4763 204.77H102.976C108.976 191.77 88.2143 179.158 75.5 193.77ZM75.5 193.77L71.5 197.77" stroke-width="1.7" stroke-linecap="round" stroke="black"/>
            <path d="M64.3142 144.356L72.1821 140.27L73.022 152.899L64.022 153.27L64.3142 144.356Z" fill="black" stroke-width="1.7" stroke="black"/>
            <path d="M60.7342 204.77H22.4996C21.6851 201.734 21.5286 199.06 21.8872 196.77C22.1222 195.269 22.5786 193.934 23.2161 192.77C26.8455 186.144 36.3448 185.083 44.283 190.77L47.7341 140.27L56.7341 145.77L58.2105 198.77C62.2106 200.77 60.7342 204.77 60.7342 204.77Z" fill="white"/>
            <path d="M22.4996 204.77L21.6787 204.99L21.8476 205.62H22.4996V204.77ZM60.7342 204.77V205.62H61.3265L61.5316 205.064L60.7342 204.77ZM47.7341 140.27L48.1773 139.545L46.9816 138.814L46.8861 140.212L47.7341 140.27ZM56.7341 145.77L57.5838 145.746L57.5709 145.285L57.1773 145.045L56.7341 145.77ZM58.2105 198.77L57.3608 198.794L57.375 199.303L57.8304 199.53L58.2105 198.77ZM51.2514 200.173C51.474 200.586 51.9895 200.741 52.4028 200.518C52.8162 200.296 52.9708 199.78 52.7482 199.367L51.9998 199.77L51.2514 200.173ZM23.2161 192.77L22.4706 192.362H22.4706L23.2161 192.77ZM35 193.62C35.4694 193.62 35.85 193.239 35.85 192.77C35.85 192.301 35.4694 191.92 35 191.92V192.77V193.62ZM21.8872 196.77L21.0474 196.638V196.638L21.8872 196.77ZM31 197.62C31.4694 197.62 31.85 197.239 31.85 196.77C31.85 196.301 31.4694 195.92 31 195.92V196.77V197.62ZM22.4996 204.77V205.62H60.7342V204.77V203.92H22.4996V204.77ZM47.7341 140.27L47.2909 140.995L56.2909 146.495L56.7341 145.77L57.1773 145.045L48.1773 139.545L47.7341 140.27ZM60.7342 204.77C61.5316 205.064 61.5318 205.064 61.5319 205.063C61.532 205.063 61.5322 205.063 61.5323 205.062C61.5325 205.062 61.5328 205.061 61.5331 205.06C61.5337 205.059 61.5343 205.057 61.5351 205.055C61.5366 205.051 61.5384 205.045 61.5406 205.039C61.5448 205.027 61.5504 205.011 61.5569 204.991C61.57 204.951 61.5872 204.897 61.6068 204.829C61.6457 204.693 61.6944 204.503 61.7379 204.27C61.8245 203.807 61.894 203.159 61.8178 202.431C61.661 200.935 60.8862 199.157 58.5906 198.01L58.2105 198.77L57.8304 199.53C59.5349 200.382 60.0219 201.605 60.127 202.609C60.1817 203.131 60.1321 203.608 60.0668 203.958C60.0345 204.131 59.999 204.269 59.9729 204.359C59.9599 204.405 59.9493 204.438 59.9427 204.458C59.9394 204.468 59.9371 204.475 59.9361 204.478C59.9355 204.479 59.9353 204.48 59.9354 204.479C59.9355 204.479 59.9356 204.479 59.9358 204.478C59.936 204.478 59.9361 204.478 59.9362 204.477C59.9363 204.477 59.9365 204.477 59.9365 204.476C59.9366 204.476 59.9368 204.476 60.7342 204.77ZM58.2105 198.77L59.0602 198.746L57.5838 145.746L56.7341 145.77L55.8844 145.794L57.3608 198.794L58.2105 198.77ZM47.7341 140.27L46.8861 140.212L43.435 190.712L44.283 190.77L45.131 190.828L48.5821 140.328L47.7341 140.27ZM51.9998 199.77L52.7482 199.367C50.5686 195.319 47.791 192.238 44.778 190.079L44.283 190.77L43.788 191.461C46.5788 193.46 49.1878 196.34 51.2514 200.173L51.9998 199.77ZM44.283 190.77L44.778 190.079C36.6069 184.225 26.4411 185.113 22.4706 192.362L23.2161 192.77L23.9616 193.178C27.2499 187.175 36.0828 185.941 43.788 191.461L44.283 190.77ZM23.2161 192.77V193.62H35V192.77V191.92H23.2161V192.77ZM23.2161 192.77L22.4706 192.362C21.783 193.617 21.2967 195.047 21.0474 196.638L21.8872 196.77L22.7269 196.902C22.9478 195.492 23.3742 194.251 23.9616 193.178L23.2161 192.77ZM21.8872 196.77L21.0474 196.638C20.6673 199.066 20.8391 201.861 21.6787 204.99L22.4996 204.77L23.3206 204.55C22.531 201.607 22.3899 199.054 22.7269 196.902L21.8872 196.77ZM21.8872 196.77V197.62H31V196.77V195.92H21.8872V196.77Z" fill="black"/>
            <path d="M56.7154 144.476L48.1012 140.27L47.022 152.888L57.022 153.27L56.7154 144.476Z" fill="black" stroke-width="1.7" stroke="black"/>
          </g>

          <g id="upper">
            <g id="body">
              <path d="M10.7747 97.5362C8.35757 43.7457 44.9698 36.3627 36 0.269989C67.5 4.76999 84.8686 30.77 91.664 71.5362C94.6644 89.5362 107.165 138.036 64.6646 149.036C34.6646 149.036 20.2747 137.536 10.7747 97.5362Z" fill="#54AF5C"/>
              <path d="M64.1642 148.537C64.997 143.632 65.6677 139.469 66.0479 135.537M66.0479 135.537C68.1644 127.537 70.7207 121.394 71.4999 112.27C73.1025 87.339 73.8838 72.8579 69.4999 54.77M66.0479 135.537C53.2052 126.137 53 127.77 50 112.27M64.1642 38.77C62.6642 31.77 64.1642 22.0366 37.4999 1.76999M64.1642 38.77C58.1642 33.77 52.3868 33.4634 46 25.77M64.1642 38.77C65.6642 45.77 69.4999 54.77 69.4999 54.77M69.4999 54.77C74.5973 45.6021 73.5 38.77 71.4999 27.77" stroke-width="2" stroke-linecap="round" stroke="#308033"/>
              <path d="M64.6646 149.036C107.165 138.036 94.6644 89.5362 91.664 71.5362C87.5712 29.9931 65.4404 6.09653 37.9408 1.01807C37.2495 0.8904 36.6643 1.53842 36.7964 2.22891C41.5867 27.2738 27.8982 37.0503 18.3929 56.3884C8.15053 77.2257 7.8378 103.33 19.2747 123.536C28.2747 140.036 43.1875 149.036 64.6646 149.036Z" stroke-width="2" stroke="black"/>
            </g>

            <g id="brow-r">
              <use xlink:href="#stroke0_2433_33" fill="#54AF5C"/>
              <mask id="stroke1_2433_33" fill="white"><use xlink:href="#stroke0_2433_33"/></mask>
              <path d="M98.3079 46.2083C102.768 49.0169 107.129 42.0249 98.8654 38.1997C90.9812 35.3561 88.019 43.5097 94.8522 44.738C96.0873 44.96 97.246 45.5396 98.3079 46.2083Z" stroke-width="4.69693" stroke="black" mask="url(#stroke1_2433_33)"/>
            </g>
            <g id="brow-l">
              <use xlink:href="#stroke2_2433_33" fill="#54AF5C"/>
              <mask id="stroke3_2433_33" fill="white"><use xlink:href="#stroke2_2433_33"/></mask>
              <path d="M44.4962 45.1382C49.744 44.6442 48.9365 36.4434 40.0544 38.451C32.0717 41.0052 34.696 49.2736 40.8607 46.0802C41.975 45.503 43.2468 45.2559 44.4962 45.1382Z" stroke-width="4.69693" stroke="black" mask="url(#stroke3_2433_33)"/>
            </g>

            <g id="eye-r">
              <mask id="mask0_2433_33" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="67" y="52" width="40" height="41">
                <circle cx="87" cy="72.27" r="20" fill="#F6F6F6"/>
              </mask>
              <g mask="url(#mask0_2433_33)">
                <circle cx="87" cy="72.27" r="20" fill="#F6F6F6"/>
                <path d="M99.8911 78.0811C98.6587 85.4344 94.1271 90.8034 89.7696 90.073C85.9114 89.4264 83.4832 84.2148 83.833 77.9246L92.0011 76.7587L84.9574 72.0294C86.8104 66.5005 90.5826 62.8327 94.2326 63.4445C98.5901 64.1748 101.123 70.7278 99.8911 78.0811Z" fill="black" class="pupil"/>
                <circle class="lid-top" cx="87" cy="29.04" r="22" fill="#54AF5C"/>
                <circle class="lid-bot" cx="87" cy="115.5" r="22" fill="#54AF5C" stroke-width="2.2" stroke="#000600"/>
                <circle cx="87" cy="72.27" r="19" stroke-width="2" stroke="#000600"/>
              </g>
            </g>

            <g id="eye-l">
              <mask id="mask1_2433_33" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="35" y="52" width="40" height="41">
                <circle cx="55" cy="72.27" r="20" fill="#F6F6F6"/>
              </mask>
              <g mask="url(#mask1_2433_33)">
                <circle cx="55" cy="72.27" r="20" fill="#F6F6F6"/>
                <path d="M66.8075 79.5076C65.1742 86.7823 60.3555 91.8951 56.0446 90.9273C52.2275 90.0703 50.0883 84.7335 50.782 78.472L59.0018 77.7551L52.2276 72.6472C54.3805 67.2281 58.3479 63.7723 61.9589 64.583C66.2699 65.5508 68.4407 72.2328 66.8075 79.5076Z" fill="black" class="pupil"/>
                <circle class="lid-top" cx="55" cy="29.04" r="22" fill="#54AF5C"/>
                <circle class="lid-bot" cx="55" cy="115.5" r="22" fill="#54AF5C" stroke-width="2.2" stroke="#000600"/>
                <circle cx="55" cy="72.27" r="19" stroke-width="2" stroke="#000600"/>
              </g>
            </g>

            <g id="mouth">
              <defs>
                <clipPath id="mouth-clip">
                  <path id="mouth-clip-path" d="M41.97 96.05C42.43 100.36 47.45 102.45 50.00 101.74C47.45 102.45 42.43 100.36 41.97 96.05Z"/>
                </clipPath>
              </defs>
              <path id="mouth-fill" fill="#111" d="M41.97 96.05C42.43 100.36 47.45 102.45 50.00 101.74C47.45 102.45 42.43 100.36 41.97 96.05Z"/>
              <g clip-path="url(#mouth-clip)">
                <path id="mouth-tongue" d="M 55 107.2 C 62 102.5 78 102.5 85 107.2 L 85 116 L 55 116 Z" fill="#FEFEFE"/>
              </g>
              <path id="mouth-stroke" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M41.97 96.05C42.43 100.36 47.45 102.45 50.00 101.74C47.45 102.45 42.43 100.36 41.97 96.05Z"/>
            </g>

            <g id="arm-l">
              <path d="M81.9646 117.823C68.7783 109.097 61.0886 111.694 49.0672 123.246C29.2578 126.739 30.504 118.392 28.0061 108.193C26.627 100.08 16.8101 100.885 16.8368 108.822C20.5458 134.423 30.2781 139.927 54.9506 131.562C58.5 133.27 59.5 132.77 63 132.77C63.9537 132.745 65.0466 132.641 66.1263 132.439C69.0262 131.895 71.8303 130.639 71.5842 128.273C74.8696 127.166 76.2108 125.71 73.753 121.139C83 127.27 86.0544 120.869 81.9646 117.823Z" fill="white"/>
              <path d="M69 119.27C70.2 119.27 72.6687 120.516 73.753 121.139C83 127.27 86.0544 120.869 81.9646 117.823C68.7783 109.097 61.0886 111.694 49.0672 123.246C29.2578 126.739 30.504 118.392 28.0061 108.193C26.627 100.08 16.8101 100.885 16.8368 108.822C20.5458 134.423 30.2781 139.927 54.9506 131.562C58.5 133.27 59.5 132.77 63 132.77C63.9537 132.745 65.0466 132.641 66.1263 132.439M73.753 121.139C76.2108 125.71 74.8696 127.166 71.5842 128.273M71.5842 128.273C70.5 126.77 70.3801 126.314 66.6377 124.452M71.5842 128.273C71.8303 130.639 69.0262 131.895 66.1263 132.439M66.1263 132.439C65.5 130.77 62.6 128.268 61 128.27" stroke-width="1.7" stroke-linecap="round" stroke="black"/>
              <path d="M16.8367 108.822C16.81 100.885 26.6269 100.08 28.006 108.193C28.0576 108.403 28.1075 108.613 28.1561 108.822L17.1789 111.023C17.0595 110.307 16.9455 109.573 16.8367 108.822Z" fill="black"/>
              <path d="M17.1789 111.023C17.0595 110.307 16.9455 109.573 16.8367 108.822C16.81 100.885 26.6269 100.08 28.006 108.193C28.0576 108.403 28.1075 108.613 28.1561 108.822L17.1789 111.023ZM23 116.77L18.5999 117.77C18.3066 116.66 18.0343 115.494 17.7816 114.27C17.5668 113.23 17.3662 112.147 17.1789 111.023M17.7816 114.27L25.4999 112.77" stroke-width="1.7" stroke-linecap="round" stroke="black"/>
            </g>

            <g id="phone">
              <use xlink:href="#stroke4_2433_33" fill="#C7D7C8"/>
              <mask id="stroke5_2433_33" fill="white"><use xlink:href="#stroke4_2433_33"/></mask>
              <path d="M99.3614 129.554L85.1547 131.513C84.5647 131.594 83.9665 131.44 83.4901 131.082L80.3308 128.713C78.6472 127.45 78.058 125.192 78.9098 123.268L91.7154 94.3368C92.3344 92.9383 93.6187 91.9478 95.1285 91.7042L107.755 89.6678C109.289 89.4202 110.873 89.9574 111.824 91.1873C113.49 93.3426 114.079 94.9204 114.166 97.8232C114.175 98.1424 114.109 98.4603 113.982 98.7529L101.124 128.219C100.809 128.94 100.141 129.446 99.3614 129.554Z" stroke-width="4" stroke="black" mask="url(#stroke5_2433_33)"/>
              <use xlink:href="#stroke6_2433_33" fill="#54AF5C"/>
              <mask id="stroke7_2433_33" fill="white"><use xlink:href="#stroke6_2433_33"/></mask>
              <g mask="url(#stroke7_2433_33)" opacity="0.32">
                <g id="screen-feed" stroke="#E9FCEB" stroke-width="1.6" stroke-linecap="round">
                  <line x1="94" y1="98" x2="107" y2="96"/>
                  <line x1="92" y1="104" x2="104" y2="102"/>
                  <line x1="89" y1="110" x2="102" y2="108"/>
                  <line x1="87" y1="116" x2="99" y2="114"/>
                  <line x1="84" y1="122" x2="97" y2="120"/>
                  <line x1="82" y1="128" x2="94" y2="126"/>
                  <line x1="80" y1="134" x2="92" y2="132"/>
                  <line x1="77" y1="140" x2="90" y2="138"/>
                  <line x1="75" y1="146" x2="87" y2="144"/>
                </g>
              </g>
              <path d="M98.0497 130.274L86.577 131.745C83.0764 132.194 80.4351 128.637 81.8774 125.416L94.5316 97.1546C95.156 95.7602 96.4425 94.7757 97.9516 94.5374L108.935 92.8032C112.443 92.2492 115.19 95.773 113.797 99.0403L101.632 127.565C101.003 129.039 99.64 130.071 98.0497 130.274Z" stroke-width="4" stroke="black" mask="url(#stroke7_2433_33)"/>
              <ellipse cx="1.43512" cy="1.90718" rx="1.43512" ry="1.90718" transform="matrix(-0.975523 -0.219897 -0.219897 0.975523 109.994 97.3755)" fill="#C7D7C8" stroke="black"/>
            </g>

            <g id="hand-r">
              <path d="M112 108.77C113.5 104.77 113 97.77 110.5 103.77L107.5 110.87C106.704 110.463 105.852 110.022 105 109.629C102.022 108.254 99.0499 107.469 98.4994 110.77C98.396 111.804 98.5867 112.747 99 113.594C95.8646 114.065 94.1856 117.121 96.5 120.115C93.9914 121.185 93.5 124.715 95.5 126.27C104.5 133.27 112.5 130.27 110.5 124.911C113.313 123.93 114.233 121.158 113 118.371C116.143 117.43 115.982 113.321 112 108.77Z" fill="white"/>
              <path d="M113 118.371C116.143 117.43 115.982 113.321 112 108.77C113.5 104.77 113 97.77 110.5 103.77L107.5 110.87M111 112.27C110.269 112.27 108.981 111.628 107.5 110.87C106.704 110.463 105.852 110.022 105 109.629C102.022 108.254 99.0499 107.469 98.4994 110.77C98.396 111.804 98.5867 112.747 99 113.594C101.068 117.831 108.713 119.654 113 118.371M113 118.371C114.233 121.158 113.313 123.93 110.5 124.911M99 113.594C95.8646 114.065 94.1856 117.121 96.5 120.115M110.5 124.911C108.549 125.591 105.686 125.409 102 123.77C99.2709 122.709 97.5073 121.418 96.5 120.115M110.5 124.911C112.5 130.27 104.5 133.27 95.5 126.27C93.5 124.715 93.9914 121.185 96.5 120.115" stroke-width="1.73524" stroke-linecap="round" stroke="black"/>
            </g>
          </g>

          <defs>
            <path id="stroke0_2433_33" d="M98.8654 38.1997C107.129 42.0249 102.768 49.0169 98.3079 46.2083C97.246 45.5396 96.0873 44.96 94.8522 44.738C88.019 43.5097 90.9812 35.3561 98.8654 38.1997Z"/>
            <path id="stroke2_2433_33" d="M40.0544 38.451C48.9365 36.4434 49.744 44.6442 44.4962 45.1382C43.2468 45.2559 41.975 45.503 40.8607 46.0802C34.696 49.2736 32.0717 41.0052 40.0544 38.451Z"/>
            <path id="stroke4_2433_33" d="M111.824 91.1873C110.873 89.9574 109.289 89.4202 107.755 89.6678L95.1285 91.7042C93.6187 91.9478 92.3344 92.9383 91.7154 94.3368L78.9098 123.268C78.058 125.192 78.6472 127.45 80.3308 128.713L83.4901 131.082C83.9665 131.44 84.5647 131.594 85.1547 131.513L99.3614 129.554C100.141 129.446 100.809 128.94 101.124 128.219L113.982 98.7529C114.109 98.4603 114.175 98.1424 114.166 97.8232C114.079 94.9204 113.49 93.3426 111.824 91.1873Z"/>
            <path id="stroke6_2433_33" d="M113.797 99.0403C115.19 95.773 112.443 92.2492 108.935 92.8032L97.9516 94.5374C96.4425 94.7757 95.156 95.7602 94.5316 97.1546L81.8774 125.416C80.4351 128.637 83.0764 132.194 86.577 131.745L98.0497 130.274C99.64 130.071 101.003 129.039 101.632 127.565L113.797 99.0403Z"/>
          </defs>
        </g>

        <g id="fx" transform="translate(8,0)">
          <path id="sw" d="M105 32c-2.4 3.4-3.6 5.4-3.6 7.2a3.6 3.6 0 007.2 0c0-1.8-1.2-3.8-3.6-7.2z" fill="#8fd3ff" stroke="#000" stroke-width="1.2" opacity="0"/>
          <g id="sh" stroke="#000" stroke-width="1.7" stroke-linecap="round" opacity="0">
            <path d="M40 -1l-3 -5M52 -3v-6M64 -1l3 -5"/>
          </g>
          <g id="sparks" opacity="0">
            <path d="M4 14l2.1 4.2 4.2 2.1-4.2 2.1-2.1 4.2-2.1-4.2-4.2-2.1 4.2-2.1z" fill="#FFD23F" stroke="#000" stroke-width="1.2"/>
            <path d="M98 4l1.8 3.6 3.6 1.8-3.6 1.8-1.8 3.6-1.8-3.6-3.6-1.8 3.6-1.8z" fill="#37B261" stroke="#000" stroke-width="1.2"/>
          </g>
        </g>

        <g id="bz" transform="translate(110 112)">
          <circle id="rg" r="9" stroke="#37B261" stroke-width="1.8" opacity="0"/>
          <g id="ba" stroke="#000" stroke-width="1.6" stroke-linecap="round" opacity="0">
            <path d="M-14 -8q-5 8 0 16M-20 -12q-8 12 0 24"/>
            <path d="M14 -8q5 8 0 16M20 -12q8 12 0 24"/>
          </g>
        </g>

        <g id="bd" transform="translate(114 85)" opacity="0">
          <circle r="5.6" fill="#FFD23F" stroke="#000" stroke-width="1.4"/>
          <text id="bn" text-anchor="middle" y="2.3" font-size="6.4" font-weight="800">1</text>
        </g>
      </g>

      <g id="chips" class="ch"></g>
    </svg>
  </div>
</template>

<style>
.tm {
  flex: 1 1 0%;
  min-height: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  outline: none;
}
.tm svg {
  width: 100%;
  height: 100%;
  max-height: 100%;
  display: block;
  overflow: visible;
}
.tm text {
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  fill: #111;
}
</style>
