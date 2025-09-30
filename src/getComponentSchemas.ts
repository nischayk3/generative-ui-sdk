import { componentDiscovery } from './lib/components/ComponentDiscovery';

export const getComponentSchemas = () => {
  const components = componentDiscovery.getAllComponents();
  const schemas = components.map(component => ({
    type: component.type,
    name: component.name,
    description: component.description,
    // We can add more metadata here if needed, like props schema
  }));
  return schemas;
};
