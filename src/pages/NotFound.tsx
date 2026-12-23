import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Layout from '@/components/layout/Layout';

const NotFound = () => (
  <Layout>
    <div className="container mx-auto px-4 py-24 text-center">
      <h1 className="text-3xl font-light mb-4">Page not found</h1>
      <p className="text-arch-medium mb-8">This address doesn't lead to a page on our site.</p>
      <Link
        to="/works"
        className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-arch-dark hover:underline"
      >
        <ArrowLeft size={16} /> See our works
      </Link>
    </div>
  </Layout>
);

export default NotFound;
