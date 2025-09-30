import { default as React } from 'react';
interface DrawerProps {
    title?: string;
    description?: string;
    content?: any;
    side?: 'top' | 'right' | 'bottom' | 'left';
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    className?: string;
}
export declare const DrawerRenderer: React.FC<DrawerProps>;
export {};
