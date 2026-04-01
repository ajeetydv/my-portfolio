declare module "react-quill" {
  import * as React from "react";

  interface ReactQuillProps {
    value: string;
    onChange: (value: string) => void;
    theme?: string;
  }

  const ReactQuill: React.ComponentType<ReactQuillProps>;

  export default ReactQuill;
}