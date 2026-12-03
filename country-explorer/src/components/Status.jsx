export function Loading() {
  return (
    <div className="status" role="status">
      <div className="spinner" />
      <p>Loading countries...</p>
    </div>
  )
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status error" role="alert">
      <p>Something went wrong: {message}</p>
      <button onClick={onRetry}>Try again</button>
    </div>
  )
}

export function Empty({ text }) {
  return <div className="status"><p>{text}</p></div>
}