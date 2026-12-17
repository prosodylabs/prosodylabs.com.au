
export const metadata = { title: 'Privacy' }

export default function Privacy() {
  return <article className="reader">
    <h1>Privacy</h1>
    <p className="lead">You can read this site without creating an account. We don’t run advertising or analytics on these pages. Private previews require sign-in.</p>
    <h2>Visiting the site</h2>
    <p>To deliver a page, our web server receives your IP address, the requested address and information your browser sends with the request. These details may appear in server logs used to maintain the site.</p>
    <h2>Inklings and your microphone</h2>
    <p>On the <a href="/mochi/">Mochi page</a>, chill mode uses your microphone only with your permission. Your browser measures the sound level to move the inkling. Audio stays on your device. We don’t record it, upload it or send it to an AI model.</p>
    <p>Stop listening or leave the page to release the microphone. Your inkling’s name and appearance preferences are stored in this browser. Clear site data to remove them.</p>
    <h2>Music</h2>
    <p>If you use the Spotify player or connect an account, your browser communicates with Spotify. Its <a href="https://www.spotify.com/legal/privacy-policy/">privacy policy</a> applies. You can disconnect Spotify in the music settings.</p>
    <h2>Other services</h2>
    <p>The separate demo, Verse Reading Desk and GitHub have their own access and data practices. The on-device guarantee applies only to chill mode on this site.</p>
    <h2>Contact</h2>
    <p>If you email us, we use your address and message to respond. For privacy questions, write to <a href="mailto:jordan@prosodylabs.com.au">jordan@prosodylabs.com.au</a>.</p>
  </article>
}
