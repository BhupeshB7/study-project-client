import React from "react";

const RoutesLoader = () => {
  return (
    <div className="flex h-full w-full items-center justify-center ">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 rounded-full border-4 border-muted border-t-primary animate-spin" />
        <span className="text-sm text-muted-foreground">Loading</span>
      </div>
    </div>
  );
};

export default RoutesLoader;
