import * as Sentry from "@sentry/react";

export default Sentry.withErrorBoundary(
  ({ children }) => children,
  {
    fallback: (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <h1 className="text-3xl">
          Something went wrong.
        </h1>
      </div>
    ),
  }
);