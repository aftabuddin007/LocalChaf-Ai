// src/components/common/Container.jsx
import React from "react";
import clsx from "clsx";

export default function Container({ children, className, id }) {
  return (
    <div
      id={id}
      className={clsx(
        "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",
        className
      )}
    >
      {children}
    </div>
  );
}
