import { properties } from '../data/properties';
import PropertyGrid from '../components/property/PropertyGrid';

export default function Properties() {
  return (
    <section className="py-24 min-h-screen bg-gray-50">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold">All Properties</h1>
        <p className="text-xl text-gray-600 mt-4">Showing {properties.length} luxury homes</p>
      </div>
      <PropertyGrid properties={properties} />
    </section>
  );
}