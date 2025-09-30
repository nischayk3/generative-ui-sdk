import { default as React } from 'react';
interface CardRendererProps {
    title?: string;
    description?: string;
    content?: React.ReactNode;
    footer?: React.ReactNode;
    components?: any[];
    variant?: 'default' | 'elevated' | 'outlined' | 'filled';
    layout?: 'default' | 'grid' | 'sidebar' | 'dashboard';
    frameless?: boolean;
    className?: string;
    [key: string]: any;
}
export declare const CardRenderer: React.FC<CardRendererProps>;
export {};
