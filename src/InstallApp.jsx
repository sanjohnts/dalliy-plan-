import { useEffect, useState } from 'react'

const isInstalled =
  window.matchMedia('(display-mode: standalone)').matches ||
  navigator.standalone === true

// iPads report themselves as Macs, but Macs have no touch screen.
const isIos =
  /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (/macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1)

// The browser may offer installation before this component is on screen.
let savedPrompt = null
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault()
  savedPrompt = event
})

function InstallApp() {
  const [installed, setInstalled] = useState(isInstalled)
  const [showHelp, setShowHelp] = useState(false)

  useEffect(() => {
    const onInstalled = () => setInstalled(true)
    window.addEventListener('appinstalled', onInstalled)
    return () => window.removeEventListener('appinstalled', onInstalled)
  }, [])

  if (installed) return null

  async function install() {
    if (!savedPrompt) {
      setShowHelp(true)
      return
    }
    const prompt = savedPrompt
    savedPrompt = null // Each prompt can only be used once.
    await prompt.prompt()
  }

  return (
    <section className="install">
      <div>
        <h3>Keep your plan on your phone</h3>
        <button type="button" className="pill dark" onClick={install}>
          Install App
        </button>
      </div>
      {showHelp && (
        <p role="status">
          {isIos
            ? 'Tap your browser’s Share button, then “Add to Home Screen”.'
            : 'Open your browser’s menu and choose “Install app” or “Add to Home screen”.'}
        </p>
      )}
    </section>
  )
}

export default InstallApp
