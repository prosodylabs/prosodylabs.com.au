// Adapts visual response from short RMS summaries, never from retained audio.
// Quiet portions estimate the background; peaks set the useful response range.
// Level alone cannot distinguish a perfectly steady tone from a steady fan.
export class ListeningLevel {
  constructor() {
    this.age=0;this.samples=[];this.sum=0;this.elapsed=0;
    this.floor=0;this.peak=0;this.gain=1;this.ready=false;
  }
  step(level,dt) {
    if(!(dt>0))return 0;
    level=Number.isFinite(level)?Math.max(0,Math.min(1,level)):0;
    dt=Math.min(dt,.1);this.age+=dt;
    this.sum+=level*dt;this.elapsed+=dt;
    if(this.elapsed>=.1-1e-9) {
      this.samples.push(this.sum/this.elapsed);
      if(this.samples.length>60)this.samples.shift();
      this.sum=0;this.elapsed=0;
      const sorted=[...this.samples].sort((a,b)=>a-b);
      const low=sorted[Math.floor((sorted.length-1)*.2)];
      const high=sorted[Math.floor((sorted.length-1)*.85)];
      if(!this.ready && this.age>=.8-1e-9) {
        this.floor=low;this.peak=Math.max(0,high-low*1.25);this.ready=true;
      } else if(this.ready) {
        // Follow a quieter room promptly. Rise slowly through music, faster
        // through steady noise, rather than chasing individual beats.
        const tau=low < this.floor ? .4 : high > low*1.5 ? 12 : 2;
        this.floor+=(low-this.floor)*(1-Math.exp(-.1/tau));
      }
    }
    if(!this.ready)return 0;
    const excess=Math.max(0,level-this.floor*1.25-.00001);
    this.peak=Math.max(excess,this.peak*Math.exp(-dt));
    // Silence never asks for more gain. A bounded, slowly rising gain avoids
    // blowing up the microphone noise floor during a pause in the music.
    if(excess>0) {
      const wanted=Math.max(.25,Math.min(128,.06/Math.max(this.peak,this.floor*.75,.0001)));
      const tau=wanted < this.gain ? .08 : .8;
      this.gain+=(wanted-this.gain)*(1-Math.exp(-dt/tau));
    }
    return Math.min(.12,excess*this.gain);
  }
}
