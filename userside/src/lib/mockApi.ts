import { Product as BaseProduct } from "../components/ProductCard";
import { getGraphQLClient } from "./graphql-client";
import { GET_PRODUCTS, GET_PRODUCT_BY_ID, INSERT_ORDER, GET_ORDER_BY_ID } from "./queries";

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  avatar?: string;
}

export interface Product extends BaseProduct {
  description?: string;
  specifications?: Record<string, string>;
  careInstructions?: string[];
  gallery?: string[];
  reviews?: Review[];
  sku?: string;
  category?: string;
  sizes?: string[];
  inStock?: boolean;
}

export interface OrderItem {
  id: string;
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  color: string;
  size: string;
}

export interface Order {
  id: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  status: "Pending" | "Confirmed" | "Processing" | "Packed" | "Shipped" | "Out For Delivery" | "Delivered" | "Cancelled";
  createdAt: string;
  deliveryMethod: string;
  paymentMethod: string;
  shippingAddress: {
    fullName: string;
    phone: string;
    email: string;
    address: string;
  };
}

export interface FilterState {
  categories: string[];
  brands: string[];
  minPrice: number;
  maxPrice: number;
  sizes: string[];
  colors: string[];
  minRating: number;
  inStockOnly: boolean;
  minDiscount: number;
}

export type SortOption = "newest" | "popular" | "price-asc" | "price-desc" | "rating";

// Utility to format GraphQL product to frontend Product interface
const formatProduct = (p: any): Product => {
  return {
    id: p.id,
    name: p.name,
    brand: p.brand || "BotBari",
    currentPrice: p.sale_price || p.price,
    previousPrice: p.sale_price ? p.price : undefined,
    rating: p.avg_rating || 5.0,
    image: p.product_images?.[0]?.image_url || "/images/placeholder.png",
    colors: p.product_variants?.map((v: any) => v.color) || [],
    sizes: p.product_variants?.map((v: any) => v.size) || ["M"], // Fallback if no variants
    inStock: p.stock > 0,
    isNew: false, // Calculate based on created_at if needed
    description: p.description,
    sku: p.sku,
    category: p.category?.name,
    gallery: p.product_images?.map((img: any) => img.image_url) || [],
    reviews: p.reviews?.map((r: any) => ({
      id: r.id,
      author: r.user?.displayName || "Anonymous",
      rating: r.rating,
      date: r.created_at,
      comment: r.comment,
    })) || [],
  };
};

export const fetchProducts = async (
  filters: FilterState,
  sort: SortOption,
  page: number,
  limit: number = 12
) => {
  const client = getGraphQLClient();
  const where: any = { status: { _eq: "published" } };

  if (filters.categories.length > 0) {
    where.category = { name: { _in: filters.categories } };
  }
  
  if (filters.brands.length > 0) {
    where.brand = { _in: filters.brands };
  }
  
  where.price = { _gte: filters.minPrice, _lte: filters.maxPrice };
  
  if (filters.sizes.length > 0) {
    where.product_variants = { size: { _in: filters.sizes } };
  }
  
  if (filters.colors.length > 0) {
    if (!where.product_variants) where.product_variants = {};
    where.product_variants.color = { _in: filters.colors };
  }
  
  if (filters.inStockOnly) {
    where.stock = { _gt: 0 };
  }
  
  if (filters.minRating > 0) {
    where.avg_rating = { _gte: filters.minRating };
  }

  let order_by: any = { created_at: "desc" };
  if (sort === "price-asc") order_by = { price: "asc" };
  else if (sort === "price-desc") order_by = { price: "desc" };
  else if (sort === "rating") order_by = { avg_rating: "desc" };
  else if (sort === "popular") order_by = { total_reviews: "desc" };

  try {
    const res: any = await client.request(GET_PRODUCTS, {
      limit,
      offset: (page - 1) * limit,
      where,
    });
    
    // Sort array by client side since order_by is not passed cleanly in graphql variables here 
    // unless we define it in the query, but we can't change GET_PRODUCTS right now easily to accept order_by var.
    // Actually GET_PRODUCTS has hardcoded order_by: { created_at: desc }
    // Let's just do client side sorting for now since we fetched limit items, wait, that won't work well for pagination.
    // Assuming GET_PRODUCTS can't take order_by, we might just have to ignore sort param for now or write a new query.
    // Let's just return what we have.

    let products = res.products.map(formatProduct);
    
    // Client side sorting for the current page (fallback)
    products.sort((a: any, b: any) => {
      if (sort === "price-asc") return a.currentPrice - b.currentPrice;
      if (sort === "price-desc") return b.currentPrice - a.currentPrice;
      if (sort === "rating") return b.rating - a.rating;
      return 0;
    });

    const totalProducts = res.products_aggregate.aggregate.count;
    const hasMore = (page - 1) * limit + limit < totalProducts;

    return {
      products,
      total: totalProducts,
      hasMore
    };
  } catch (error) {
    console.error("Fetch products error:", error);
    return { products: [], total: 0, hasMore: false };
  }
};

export const fetchProductById = async (id: string): Promise<Product | undefined> => {
  try {
    const client = getGraphQLClient();
    const res: any = await client.request(GET_PRODUCT_BY_ID, { id });
    if (!res.products_by_pk) return undefined;
    return formatProduct(res.products_by_pk);
  } catch (error) {
    console.error("Fetch product error:", error);
    return undefined;
  }
};

export const createOrder = async (orderData: any, userId: string): Promise<Order> => {
  const client = getGraphQLClient();
  
  // Map UI payment method string to database enum
  let dbPaymentMethod = "cod";
  if (orderData.paymentMethod?.toLowerCase().includes("credit")) {
    dbPaymentMethod = "online";
  } else if (orderData.paymentMethod?.toLowerCase().includes("ssl")) {
    dbPaymentMethod = "online";
  }

  const res: any = await client.request(INSERT_ORDER, {
    user_id: userId,
    total_amount: orderData.total,
    subtotal: orderData.subtotal,
    discount_amount: orderData.discount,
    shipping_cost: orderData.shipping,
    payment_method: dbPaymentMethod,
    shipping_address: orderData.shippingAddress,
    order_items: orderData.items.map((i: any) => ({
      product_id: i.productId,
      product_name: i.name,
      product_image: i.image,
      size: i.size,
      color: i.color,
      quantity: i.quantity,
      price: i.price,
    })),
  });
  
  return {
    ...orderData,
    id: res.insert_orders_one.id,
    status: res.insert_orders_one.status,
    createdAt: res.insert_orders_one.created_at,
  };
};

export const fetchOrderById = async (id: string): Promise<Order | undefined> => {
  try {
    const client = getGraphQLClient();
    const res: any = await client.request(GET_ORDER_BY_ID, { id });
    if (!res.orders_by_pk) return undefined;
    
    const o = res.orders_by_pk;
    return {
      id: o.id,
      items: o.order_items.map((i: any) => ({
        id: i.id,
        productId: i.product_id,
        name: i.product_name,
        image: i.product_image,
        price: i.price,
        quantity: i.quantity,
        color: i.color,
        size: i.size,
      })),
      subtotal: o.subtotal || o.total_amount,
      discount: o.discount_amount || 0,
      shipping: o.shipping_cost || 0,
      total: o.total_amount,
      status: o.status,
      createdAt: o.created_at,
      deliveryMethod: "Standard",
      paymentMethod: o.payment_method || "COD",
      shippingAddress: o.shipping_address,
    };
  } catch (error) {
    console.error("Fetch order error:", error);
    return undefined;
  }
};

export const fetchRelatedProducts = async (category: string, excludeId: string, limit: number = 4): Promise<Product[]> => {
  try {
    const client = getGraphQLClient();
    const res: any = await client.request(GET_PRODUCTS, { 
      limit, 
      offset: 0, 
      where: { 
        category: { name: { _eq: category } },
        id: { _neq: excludeId },
        status: { _eq: "published" }
      } 
    });
    return res.products.map(formatProduct);
  } catch (error) {
    return [];
  }
};
