import { default as React } from 'react';
import { ComponentType } from '../components/schemas';
interface LayoutRendererProps {
    components: ComponentType[];
    layoutType?: 'auto' | 'dashboard';
    className?: string;
}
export declare const LayoutRenderer: React.FC<LayoutRendererProps>;
export {};
