'use client';

import { useCartStore } from '@/lib/store';

// This component ensures store hydration on client
export default function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useCartStore(); // Initialize store
  return <>{children}</>;
}