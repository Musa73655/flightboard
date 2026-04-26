import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Flight {
    status: string;
    destination: string;
    flightNumber: string;
    departureTime: string;
    gate: string;
    boardingTime: string;
}
export interface backendInterface {
    addFlight(flight: Flight): Promise<void>;
    getFlights(): Promise<Array<Flight>>;
}
