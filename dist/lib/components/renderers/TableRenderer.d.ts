import { default as React } from 'react';
import { TableProps } from '../schemas';
interface TableRendererProps extends TableProps {
    title?: string;
    description?: string;
    frameless?: boolean;
}
export declare const TableRenderer: React.FC<TableRendererProps>;
export {};
