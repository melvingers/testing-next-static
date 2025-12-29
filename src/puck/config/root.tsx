import { RootConfig } from "@measured/puck";
import { RootProps } from "./types";

export const Root: RootConfig<RootProps> = {
  fields: {
    content: {
      type: "slot",
    },
  },

  defaultProps: {
    title: "Untitled Page",
    content: [],
  },

  render: ({ content: Content }) => {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        <Content style={{ flexGrow: 1 }} />
      </div>
    );
  },
};

export default Root;
