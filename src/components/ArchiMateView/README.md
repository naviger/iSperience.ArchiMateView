# ArchiMateView Components

This folder contains React components for rendering ArchiMate diagrams.

- **ArchiMateDiagram**: Main component for rendering a diagram from an ArchiMateGraph.

## Usage Example

```tsx
import { ArchiMateDiagram } from './ArchiMateDiagram';
import { ArchiMateGraph } from '../../archimate/ArchiMateGraph';

const graph: ArchiMateGraph = {
  nodes: [/* ... */],
  edges: [/* ... */],
};

<ArchiMateDiagram graph={graph} />
```

This component is intended to be extended with node/edge renderers and layout logic.
