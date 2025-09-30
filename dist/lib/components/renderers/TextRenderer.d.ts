import { default as React } from 'react';
interface TextProps {
    content: string;
    variant?: 'default' | 'muted' | 'lead' | 'small';
    className?: string;
}
export declare const TextRenderer: React.FC<TextProps>;
export {};
