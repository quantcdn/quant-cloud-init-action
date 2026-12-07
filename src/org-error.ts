/**
 * The message for a failed organization check. 401 means the key was rejected; 403 and 404 mean
 * the organization is missing or the key cannot see it; anything else (a 5xx, a throttle, a network error) means the API
 * could not answer, and saying "does not exist" there sends people to check the wrong thing.
 */
export function orgValidationMessage(organization: string, error: unknown): string {
    const message = error instanceof Error ? error.message : 'Unknown error';
    const status = (error as { response?: { status?: number } } | null)?.response?.status;
    if (status === 401) {
        return `The Quant Cloud API rejected the API key while validating organization '${organization}': ${message}`;
    }
    if (status === 403 || status === 404) {
        return `Organization '${organization}' does not exist or is not accessible: ${message}`;
    }
    return `Could not reach the Quant Cloud API to validate organization '${organization}': ${message}`;
}
