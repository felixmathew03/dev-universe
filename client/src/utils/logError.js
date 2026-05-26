import * as Sentry from "@sentry/react";

export const logError = (
  error,
  context = {}
) => {

  console.error(error);

  Sentry.captureException(error, {

    tags: {
      section:
        context.section || "unknown",
    },

    extra: {
      ...context,
    },
  });
};