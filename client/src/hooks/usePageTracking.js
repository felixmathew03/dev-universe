import { useEffect } from "react";

import { useLocation } from "react-router-dom";

import posthog from "../posthog";

export default function usePageTracking() {

  const location = useLocation();

  useEffect(() => {

    posthog.capture(
      "$pageview",
      {
        path: location.pathname,
      }
    );

  }, [location]);
}