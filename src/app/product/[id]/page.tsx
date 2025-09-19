"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchProduct } from "@/lib/api";
import Image from "next/image";
import Link from "next/link";
import { use } from "react";

interface ProductDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const resolvedParams = use(params);
  const { data: product, isLoading } = useQuery({
    queryKey: ["product", resolvedParams.id],
    queryFn: () => fetchProduct(resolvedParams.id),
  });

  if (isLoading) {
    return <ProductDetailSkeleton />;
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Product Not Found
          </h1>
          <p className="text-gray-600 mb-8">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Link href="/" className="btn btn-primary">
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image Gallery Section */}
        <div className="space-y-4">
          <div className="relative h-[500px] w-full rounded-lg overflow-hidden group">
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              className="object-cover transform group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {product.images?.slice(0, 4).map((image: string) => (
              <div
                key={`image-${image}`}
                className="relative h-24 rounded-md overflow-hidden"
              >
                <Image
                  src={image}
                  alt={`${product.title} - additional view`}
                  fill
                  className="object-cover hover:opacity-75 transition-opacity cursor-pointer"
                  sizes="(max-width: 768px) 25vw, 15vw"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info Section */}
        <div className="space-y-6">
          <div>
            <Link
              href="/"
              className="text-sm text-primary hover:underline mb-4 inline-block"
            >
              ← Back to Products
            </Link>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {product.title}
            </h1>
            <div className="flex items-center gap-4">
              <span className="text-3xl font-semibold text-primary">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-sm text-gray-500">
                {product.stock} in stock
              </span>
            </div>
          </div>

          <div className="prose max-w-none">
            <p className="text-gray-600">{product.description}</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="badge badge-outline">{product.category}</div>
              <div className="badge badge-outline">{product.brand}</div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rating">
                {[...Array(5)].map((_, i) => (
                  <input
                    key={`rating-star-${product.id}-${i + 1}`}
                    type="radio"
                    name={`rating-${product.id}`}
                    className="mask mask-star-2 bg-orange-400"
                    checked={i + 1 === Math.round(product.rating)}
                    readOnly
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500">
                {product.rating} out of 5
              </span>
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t">
            <div className="flex items-center gap-4">
              <div className="join">
                <button className="btn join-item">-</button>
                <input
                  type="text"
                  className="input join-item w-20 text-center"
                  value="1"
                  readOnly
                />
                <button className="btn join-item">+</button>
              </div>
              <button className="btn btn-primary flex-1">Add to Cart</button>
            </div>
            <button className="btn btn-outline w-full">Add to Wishlist</button>
          </div>

          <div className="space-y-4 pt-6 border-t">
            <h3 className="font-semibold text-lg">Product Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Brand:</span>
                <span className="ml-2 font-medium">{product.brand}</span>
              </div>
              <div>
                <span className="text-gray-600">Category:</span>
                <span className="ml-2 font-medium">{product.category}</span>
              </div>
              <div>
                <span className="text-gray-600">Discount:</span>
                <span className="ml-2 font-medium">
                  {product.discountPercentage}% off
                </span>
              </div>
              <div>
                <span className="text-gray-600">Stock:</span>
                <span className="ml-2 font-medium">{product.stock} units</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductDetailSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="relative h-[500px] w-full rounded-lg bg-gray-200 animate-pulse" />
          <div className="grid grid-cols-4 gap-2">
            {["thumb1", "thumb2", "thumb3", "thumb4"].map((id) => (
              <div
                key={`skeleton-thumbnail-${id}`}
                className="h-24 rounded-md bg-gray-200 animate-pulse"
              />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <div className="h-4 w-24 bg-gray-200 animate-pulse mb-4" />
            <div className="h-8 w-3/4 bg-gray-200 animate-pulse mb-2" />
            <div className="h-6 w-1/3 bg-gray-200 animate-pulse" />
          </div>

          <div className="h-24 bg-gray-200 animate-pulse rounded" />

          <div className="space-y-4">
            <div className="flex gap-2">
              <div className="h-6 w-20 bg-gray-200 animate-pulse rounded-full" />
              <div className="h-6 w-20 bg-gray-200 animate-pulse rounded-full" />
            </div>

            <div className="h-6 w-32 bg-gray-200 animate-pulse" />
          </div>

          <div className="space-y-4 pt-6 border-t">
            <div className="flex gap-4">
              <div className="h-12 w-32 bg-gray-200 animate-pulse" />
              <div className="h-12 flex-1 bg-gray-200 animate-pulse" />
            </div>
            <div className="h-12 w-full bg-gray-200 animate-pulse" />
          </div>

          <div className="space-y-4 pt-6 border-t">
            <div className="h-6 w-40 bg-gray-200 animate-pulse" />
            <div className="grid grid-cols-2 gap-4">
              {["brand", "category", "discount", "stock"].map((field) => (
                <div
                  key={`skeleton-detail-${field}`}
                  className="h-6 bg-gray-200 animate-pulse"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
