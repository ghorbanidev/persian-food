export interface Address {
    id: number;
    title: string;
    address: string;
    cellphone: string;
    postal_code: string;
    user_id: number;
    province_id: number;
    city_id: number;
    deleted_at: string | null;
    created_at: string | null;
    updated_at: string | null;
}

export interface Province {
    id: number;
    name: string;
    deleted_at: string | null;
    created_at: string | null;
    updated_at: string | null;
}

export interface City {
    id: number;
    name: string;
    province_id: number;
    deleted_at: string | null;
    created_at: string | null;
    updated_at: string | null;
}

export interface AddressListResponse {
    addresses: Address[];
    provinces: Province[];
    cities: City[];
}