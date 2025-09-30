import { default as React } from 'react';
import { ChartProps } from '../schemas';
interface ChartRendererProps extends ChartProps {
    frameless?: boolean;
}
export declare const ChartRenderer: React.FC<ChartRendererProps>;
export {};
