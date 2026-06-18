const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700">
      <div className="flex items-center gap-3">
        <div
          className="w-4 h-4 bg-white rounded-full animate-bounce"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="w-4 h-4 bg-white rounded-full animate-bounce"
          style={{ animationDelay: "0.15s" }}
        />
        <div
          className="w-4 h-4 bg-white rounded-full animate-bounce"
          style={{ animationDelay: "0.3s" }}
        />
        <div
          className="w-4 h-4 bg-white rounded-full animate-bounce"
          style={{ animationDelay: "0.45s" }}
        />
      </div>
    </div>
  );
};

export default LoadingSpinner;