export interface Category {
    id: number;
    name: string;
    menus_count?: number;
}

export interface Menu {
  id: number
  category_id: number
  name: string
  description: string
  price: number
  image: string | null
  image_url?: string | null    // ← tambah ? (optional)
  is_available?: boolean       // ← tambah ? (optional)
  category: Category
}

export interface CartItem {
    menu_id: number;
    name: string;
    price: number;
    qty: number;
    image_url: string | null;
}

export interface OrderItem {
    id: number;
    menu_id: number;
    qty: number;
    price: number;
    subtotal: number;
    menu: Menu;
}

export interface Payment {
    id: number;
    order_id: number;
    method: string;
    status: "pending" | "menunggu_verifikasi" | "lunas" | "gagal";
    proof_image: string | null;
    proof_url: string | null;
    midtrans_token: string | null;
    payment_date: string | null;
}

export interface Order {
    id: number;
    customer_name: string;
    phone: string;
    address: string;
    order_date: string;
    total_price: number;
    status: "pending" | "diproses" | "dikirim" | "selesai";
    created_at: string;
    items: OrderItem[];
    payment: Payment;
}

export interface User {
    id: number;
    name: string;
    email: string;
    role: "admin" | "customer";
    phone: string | null;
}
