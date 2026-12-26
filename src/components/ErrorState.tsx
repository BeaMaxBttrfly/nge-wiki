export default function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="error-state" role="alert">
      <span>CONNECTION FAILURE</span>
      <p>{message}</p>
      <button type="button" onClick={onRetry}>Retry connection</button>
    </div>
  )
}
