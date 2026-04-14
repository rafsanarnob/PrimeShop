import { notFound } from 'next/navigation';
import ProductDetail from './ProductDetail';
import { getProductById } from '@/lib/products';

export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
    { id: '5' },
    { id: '6' },
    { id: '7' },
    { id: '8' },
  ];
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);
  
  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}
// 1. Define the props type where params is a Promise
interface PageProps {
  params: Promise<{ id: string }>;
}

// 2. Make the component async and await the params
export default async function ProductPage({ params }: PageProps) {
  const { id } = await params; // This is the key change!

  return (
    <div>
      <h1>Product ID: {id}</h1>
      {/* Rest of your Prime Shop code */}
    </div>
  );
}