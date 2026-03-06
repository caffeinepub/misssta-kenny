import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface ContactForm {
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export interface CreateContactForm {
    name: string;
    email: string;
    message: string;
}
export interface backendInterface {
    getAllInquiries(): Promise<Array<ContactForm>>;
    getVisitorCount(): Promise<bigint>;
    recordVisit(): Promise<bigint>;
    submitInquiry(form: CreateContactForm): Promise<void>;
}
