"use client";

import { Session } from "@uvdsl/solid-oidc-client-browser";
import { useEffect } from "react";

export const Repro = () => {
  // This should not cause errors
  // (but note that just logging the Session already causes the error,
  // see the previous commit):
  useEffect(() => {
    const session = new Session();
    session.restore();
  }, []);
  return (
    <>
      Importing this component should reproduce the error, even if it's not
      actually using SOCB yet.
    </>
  );
};
