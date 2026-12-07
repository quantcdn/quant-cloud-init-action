import { test } from 'node:test';
import assert from 'node:assert/strict';
import { orgValidationMessage } from '../src/org-error.ts';

const httpError = (status: number, message = `Request failed with status code ${status}`) =>
    Object.assign(new Error(message), { response: { status } });

test('403 and 404 say the organization does not exist or is not accessible', () => {
    for (const status of [403, 404]) {
        assert.equal(
            orgValidationMessage('acme', httpError(status)),
            `Organization 'acme' does not exist or is not accessible: Request failed with status code ${status}`,
        );
    }
});

test('a server error says the API could not be reached', () => {
    assert.equal(
        orgValidationMessage('acme', httpError(503)),
        "Could not reach the Quant Cloud API to validate organization 'acme': Request failed with status code 503",
    );
});

test('a network error with no response says the API could not be reached', () => {
    assert.equal(
        orgValidationMessage('acme', new Error('socket hang up')),
        "Could not reach the Quant Cloud API to validate organization 'acme': socket hang up",
    );
});

test('a non-Error value has a fallback message', () => {
    assert.equal(
        orgValidationMessage('acme', 'nope'),
        "Could not reach the Quant Cloud API to validate organization 'acme': Unknown error",
    );
});

test('401 says the API key was rejected', () => {
    assert.equal(
        orgValidationMessage('acme', httpError(401)),
        "The Quant Cloud API rejected the API key while validating organization 'acme': Request failed with status code 401",
    );
});
