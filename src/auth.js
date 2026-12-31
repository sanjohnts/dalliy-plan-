import { useEffect, useState } from 'react'
import { firebaseConfig } from './firebaseConfig.js'

const isConfigured = Boolean(firebaseConfig.apiKey)

let loading

// Firebase is large, so it is loaded separately from the rest of the app.
function loadAuth() {
  loading ??= Promise.all([
    import('firebase/app'),
    import('firebase/auth'),
  ]).then(([{ initializeApp }, sdk]) => ({
    sdk,
    auth: sdk.getAuth(initializeApp(firebaseConfig)),
  }))
  loading.catch(() => {
    loading = undefined
  })
  return loading
}

const messages = {
  'auth/popup-closed-by-user': '',
  'auth/cancelled-popup-request': '',
  'auth/popup-blocked':
    'Your browser blocked the Google window. Allow pop-ups and try again.',
  'auth/network-request-failed':
    'Could not reach Google. Check your connection and try again.',
  'auth/unauthorized-domain':
    'This web address is not on the authorized domains list in Firebase.',
}

export function useGoogleAccount() {
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')
  // False until Firebase has said whether someone is already signed in.
  const [ready, setReady] = useState(!isConfigured)

  useEffect(() => {
    if (!isConfigured) return
    let active = true
    let stop
    loadAuth()
      .then(({ sdk, auth }) => {
        if (!active) return
        stop = sdk.onAuthStateChanged(auth, (current) => {
          setUser(current)
          setReady(true)
        })
      })
      .catch(() => {
        // Firebase could not load. Show the sign-in screen; its button retries.
        if (active) setReady(true)
      })
    return () => {
      active = false
      stop?.()
    }
  }, [])

  // Resolves to true once the user is signed in.
  async function signIn() {
    setError('')
    if (!isConfigured) {
      setError('Google sign-in is not set up yet. Fill in firebaseConfig.js.')
      return false
    }
    try {
      const { sdk, auth } = await loadAuth()
      const result = await sdk.signInWithPopup(
        auth,
        new sdk.GoogleAuthProvider(),
      )
      setUser(result.user)
      return true
    } catch (e) {
      setError(messages[e.code] ?? 'Google sign-in failed. Please try again.')
      return false
    }
  }

  async function signOut() {
    setError('')
    try {
      const { sdk, auth } = await loadAuth()
      await sdk.signOut(auth)
      setUser(null)
    } catch {
      setError('Could not sign out. Please try again.')
    }
  }

  return { user, ready, error, signIn, signOut }
}
