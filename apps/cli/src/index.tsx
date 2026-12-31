#!/usr/bin/env -S node --import tsx
import React from "react";
import { render, Text } from "ink";

function App() {
  return (
    <Text>
      <Text bold color="cyan">OVERDRIVE</Text>
      <Text>  ·  The extensible CLI interface for AI agents</Text>
      {"\n\n"}
      Runtime scaffold initialized. Model providers and tool execution are not implemented yet.
      {"\n"}
      Type /help to explore the planned command surface.
    </Text>
  );
}

render(<App />);
