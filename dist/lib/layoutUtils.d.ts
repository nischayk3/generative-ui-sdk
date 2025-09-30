export interface LayoutConfig {
    type: 'grid' | 'flex' | 'single';
    columns?: number;
    gap?: string;
    responsive?: boolean;
    componentSizing?: Record<string, string>;
}
export interface ComponentLayout {
    componentType: string;
    size: 'small' | 'medium' | 'large' | 'full';
    priority: number;
}
export declare function determineLayout(components: ComponentLayout[]): LayoutConfig;
export declare function getResponsiveClasses(layout: LayoutConfig, componentType: string): string;
export declare function generateLayoutClasses(layout: LayoutConfig): string;
export declare function arrangeComponents(componentTypes: string[]): ComponentLayout[];
