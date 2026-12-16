const KEY = 'prosody-mochi-v1';
export const defaults = {name:'Mochi', mode:'chill', body:'#D97B28', face:'#F6EAD3', trail:'#2C4F8A', motion:'normal', sensitivity:3, automaticSensitivity:false, prefsVersion:2, accents:true, record:true, persona:'companion', voice:'NATF2', text_temperature:.7, audio_temperature:.8};
export function sanitise(value = {}) {
  const result = {...defaults};
  if (typeof value.name === 'string') result.name = value.name.trim().slice(0,24) || 'Mochi';
  for (const key of ['body','face','trail']) if (/^#[0-9a-f]{6}$/i.test(value[key])) result[key] = value[key];
  if (['talk','chill'].includes(value.mode)) result.mode = value.mode;
  if (['gentle','normal','lively'].includes(value.motion)) result.motion = value.motion;
  if (Number.isFinite(value.sensitivity) && value.sensitivity>=1 && value.sensitivity<=64) result.sensitivity=value.sensitivity;
  // Thursday/Friday's fixed sensitivity is the default again (19 October): the
  // automatic calibration subtracted sustained music as background, so Mochi
  // receded after a song's intro. Only a choice saved since then is honoured.
  if (value.prefsVersion >= 2 && typeof value.automaticSensitivity === 'boolean') result.automaticSensitivity=value.automaticSensitivity;
  if (typeof value.accents === 'boolean') result.accents=value.accents;
  if (typeof value.record === 'boolean') result.record = value.record;
  for (const key of ['text_temperature','audio_temperature']) if (Number.isFinite(value[key]) && value[key]>=.2 && value[key]<=1.2) result[key]=value[key];
  if (['companion','teacher','creative'].includes(value.persona)) result.persona=value.persona;
  if (['NATF2','NATF1','NATM1','NATM2'].includes(value.voice)) result.voice=value.voice;
  return result;
}
export function loadPreferences() { try { return sanitise(JSON.parse(localStorage.getItem(KEY)) || {}); } catch { return {...defaults}; } }
export function savePreferences(value) { const result=sanitise(value); try { localStorage.setItem(KEY,JSON.stringify(result)); } catch {} return result; }
export function colourFrame(svg, preferences) {
  const palette={'#D97B28':preferences.body,'#F6EAD3':preferences.face,'#2C4F8A':preferences.trail};
  return svg.replace(/#D97B28|#F6EAD3|#2C4F8A/g,colour=>palette[colour]);
}
