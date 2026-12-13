export type Money = { amount: number; currency: 'IRR' | string };

export type StoreLink = { label: string; href: string };

export type StoreProfile = {
  name: string;
  logo_url: string;
  favicon_url: string;
  phone: string;
  email: string;
  address: string;
  social_url: string;
  seo_title: string;
  seo_description: string;
  menu_links?: StoreLink[] | null;
  footer_links?: StoreLink[] | null;
};

export type HeroSlide = {
  id: string;
  title: string;
  description: string;
  eyebrow: string;
  cta_href: string;
  cta_label: string;
  desktop_image_url: string;
  mobile_image_url: string;
  image_alt: string;
  position: number;
  is_active: boolean;
};

export type ProductSeo = {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  ogImage?: string;
  robots?: string;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  count: number;
  parentId: string;
  parentSlug: string;
  heroFeatured: boolean;
  heroPosition: number;
  seo?: ProductSeo;
};

export type CategoryBrand = { name: string; slug: string; count: number };

export type FacetValue = { code: string; name: string; unit: string; value: string; count: number };

export type CatalogSuggestion = { name: string; model: string; slug: string };

export type ProductImage = {
  url: string;
  alt: string;
  primary: boolean;
  position: number;
  variantId: string;
  optionLabel: string;
};

export type ProductVariant = {
  id: string;
  title: string;
  sku: string;
  image: string;
  price: Money | null;
  regularPrice: Money | null;
  purchasable: boolean;
  availableUnits: number;
  stockStatus: string;
  saleStepGrams: number;
  attributes: Record<string, string>;
};

export type ProductSummary = {
  id: string;
  slug: string;
  name: string;
  model?: string;
  image?: string;
  available: boolean;
  price?: Money | null;
};

export type Product = ProductSummary & {
  brand: string;
  category: string;
  categories: Pick<Category, 'id' | 'slug' | 'name' | 'parentSlug'>[];
  description: string;
  shortDescription: string;
  purchasable: boolean;
  stockStatus: string;
  availableUnits: number;
  saleStatus: string;
  images: ProductImage[];
  variants: ProductVariant[];
  specifications: { code: string; name: string; value: string }[];
  attributes: { name: string; slug: string; values: string[]; forVariation: boolean }[];
  seo?: ProductSeo | null;
  service_info?: {
    box_contents: string;
    installation: string;
    warranty_months: number | null;
    warranty_provider: string;
  } | null;
};

export type Collection = {
  id: string;
  slug: string;
  title: string;
  position: number;
  is_active: boolean;
  product_ids: string[];
  products: Product[];
};

export type CartItem = {
  product_id: string;
  variant_id: string;
  slug: string;
  name: string;
  model: string;
  image: string;
  variant_title: string;
  quantity: number;
  available: number;
  unit_price_rial: number;
  total_rial: number;
  sale_step_grams: number;
};

export type Cart = { id: string; item_count: number; items: CartItem[]; subtotal_rial: number };

export type Profile = { id: string; first_name: string; last_name: string; phone: string; role: string };

export type Address = {
  id: string;
  title: string;
  recipient_name: string;
  phone: string;
  province: string;
  city: string;
  address: string;
  postal_code: string;
};

export type ShippingQuote = { code: string; title: string; description: string; price_rial: number };

export type OrderItem = {
  id: string;
  product_name: string;
  variant_id: string;
  variant_title: string;
  sku: string;
  quantity: number;
  unit_price_rial: number;
  line_total_rial: number;
};

export type Order = {
  id: string;
  number: number;
  status: string;
  payment_status: string;
  payment_url: string;
  shipping_method: string;
  subtotal_rial: number;
  shipping_rial: number;
  discount_rial: number;
  wallet_rial: number;
  total_rial: number;
  tracking_code: string;
  created_at: string;
  address: Address | null;
  items: OrderItem[];
};

export type ReviewPage = {
  items: {
    id: string;
    title: string;
    body: string;
    rating: number;
    reviewer_name: string;
    verified_purchase: boolean;
    admin_reply: string;
    created_at: string;
  }[];
  summary: { average: number; count: number };
  limit: number;
  offset: number;
};

export type ContentPage = {
  id: string;
  slug: string;
  title: string;
  body: string;
  status: string;
  seo?: {
    title?: string;
    description?: string;
    canonical_url?: string;
    og_image_url?: string;
    robots?: string;
  };
};

export type ProductPage = { data: ProductSummary[]; meta: { limit: number; offset: number; total: number } };
