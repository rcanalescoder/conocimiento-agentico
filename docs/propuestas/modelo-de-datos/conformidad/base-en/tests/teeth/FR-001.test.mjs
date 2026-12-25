import test from 'node:test';
import assert from 'node:assert/strict';
import { celsiusToFahrenheit } from '../../src/conversion.mjs';

test('FR-001-C01: 0 degrees Celsius is 32 degrees Fahrenheit', () => {
  assert.equal(celsiusToFahrenheit(0), 32);
});

test('FR-001-C02: 100 degrees Celsius is 212 degrees Fahrenheit', () => {
  assert.equal(celsiusToFahrenheit(100), 212);
});
