
export enum RequestStatus {
  PENDING = 'Pending',
  QUOTED = 'Quoted',
  CONFIRMED = 'Confirmed',
  IN_TRANSIT = 'In Transit',
  DELIVERED = 'Delivered'
}

export interface Material {
  id: string;
  nameEn: string;
  nameAm: string;
  category: string;
  priceRange: string;
  region: string;
  verified: boolean;
  photo: string;
  descriptionEn: string;
  descriptionAm: string;
  specs: {
    density: string;
    fireRating: string;
    thickness: string;
    origin: string;
  };
}

export interface PurchaseRequest {
  id: string;
  materialId: string;
  userId: string;
  supplierId: string;
  quantity: string;
  address: string;
  message: string;
  status: RequestStatus;
  quotedPrice?: string;
  timestamp: number;
  deliveryPhoto?: string;
}

export interface User {
  id: string;
  name: string;
  role: 'buyer' | 'supplier';
  phone: string;
}
