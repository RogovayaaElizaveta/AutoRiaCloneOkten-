export interface IPaginatedResponse<T>{
    totalItem:number;
    totalPage:number;
    prevPage:boolean;
    nextPage:boolean;
    data:T[];
}