function ErrorRetry({ message, onRetry }) {
  return (
    <div className="error-container">
      <p className="error-message">Произошла ошибка!</p>
      <p className="error-message">{message}</p>
      <button className="retry-btn" onClick={onRetry}>Повторить запрос</button>
    </div>
  );
}

export default ErrorRetry;