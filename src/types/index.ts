export interface Product {
  id: string
  name: string
  slug: string
  description: string
  base_price: number
  compareAtPrice?: number
  images: string[]
  category: Category
  categoryId: string
  stock: number
  rating: number
  reviewCount: number
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
  image_url?: string
  productCount: number
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  avatar?: string
  createdAt: string
}

export interface Address {
  id: string
  label: string
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  isDefault: boolean
}

export interface Order {
  id: string
  items: OrderItem[]
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  shippingAddress: Address
  createdAt: string
}

export interface OrderItem {
  product: Product
  quantity: number
  price: number
}

export interface AuthResponse {
  user: User
  token: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface Banner {
  id: number
  title: string
  subtitle: string | null
  image_url: string
  mobile_image_url: string | null
  button_text: string | null
  button_url: string | null
  order: number
  is_active: boolean
  starts_at: string
  ends_at: string
}

export interface ProductFilters {
  search?: string
  category_id?: string
  is_active?: boolean
  per_page?: number
}
