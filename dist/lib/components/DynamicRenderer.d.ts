import { default as React, ReactElement } from 'react';
import { ComponentType as ComponentProps } from './schemas';
interface DynamicRendererProps {
    component: ComponentProps;
    fallback?: ReactElement;
    onError?: (error: Error, componentType: string) => void;
    onRender?: (componentType: string, props: any) => void;
}
export declare const DynamicRenderer: React.FC<DynamicRendererProps>;
export declare const renderComponents: (components: ComponentProps[], options?: {
    fallback?: ReactElement;
    onError?: (error: Error, componentType: string) => void;
    onRender?: (componentType: string, props: any) => void;
}) => ReactElement[];
export declare const renderComponentWithLayout: (component: ComponentProps, layout?: "card" | "section" | "full", options?: {
    fallback?: ReactElement;
    onError?: (error: Error, componentType: string) => void;
    onRender?: (componentType: string, props: any) => void;
}) => ReactElement;
export default DynamicRenderer;
