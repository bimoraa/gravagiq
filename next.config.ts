import type { NextConfig } from "next";

const __next_config: NextConfig = {
  agentRules: false,
  reactCompiler: true,
  turbopack: {
    root: process.cwd(),
  },
};

export default __next_config;
