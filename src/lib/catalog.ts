// Unified product catalog for site-wide search.
// Records are derived from the category-page product data.

import { ALL_PRODUCTS, searchProducts, type CatalogProduct } from './productCatalog'

export interface CatalogItem {
  id: string
  brand: string
  name: string
  price: number | null
  image: string
  category: string
  categoryUrl: string
  productUrl: string
  tags: string[]
}

function toCatalogItem(product: CatalogProduct): CatalogItem {
  return {
    id: product.id,
    brand: product.brand,
    name: product.name,
    price: product.price,
    image: product.image,
    category: product.category,
    categoryUrl: product.categoryUrl,
    productUrl: `/products/${product.slug}`,
    tags: product.tags,
  }
}

const CATALOG: CatalogItem[] = ALL_PRODUCTS.map(toCatalogItem)

export function searchCatalog(query: string): CatalogItem[] {
  return searchProducts(query).map(toCatalogItem)
}

export default CATALOG
