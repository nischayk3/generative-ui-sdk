import { default as React } from 'react';
import { CommandItem } from '../../../components/ui/command';
interface CommandItem {
    value: string;
    label: string;
    onSelect?: () => void;
}
interface CommandProps {
    placeholder?: string;
    items?: CommandItem[];
    emptyText?: string;
    onValueChange?: (value: string) => void;
    className?: string;
}
export declare const CommandRenderer: React.FC<CommandProps>;
export {};
