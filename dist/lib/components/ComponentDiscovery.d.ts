import { z } from 'zod';
export interface ComponentMetadata {
    type: string;
    name: string;
    description: string;
    category: 'layout' | 'input' | 'display' | 'feedback' | 'navigation' | 'data';
    available: boolean;
    filePath: string;
    propsSchema?: z.ZodSchema;
    examples?: string[];
    dependencies?: string[];
}
export interface ComponentCategory {
    name: string;
    description: string;
    components: string[];
}
export declare class ComponentDiscovery {
    private static instance;
    private components;
    private categories;
    private componentSchemas;
    private constructor();
    static getInstance(): ComponentDiscovery;
    private initializeCategories;
    private registerStaticComponents;
    private normalizeComponentName;
    private determineCategory;
    private createComponentMetadata;
    private formatComponentName;
    private generateExamples;
    private generateSchemas;
    getComponent(type: string): ComponentMetadata | undefined;
    getAllComponents(): ComponentMetadata[];
    getComponentsByCategory(category: string): ComponentMetadata[];
    getCategories(): ComponentCategory[];
    isComponentAvailable(type: string): boolean;
    getComponentSchema(type: string): z.ZodSchema | undefined;
    getComponentExamples(type: string): string[];
    refreshDiscovery(): void;
}
export declare const componentDiscovery: ComponentDiscovery;
