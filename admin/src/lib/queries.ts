import { gql } from "graphql-request";

// =============================================
// CATEGORIES
// =============================================

export const GET_CATEGORIES = gql`
  query GetCategories {
    categories(order_by: { created_at: desc }) {
      id
      name
      image_url
      status
      created_at
      products_aggregate {
        aggregate {
          count
        }
      }
    }
  }
`;

export const INSERT_CATEGORY = gql`
  mutation InsertCategory($name: String!, $image_url: String, $status: String) {
    insert_categories_one(object: { name: $name, image_url: $image_url, status: $status }) {
      id
      name
      image_url
      status
    }
  }
`;

export const UPDATE_CATEGORY = gql`
  mutation UpdateCategory($id: uuid!, $name: String!, $image_url: String, $status: String) {
    update_categories_by_pk(pk_columns: { id: $id }, _set: { name: $name, image_url: $image_url, status: $status }) {
      id
      name
      image_url
      status
    }
  }
`;

export const DELETE_CATEGORY = gql`
  mutation DeleteCategory($id: uuid!) {
    delete_categories_by_pk(id: $id) {
      id
    }
  }
`;

// =============================================
// PRODUCTS
// =============================================

export const GET_PRODUCTS = gql`
  query GetProducts($limit: Int, $offset: Int, $where: products_bool_exp) {
    products(limit: $limit, offset: $offset, where: $where, order_by: { created_at: desc }) {
      id
      name
      description
      brand
      sku
      price
      sale_price
      stock
      status
      is_featured
      avg_rating
      total_reviews
      created_at
      category {
        id
        name
      }
      product_images(order_by: { position: asc }) {
        id
        image_url
        position
      }
      product_variants {
        id
        size
        color
        stock
      }
    }
    products_aggregate(where: $where) {
      aggregate {
        count
      }
    }
  }
`;

export const GET_PRODUCT_BY_ID = gql`
  query GetProductById($id: uuid!) {
    products_by_pk(id: $id) {
      id
      name
      description
      brand
      sku
      price
      sale_price
      stock
      status
      is_featured
      avg_rating
      total_reviews
      created_at
      category {
        id
        name
      }
      product_images(order_by: { position: asc }) {
        id
        image_url
        position
      }
      product_variants {
        id
        size
        color
        stock
      }
      reviews(order_by: { created_at: desc }) {
        id
        rating
        comment
        created_at
        user {
          displayName
        }
      }
    }
  }
`;

export const INSERT_PRODUCT = gql`
  mutation InsertProduct(
    $name: String!
    $description: String
    $brand: String
    $sku: String
    $category_id: uuid
    $price: numeric!
    $sale_price: numeric
    $stock: Int
    $status: String
    $is_featured: Boolean
  ) {
    insert_products_one(
      object: {
        name: $name
        description: $description
        brand: $brand
        sku: $sku
        category_id: $category_id
        price: $price
        sale_price: $sale_price
        stock: $stock
        status: $status
        is_featured: $is_featured
      }
    ) {
      id
    }
  }
`;

export const UPDATE_PRODUCT = gql`
  mutation UpdateProduct(
    $id: uuid!
    $name: String
    $description: String
    $brand: String
    $sku: String
    $category_id: uuid
    $price: numeric
    $sale_price: numeric
    $stock: Int
    $status: String
    $is_featured: Boolean
  ) {
    update_products_by_pk(
      pk_columns: { id: $id }
      _set: {
        name: $name
        description: $description
        brand: $brand
        sku: $sku
        category_id: $category_id
        price: $price
        sale_price: $sale_price
        stock: $stock
        status: $status
        is_featured: $is_featured
      }
    ) {
      id
    }
  }
`;

export const DELETE_PRODUCT = gql`
  mutation DeleteProduct($id: uuid!) {
    delete_products_by_pk(id: $id) {
      id
    }
  }
`;

export const INSERT_PRODUCT_IMAGES = gql`
  mutation InsertProductImages($objects: [product_images_insert_input!]!) {
    insert_product_images(objects: $objects) {
      returning {
        id
        image_url
        position
      }
    }
  }
`;

export const DELETE_PRODUCT_IMAGES = gql`
  mutation DeleteProductImages($product_id: uuid!) {
    delete_product_images(where: { product_id: { _eq: $product_id } }) {
      affected_rows
    }
  }
`;

export const INSERT_PRODUCT_VARIANTS = gql`
  mutation InsertProductVariants($objects: [product_variants_insert_input!]!) {
    insert_product_variants(objects: $objects) {
      returning {
        id
        size
        color
        stock
      }
    }
  }
`;

export const DELETE_PRODUCT_VARIANTS = gql`
  mutation DeleteProductVariants($product_id: uuid!) {
    delete_product_variants(where: { product_id: { _eq: $product_id } }) {
      affected_rows
    }
  }
`;

// =============================================
// ORDERS
// =============================================

export const GET_ORDERS = gql`
  query GetOrders($limit: Int, $offset: Int, $where: orders_bool_exp) {
    orders(limit: $limit, offset: $offset, where: $where, order_by: { created_at: desc }) {
      id
      status
      total_amount
      subtotal
      discount_amount
      shipping_cost
      payment_method
      payment_status
      coupon_code
      notes
      shipping_address
      created_at
      user {
        displayName
        email
      }
      order_items {
        id
        product_name
        product_image
        size
        color
        quantity
        price
      }
    }
    orders_aggregate(where: $where) {
      aggregate {
        count
      }
    }
  }
`;

export const GET_ORDER_BY_ID = gql`
  query GetOrderById($id: uuid!) {
    orders_by_pk(id: $id) {
      id
      status
      total_amount
      subtotal
      discount_amount
      shipping_cost
      payment_method
      payment_status
      coupon_code
      notes
      shipping_address
      created_at
      updated_at
      user {
        id
        displayName
        email
      }
      order_items {
        id
        product_name
        product_image
        size
        color
        quantity
        price
        product {
          id
          name
        }
      }
    }
  }
`;

export const UPDATE_ORDER_STATUS = gql`
  mutation UpdateOrderStatus($id: uuid!, $status: String!, $payment_status: String) {
    update_orders_by_pk(pk_columns: { id: $id }, _set: { status: $status, payment_status: $payment_status }) {
      id
      status
      payment_status
    }
  }
`;

export const INSERT_ORDER = gql`
  mutation InsertOrder(
    $user_id: uuid!
    $total_amount: numeric!
    $subtotal: numeric
    $discount_amount: numeric
    $shipping_cost: numeric
    $payment_method: String
    $shipping_address: jsonb
    $coupon_code: String
    $notes: String
    $order_items: [order_items_insert_input!]!
  ) {
    insert_orders_one(
      object: {
        user_id: $user_id
        total_amount: $total_amount
        subtotal: $subtotal
        discount_amount: $discount_amount
        shipping_cost: $shipping_cost
        payment_method: $payment_method
        shipping_address: $shipping_address
        coupon_code: $coupon_code
        notes: $notes
        order_items: { data: $order_items }
      }
    ) {
      id
      status
      created_at
    }
  }
`;

// =============================================
// CUSTOMERS (user_profiles + auth.users)
// =============================================

export const GET_CUSTOMERS = gql`
  query GetCustomers($limit: Int, $offset: Int) {
    user_profiles(limit: $limit, offset: $offset, order_by: { created_at: desc }) {
      id
      display_name
      phone
      avatar_url
      role
      is_blocked
      created_at
      user {
        email
        displayName
      }
      orders_aggregate: user {
        orders_aggregate {
          aggregate {
            count
            sum {
              total_amount
            }
          }
        }
      }
    }
    user_profiles_aggregate {
      aggregate {
        count
      }
    }
  }
`;

export const UPDATE_CUSTOMER_BLOCK = gql`
  mutation UpdateCustomerBlock($id: uuid!, $is_blocked: Boolean!) {
    update_user_profiles_by_pk(pk_columns: { id: $id }, _set: { is_blocked: $is_blocked }) {
      id
      is_blocked
    }
  }
`;

// =============================================
// COUPONS
// =============================================

export const GET_COUPONS = gql`
  query GetCoupons {
    coupons(order_by: { created_at: desc }) {
      id
      code
      discount_type
      discount_value
      min_order_amount
      max_discount_amount
      usage_limit
      times_used
      expiry_date
      status
      created_at
    }
  }
`;

export const INSERT_COUPON = gql`
  mutation InsertCoupon(
    $code: String!
    $discount_type: String!
    $discount_value: numeric!
    $min_order_amount: numeric
    $max_discount_amount: numeric
    $usage_limit: Int
    $expiry_date: timestamptz
    $status: String
  ) {
    insert_coupons_one(
      object: {
        code: $code
        discount_type: $discount_type
        discount_value: $discount_value
        min_order_amount: $min_order_amount
        max_discount_amount: $max_discount_amount
        usage_limit: $usage_limit
        expiry_date: $expiry_date
        status: $status
      }
    ) {
      id
    }
  }
`;

export const UPDATE_COUPON = gql`
  mutation UpdateCoupon(
    $id: uuid!
    $code: String
    $discount_type: String
    $discount_value: numeric
    $min_order_amount: numeric
    $max_discount_amount: numeric
    $usage_limit: Int
    $expiry_date: timestamptz
    $status: String
  ) {
    update_coupons_by_pk(
      pk_columns: { id: $id }
      _set: {
        code: $code
        discount_type: $discount_type
        discount_value: $discount_value
        min_order_amount: $min_order_amount
        max_discount_amount: $max_discount_amount
        usage_limit: $usage_limit
        expiry_date: $expiry_date
        status: $status
      }
    ) {
      id
    }
  }
`;

export const DELETE_COUPON = gql`
  mutation DeleteCoupon($id: uuid!) {
    delete_coupons_by_pk(id: $id) {
      id
    }
  }
`;

export const VALIDATE_COUPON = gql`
  query ValidateCoupon($code: String!) {
    coupons(where: { code: { _eq: $code }, status: { _eq: "active" } }) {
      id
      code
      discount_type
      discount_value
      min_order_amount
      max_discount_amount
      usage_limit
      times_used
      expiry_date
    }
  }
`;

// =============================================
// BANNERS
// =============================================

export const GET_BANNERS = gql`
  query GetBanners {
    banners(order_by: { position: asc }) {
      id
      title
      image_url
      link_url
      position
      status
      created_at
    }
  }
`;

export const INSERT_BANNER = gql`
  mutation InsertBanner($title: String!, $image_url: String!, $link_url: String, $position: Int, $status: String) {
    insert_banners_one(object: { title: $title, image_url: $image_url, link_url: $link_url, position: $position, status: $status }) {
      id
    }
  }
`;

export const UPDATE_BANNER = gql`
  mutation UpdateBanner($id: uuid!, $title: String, $image_url: String, $link_url: String, $position: Int, $status: String) {
    update_banners_by_pk(pk_columns: { id: $id }, _set: { title: $title, image_url: $image_url, link_url: $link_url, position: $position, status: $status }) {
      id
    }
  }
`;

export const DELETE_BANNER = gql`
  mutation DeleteBanner($id: uuid!) {
    delete_banners_by_pk(id: $id) {
      id
    }
  }
`;

// =============================================
// FLASH SALES
// =============================================

export const GET_FLASH_SALES = gql`
  query GetFlashSales {
    flash_sales(order_by: { created_at: desc }) {
      id
      title
      discount_percentage
      start_time
      end_time
      status
      created_at
      flash_sale_products {
        id
        sale_price
        product {
          id
          name
        }
      }
    }
  }
`;

// =============================================
// CART
// =============================================

export const GET_CART_ITEMS = gql`
  query GetCartItems($user_id: uuid!) {
    cart_items(where: { user_id: { _eq: $user_id } }, order_by: { created_at: desc }) {
      id
      quantity
      size
      color
      product {
        id
        name
        price
        sale_price
        stock
        product_images(limit: 1, order_by: { position: asc }) {
          image_url
        }
      }
    }
  }
`;

export const INSERT_CART_ITEM = gql`
  mutation InsertCartItem(
    $user_id: uuid!
    $product_id: uuid!
    $size: String
    $color: String
    $quantity: Int!
  ) {
    insert_cart_items_one(
      object: { user_id: $user_id, product_id: $product_id, size: $size, color: $color, quantity: $quantity }
      on_conflict: { constraint: cart_items_user_id_product_id_size_color_key, update_columns: [quantity] }
    ) {
      id
    }
  }
`;

export const UPDATE_CART_QUANTITY = gql`
  mutation UpdateCartQuantity($id: uuid!, $quantity: Int!) {
    update_cart_items_by_pk(pk_columns: { id: $id }, _set: { quantity: $quantity }) {
      id
      quantity
    }
  }
`;

export const DELETE_CART_ITEM = gql`
  mutation DeleteCartItem($id: uuid!) {
    delete_cart_items_by_pk(id: $id) {
      id
    }
  }
`;

export const CLEAR_CART = gql`
  mutation ClearCart($user_id: uuid!) {
    delete_cart_items(where: { user_id: { _eq: $user_id } }) {
      affected_rows
    }
  }
`;

// =============================================
// REVIEWS
// =============================================

export const INSERT_REVIEW = gql`
  mutation InsertReview($product_id: uuid!, $user_id: uuid!, $rating: Int!, $comment: String) {
    insert_reviews_one(object: { product_id: $product_id, user_id: $user_id, rating: $rating, comment: $comment }) {
      id
    }
  }
`;

// =============================================
// ADDRESSES
// =============================================

export const GET_ADDRESSES = gql`
  query GetAddresses($user_id: uuid!) {
    addresses(where: { user_id: { _eq: $user_id } }, order_by: { is_default: desc }) {
      id
      full_name
      phone
      address_line
      city
      district
      postal_code
      is_default
    }
  }
`;

export const INSERT_ADDRESS = gql`
  mutation InsertAddress(
    $user_id: uuid!
    $full_name: String!
    $phone: String!
    $address_line: String!
    $city: String!
    $district: String
    $postal_code: String
    $is_default: Boolean
  ) {
    insert_addresses_one(
      object: {
        user_id: $user_id
        full_name: $full_name
        phone: $phone
        address_line: $address_line
        city: $city
        district: $district
        postal_code: $postal_code
        is_default: $is_default
      }
    ) {
      id
    }
  }
`;

// =============================================
// DASHBOARD STATS
// =============================================

export const GET_DASHBOARD_STATS = gql`
  query GetDashboardStats {
    products_aggregate {
      aggregate {
        count
      }
    }
    orders_aggregate {
      aggregate {
        count
        sum {
          total_amount
        }
      }
    }
    today_orders: orders_aggregate(where: { created_at: { _gte: "today" } }) {
      aggregate {
        count
      }
    }
    user_profiles_aggregate(where: { role: { _eq: "customer" } }) {
      aggregate {
        count
      }
    }
    low_stock: products_aggregate(where: { stock: { _lt: 10 }, status: { _eq: "published" } }) {
      aggregate {
        count
      }
    }
    pending_orders: orders_aggregate(where: { status: { _eq: "pending" } }) {
      aggregate {
        count
      }
    }
    confirmed_orders: orders_aggregate(where: { status: { _eq: "confirmed" } }) {
      aggregate {
        count
      }
    }
    processing_orders: orders_aggregate(where: { status: { _eq: "processing" } }) {
      aggregate {
        count
      }
    }
    shipped_orders: orders_aggregate(where: { status: { _eq: "shipped" } }) {
      aggregate {
        count
      }
    }
    delivered_orders: orders_aggregate(where: { status: { _eq: "delivered" } }) {
      aggregate {
        count
      }
    }
    cancelled_orders: orders_aggregate(where: { status: { _eq: "cancelled" } }) {
      aggregate {
        count
      }
    }
  }
`;

// =============================================
// FRONTEND HOME
// =============================================

export const GET_FEATURED_PRODUCTS = gql`
  query GetFeaturedProducts($limit: Int) {
    products(where: { is_featured: { _eq: true }, status: { _eq: "published" } }, limit: $limit, order_by: { created_at: desc }) {
      id
      name
      price
      sale_price
      avg_rating
      total_reviews
      product_images(limit: 1, order_by: { position: asc }) {
        image_url
      }
    }
  }
`;

export const GET_ACTIVE_BANNERS = gql`
  query GetActiveBanners {
    banners(where: { status: { _eq: "active" } }, order_by: { position: asc }) {
      id
      title
      image_url
      link_url
    }
  }
`;

export const GET_ACTIVE_CATEGORIES = gql`
  query GetActiveCategories {
    categories(where: { status: { _eq: "active" } }, order_by: { name: asc }) {
      id
      name
      image_url
    }
  }
`;
