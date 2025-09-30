import * as React from "react";
declare const DataTable: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & {
    data?: Record<string, unknown>[];
    columns?: (string | {
        key: string;
        title: string;
        sortable?: boolean;
    })[];
    searchable?: boolean;
    sortable?: boolean;
    filterable?: boolean;
    onRowClick?: (row: Record<string, unknown>) => void;
} & React.RefAttributes<HTMLDivElement>>;
export { DataTable };
