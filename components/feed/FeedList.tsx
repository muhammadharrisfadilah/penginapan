// components/feed/FeedList.tsx
'use client';

import { useEffect, useRef } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import PropertyCard from '@/components/property/PropertyCard';
import FeedSkeleton from './FeedSkeleton';

interface FeedListProps {
  tab: 'terbaru' | 'terpopuler' | 'terdekat';
  filters?: Record<string, any>;
}

const fetchProperties = async ({ pageParam = 1, tab, filters }: any) => {
  const params = new URLSearchParams({
    page: pageParam.toString(),
    limit: '20',
    ...filters,
  });

  const response = await fetch(`/api/properties/feed?${params}`);
  if (!response.ok) throw new Error('Failed to fetch properties');
  return response.json();
};

export default function FeedList({ tab, filters }: FeedListProps) {
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey: ['feed', tab, filters],
    queryFn: ({ pageParam }) => fetchProperties({ pageParam, tab, filters }),
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  });

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (status === 'pending') {
    return <FeedSkeleton count={8} />;
  }

  if (status === 'error') {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">Gagal memuat properti. Silakan coba lagi.</p>
      </div>
    );
  }

  const properties = data?.pages.flatMap(page => page.data) || [];

  if (properties.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Tidak ada properti ditemukan.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Property Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {properties.map((property: any) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>

      {/* Load More Trigger */}
      <div ref={loadMoreRef} className="py-8">
        {isFetchingNextPage && (
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          </div>
        )}
      </div>
    </div>
  );
}
