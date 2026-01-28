import React from 'react';
import { ArchiMateGraph } from '../../archimate/ArchiMateGraph';

export interface ArchiMateDiagramProps {
  graph: ArchiMateGraph;
}

export const ArchiMateDiagram: React.FC<ArchiMateDiagramProps> = ({ graph }) => {
  // Placeholder: Render nodes and edges as SVG
  return (
    <svg width="100%" height="100%">
      {/* Render edges */}
      {/* Render nodes */}
    </svg>
  );
};
