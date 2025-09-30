import { ComponentMetadata } from './ComponentDiscovery';
import { z } from 'zod';
export interface ComponentDefinition {
    metadata: ComponentMetadata;
    schema: z.ZodSchema;
    renderer?: React.ComponentType<any>;
    examples: string[];
    dependencies: string[];
}
export interface RegistryOptions {
    enableAutoDiscovery?: boolean;
    customComponents?: ComponentDefinition[];
    schemaValidation?: boolean;
}
export declare class DynamicComponentRegistry {
    private static instance;
    private components;
    private renderers;
    private schemas;
    private options;
    private constructor();
    static getInstance(options?: RegistryOptions): DynamicComponentRegistry;
    private initializeRegistry;
    private discoverAndRegisterComponents;
    private loadRendererForComponent;
    private getRendererComponent;
    private getSchemaForComponent;
    registerComponent(definition: ComponentDefinition): void;
    getComponent(type: string): ComponentDefinition | undefined;
    getAllComponents(): ComponentDefinition[];
    getComponentsByCategory(category: string): ComponentDefinition[];
    isComponentAvailable(type: string): boolean;
    validateComponentProps(type: string, props: any): {
        success: boolean;
        data?: any;
        error?: z.ZodError;
    };
    getComponentRenderer(type: string): React.ComponentType<any> | undefined;
    setComponentRenderer(type: string, renderer: React.ComponentType<any>): void;
    getComponentExamples(type: string): string[];
    getComponentDependencies(type: string): string[];
    refreshRegistry(): void;
    getRegistryStats(): {
        totalComponents: number;
        componentsByCategory: Record<string, number>;
        availableComponents: number;
        customComponents: number;
    };
}
export declare const componentRegistry: DynamicComponentRegistry;
