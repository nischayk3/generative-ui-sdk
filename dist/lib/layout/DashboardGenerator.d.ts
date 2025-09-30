import { ComponentType } from '../components/schemas';
export interface DashboardConfig {
    title?: string;
    theme?: 'light' | 'dark' | 'auto';
    layout?: 'professional' | 'analytics';
    density?: 'compact' | 'comfortable' | 'spacious';
}
export interface GeneratedDashboard {
    config: DashboardConfig;
    components: ComponentType[];
    layout: {
        groups: ComponentType[][];
    };
    styles: {
        container: string;
        group: string;
        item: string;
    };
}
export declare class DashboardGenerator {
    private static instance;
    private constructor();
    static getInstance(): DashboardGenerator;
    generateDashboard(components: ComponentType[], config?: DashboardConfig): GeneratedDashboard;
    private isMajorComponent;
    private generateProfessionalLayout;
    private generateProfessionalStyles;
}
export declare const dashboardGenerator: DashboardGenerator;
