const paths = {
  gear: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M10 2h4l.6 2.8 1.7.7 2.4-1.5 2.8 2.8-1.5 2.4.7 1.7 2.8.6v4l-2.8.6-.7 1.7 1.5 2.4-2.8 2.8-2.4-1.5-1.7.7L14 24h-4l-.6-2.8-1.7-.7L5.300 22 2.500 19.200 4 16.800l-.7-1.700L.5 14.500v-4l2.800-.6L4 8.200 2.500 5.800 5.300 3l2.400 1.500 1.700-.7zM12 9a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7"
    />
  ),
  heart: (
    <path
      strokeWidth="2"
      d="M12 20.500C5 15.500 2.500 12 2.500 8.500a4.800 4.800 0 0 1 9.500-1.200 4.800 4.800 0 0 1 9.500 1.200c0 3.500-2.500 7-9.500 12z"
    />
  ),
  share: <path fill="currentColor" d="M14 4l8 7-8 7v-4.500C8 13.500 4.500 15.500 2 20c.3-7 4.500-11 12-11.500z" />,
  calendar: <path d="M3 5h18v16H3zM3 10h18M8 2.500V7M16 2.500V7M7 14h2M11 14h2M15 14h2M7 17.500h2M11 17.500h2" />,
  left: <path strokeWidth="2" d="M15 5l-7 7 7 7" />,
  right: <path strokeWidth="2" d="M9 5l7 7-7 7" />,
  trash: <path d="M4 6.500h16M9 6V3.500h6V6M6 6.500l1 14h10l1-14M10 10.500v6.500M14 10.500v6.500" />,
  Fitness: <path d="M13.500 2.500L5 13.500h6l-1.500 8L19 10h-6.500z" />,
  Nutrition: <path d="M12 7c-5-3-9 0-8 6 .8 4.500 4 9 8 7.500 4 1.500 7.200-3 8-7.500 1-6-3-9-8-6zM12 7c0-2.500 1-4 3.500-5" />,
  Work: <path d="M3 7.500h18V20H3zM8.500 7V4h7v3M3 13h18" />,
  Personal: <path d="M12 3l2.700 5.800 6.300.8-4.600 4.300 1.200 6.300L12 17l-5.600 3.200 1.200-6.300L3 9.600l6.300-.8z" />,
}

export function Icon({ name, filled }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 25"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

const mouths = {
  good: 'M8 14q4 4 8 0',
  okay: 'M8.500 15h7',
  bad: 'M8 16.500q4-4 8 0',
}

export function Face({ mood }) {
  return (
    <svg className="face" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#fff" />
      <path
        d={`M7 9.500h2M15 9.500h2${mouths[mood]}`}
        fill="none"
        stroke="#191919"
        strokeWidth="1.500"
        strokeLinecap="round"
      />
    </svg>
  )
}
