"use client";

import { Session } from "@uvdsl/solid-oidc-client-browser";

export const Repro = () => {
  console.log(
    "Just referencing the Session class to ensure it's not considered unused and thus doesn't get stripped:",
    Session,
  );
  return (
    <>
      Importing this component should reproduce the error, even if it's not
      actually using SOCB yet.
    </>
  );
};
