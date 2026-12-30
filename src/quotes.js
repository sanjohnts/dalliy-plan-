const quotes = [
  {
    text: 'Do not wait until the conditions are perfect to begin. Beginning makes the conditions perfect.',
    author: 'Alan Cohen',
  },
  { text: 'Well begun is half done.', author: 'Proverb' },
  {
    text: 'A journey of a thousand miles begins with a single step.',
    author: 'Lao Tzu',
  },
  { text: 'Slow and steady wins the race.', author: 'Aesop' },
  { text: 'Many hands make light work.', author: 'Proverb' },
]

export function quoteFor(date) {
  return quotes[date.getDate() % quotes.length]
}
