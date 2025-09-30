export interface LayoutContext {
    intent: 'dashboard' | 'form' | 'analytics' | 'data' | 'profile' | 'settings' | 'generic';
    screenSize: 'mobile' | 'tablet' | 'desktop' | 'large';
    componentCount: number;
    hasCharts: boolean;
    hasTables: boolean;
    hasForms: boolean;
    hasCards: boolean;
    priorityComponents: string[];
}
export interface ComponentWithType {
    type: string;
    [key: string]: any;
}
export interface LayoutPattern {
    name: string;
    description: string;
    gridTemplate: string;
    componentMapping: Record<string, string>;
    breakpoints: Record<string, string>;
    spacing: string;
    containerClasses: string;
}
export interface LayoutResult {
    pattern: LayoutPattern;
    componentLayouts: Array<{
        component: ComponentWithType;
        gridArea: string;
        classes: string;
    }>;
    containerClasses: string;
}
export declare class LayoutEngine {
    private static instance;
    private patterns;
    private constructor();
    static getInstance(): LayoutEngine;
    private initializePatterns;
    analyzeContext(components: ComponentWithType[], currentScreenSize: LayoutContext['screenSize']): LayoutContext;
    private determinePriorityComponents;
    generateLayout(components: ComponentWithType[], currentScreenSize: LayoutContext['screenSize']): LayoutResult;
    private selectPattern;
    private assignGridArea;
    private generateComponentClasses;
    private generateContainerClasses;
    optimizeLayout(result: LayoutResult, userPreferences?: any): LayoutResult;
    private optimizeComponentClasses;
    getPatterns(): LayoutPattern[];
    getPattern(name: string): LayoutPattern | undefined;
    addPattern(name: string, pattern: LayoutPattern): void;
}
export declare const layoutEngine: LayoutEngine;
