interface ErrorMessage {
    [key: string]: string[];
}

export const handleError = (message: string | ErrorMessage): string =>
    typeof message === 'object'
        ? Object.values(message).flat().join('، ')
        : message;
