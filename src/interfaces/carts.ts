import { Product } from "./product";

// Root response
export interface CartResponse {
    status: string;
    message?: string;
    numOfCartItems: number;
    cartId: string;
    data: Data;
}

// Cart data
export interface Data {
    _id: string;
    cartOwner: string;
    products: item[];
    createdAt: string;
    updatedAt: string;
    __v: number;
    totalCartPrice: number;
}

// Product inside the cart
export interface item {
    count: number;
    _id: string;
    product: Product;
    price: number;
}


