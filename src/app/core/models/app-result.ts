export type AppResult<T> = {
    success?: T | undefined;
    error?: Error | string | unknown | undefined;
};
