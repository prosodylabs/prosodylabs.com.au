import type { RefObject } from 'react'
import { defaults, savePreferences } from '@/public/mochi/preferences.js'

export type Preferences = typeof defaults

type Props = {
  dialog: RefObject<HTMLDialogElement | null>
  prefs: Preferences
  onSave: (prefs: Preferences) => void
}

export function Appearance({ dialog, prefs, onSave }: Props) {
  return <dialog className="appearance" ref={dialog} aria-labelledby="appearance-title">
    <form method="dialog" onSubmit={event => {
      event.preventDefault()
      dialog.current?.close()
      const data = new FormData(event.currentTarget)
      onSave(savePreferences({
        ...prefs, ...Object.fromEntries(data), accents: data.has('accents'), mode: 'chill', record: false,
      }))
    }}>
      <h2 id="appearance-title">Appearance</h2>
      <label>Name<input name="name" maxLength={24} defaultValue={prefs.name} autoComplete="off" /></label>
      <div className="swatches">
        <label>Body<input name="body" type="color" defaultValue={prefs.body} /></label>
        <label>Face<input name="face" type="color" defaultValue={prefs.face} /></label>
        <label>Trail<input name="trail" type="color" defaultValue={prefs.trail} /></label>
      </div>
      <label>Movement speed
        <select name="motion" defaultValue={prefs.motion}>
          <option value="gentle">Gentle</option>
          <option value="normal">Normal</option>
          <option value="lively">Lively</option>
        </select>
      </label>
      <label className="check"><input type="checkbox" name="accents" defaultChecked={prefs.accents} /> Show sparks</label>
      <div className="controls">
        <button type="button" onClick={() => dialog.current?.close()}>Cancel</button>
        <button className="primary" type="submit">Save</button>
      </div>
    </form>
  </dialog>
}
