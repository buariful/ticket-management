export interface SucessResponse<T>{
    success: true,
    message: string;
    data: T
};

export interface ErrorResponse{
    success: false;
    statusCode: number;
    message: string | string[];
    errors?: unknown;
}