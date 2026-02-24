import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SurveyResponse {
    id: bigint;
    q1: Q1Response;
    userInfo: UserInfo;
    timestamp: Time;
}
export type Time = bigint;
export interface UserInfo {
    name: string;
    designation: string;
    contactNumber: string;
}
export interface Q1Response {
    manually: boolean;
    spreadsheet: boolean;
    dataEntryService: boolean;
}
export interface backendInterface {
    getAllResponses(): Promise<Array<SurveyResponse>>;
    submitResponse(userInfo: UserInfo, q1: Q1Response): Promise<void>;
}
