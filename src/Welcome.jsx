import GoogleButton from './GoogleButton.jsx'

// Asks for sign-in when `onSignIn` is given; otherwise shows the day count.
function Welcome({ number, error, onSignIn, onContinue }) {
  return (
    <main className="screen welcome">
      <svg
        className="hero"
        viewBox="0 0 300 345"
        fill="none"
        stroke="#191919"
        strokeWidth="1.800"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path
          fill="#f2c738"
          stroke="none"
          d="M0 212C14 182 38 164 60 156l40-2c20 12 26 58 40 88 10 20 24 16 29-8l8-40 46 4c6 54-8 112-66 124l3 20c-50 5-110 5-160 0z"
        />
        <path d="M60 156c4 9 8 14 13 18l10-12 12 12c4-6 5-13 5-20M83 162c8 30 0 50 10 90M24 224c-10 40-8 80 8 112M157 322c-20 2-34-4-46-14M176 200q24 8 47 3" />
        <path
          fill="#fff"
          d="M181 197l-1-26c-18-8-34-24-33-32 10-5 24 8 40 12 24-2 50-14 80-20 10-1 10 6 2 9 6 1 5 8-3 10 4 3 1 8-6 10-10 12-24 18-42 20l-1 19q-18 4-36-2"
        />
        <path d="M268 140l-30 10M265 150l-26 8M181 183q18 5 36 0" />
        <path
          fill="#fff"
          d="M64 157l2-26c-12-8-14-26-9-42l37-5 6 18 15 14-14 5-1 14c-3 8-10 9-16 7v14q-10 8-20 1"
        />
        <path
          fill="#191919"
          d="M58 108C40 96 42 74 62 70c12-10 34-6 40 14-12-4-22 0-32 4zM84 128c5-10 14-12 19-7 7-2 12 4 18 11-9 1-14-2-19-4-4 6-13 6-18 0z"
        />
        <path d="M60 106c-8-2-8 12 2 12M86 97l9-2" />
        <circle cx="91" cy="103" r="1.500" fill="#191919" />
        <text
          x="207"
          y="126"
          textAnchor="middle"
          fill="#191919"
          stroke="none"
          fontSize="76"
          fontWeight="800"
        >
          {number}
        </text>
        <path d="M154 60l-6-8M183 52l-2-10M212 50l1-10M241 55l5-9M44 34l-6-8M52 28l-4-6M145 14v12M139 20h12M264 226v10M259 231h10M250 20l8 8M258 20l-8 8M22 78l8 8M30 78l-8 8M124 98v10M119 103h10" />
      </svg>
      {onSignIn ? (
        <>
          <h1>My Daily Plan</h1>
          <p>Sign in to plan your day, your week and your goals.</p>
          <GoogleButton onClick={onSignIn} />
          <p className="error" role="alert">
            {error}
          </p>
        </>
      ) : (
        <>
          <h1>{number === 1 ? 'Day planned' : 'Days planned'}</h1>
          <p>
            {number === 0
              ? 'Every plan starts somewhere. Add your first task today.'
              : 'That’s a great start. Check out more to achieve your goals.'}
          </p>
          <button type="button" className="pill dark" onClick={onContinue}>
            Continue
          </button>
        </>
      )}
    </main>
  )
}

export default Welcome
