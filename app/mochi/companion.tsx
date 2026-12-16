'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { frame } from '@/public/mochi/mascot.js'
import { Engine } from '@/public/mochi/engine.js'
import { colourFrame, defaults, loadPreferences } from '@/public/mochi/preferences.js'
import { demo } from '@/lib/research'
import { Arrow } from '@/components/links'
import { Appearance, type Preferences } from './appearance'
import { listen } from './microphone'

const resting = frame({ t: 0, sim: { re: 0, im: 0, theta: 1 }, history: [], fires: [], boil: 0 })
const status = {
  idle: 'Tap to turn on your microphone.',
  starting: 'Waiting for microphone access…',
  listening: 'Listening on this device.',
  unavailable: 'Microphone unavailable. Check your permissions and try again.',
}

export function Companion() {
  const stage = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [prefs, setPrefs] = useState<Preferences>(defaults)
  const [mode, setMode] = useState<keyof typeof status>('idle')
  const session = useRef<AbortController | null>(null)
  const meter = useRef<(() => number) | null>(null)
  const lastTap = useRef(0)

  const stop = useCallback(() => {
    session.current?.abort()
    session.current = null
    meter.current = null
    setMode('idle')
  }, [])

  async function toggle() {
    if (session.current) return stop()
    const { signal } = session.current = new AbortController()
    setMode('starting')
    try {
      const level = await listen(signal, stop)
      if (signal.aborted) return
      meter.current = level
      setMode('listening')
    } catch {
      if (signal.aborted) return
      stop()
      setMode('unavailable')
    }
  }

  useEffect(() => {
    if (new URLSearchParams(location.search).has('demo')) {
      location.replace(demo)
      return
    }
    const init = requestAnimationFrame(() => setPrefs(loadPreferences()))
    const onVisibility = () => { if (document.hidden) stop() }
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pagehide', stop)
    return () => {
      cancelAnimationFrame(init)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pagehide', stop)
      stop()
    }
  }, [stop])

  useEffect(() => {
    const engine = new Engine({ listening: true, listeningSensitivity: prefs.sensitivity, automaticSensitivity: prefs.automaticSensitivity })
    const speed = prefs.motion === 'gentle' ? 0.65 : prefs.motion === 'lively' ? 1.4 : 1
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    let last = 0
    let request: number
    function draw(now: number) {
      request = requestAnimationFrame(draw)
      const listening = meter.current !== null
      // Rest the pen between wobbles. While listening, sample at up to 30 Hz.
      if (last && (now - last < (listening ? 33 : 140) || (!listening && reduced))) return
      const dt = Math.min((now - last) / 1000, 0.15)
      last = now
      const state = engine.update(dt * speed, meter.current?.() ?? 0, 0, dt)
      const svg = frame({ ...state, sim: state, boil: reduced ? 0 : Math.floor(state.t * 6),
        excitement: prefs.accents ? state.excitement : 0, fires: prefs.accents ? state.fires : [],
      })
      if (stage.current) stage.current.innerHTML = colourFrame(svg, prefs)
    }
    request = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(request)
  }, [prefs])

  function settings(rename = false) {
    const box = dialog.current!
    box.querySelector('form')!.reset()
    box.showModal()
    if (rename) box.querySelector<HTMLInputElement>('input[name=name]')!.select()
  }

  const active = mode === 'starting' || mode === 'listening'
  return <section className="chill">
    <div className="chill-head">
      <span>Inklings</span>
      <button onClick={() => settings()} aria-haspopup="dialog">
        <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" stroke="currentColor" fill="none" strokeWidth="1.45">
          <path d="M1 6h4m4 0h10M1 14h10m4 0h4"/><circle cx="7" cy="6" r="2.2"/><circle cx="13" cy="14" r="2.2"/>
        </svg>
        Appearance
      </button>
    </div>
    <div className="companion">
      <div className="portrait" onDoubleClick={() => settings(true)} onPointerUp={event => {
        if (event.pointerType !== 'touch') return
        if (lastTap.current && event.timeStamp - lastTap.current < 400) settings(true)
        lastTap.current = event.timeStamp
      }}>
        <h1><button aria-haspopup="dialog" title="Double-click or double-tap to rename" onClick={event => {
          if (event.detail === 0) settings(true)
        }}>{prefs.name}</button></h1>
        <div className="stage" role="img" aria-label={`${prefs.name}, a hand-drawn resonator`} ref={stage} dangerouslySetInnerHTML={{ __html: resting }} />
      </div>
      <button className="primary" onClick={toggle} aria-pressed={active}>
        {mode === 'starting' ? 'Cancel' : active ? 'Stop listening' : 'Let’s just chill.'}
      </button>
      <p role="status">{status[mode]}</p>
    </div>
    <div className="chill-notes">
      <p>Mochi is the first inkling. Double-click or double-tap to rename.</p>
      <p>Chill mode stays on this device. No AI connection, upload or recording.</p>
      <p><a href={demo}>?demo <Arrow external /></a> opens a separate service.</p>
    </div>
    <Appearance key={JSON.stringify(prefs)} dialog={dialog} prefs={prefs} onSave={setPrefs} />
  </section>
}
