import React from 'react';
import { DynamicRenderer } from './lib/components/DynamicRenderer';
import { LayoutRenderer } from './lib/layout/LayoutRenderer';
import { ComponentType } from './lib/components/schemas';
import './app/globals.css';

interface GenerativeUIProps {
  json: ComponentType | ComponentType[];
}

export const GenerativeUI: React.FC<GenerativeUIProps> = ({ json }) => {
  if (Array.isArray(json)) {
    return <LayoutRenderer components={json} />;
  } else {
    return <DynamicRenderer component={json} />;
  }
};
