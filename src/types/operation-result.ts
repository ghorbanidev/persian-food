import { Problem } from "./http-errors.type";
import { Status } from "./status.type";

export type OperationResult<TData> = {
    status: Status;
    message: Problem;
    data: TData | null;
};