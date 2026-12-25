import test from 'node:test';
import assert from 'node:assert/strict';
import { celsiusAFahrenheit } from '../../src/conversion.mjs';

test('FR-001-C01: 0 grados Celsius son 32 grados Fahrenheit', () => {
  assert.equal(celsiusAFahrenheit(0), 32);
});

test('FR-001-C02: 100 grados Celsius son 212 grados Fahrenheit', () => {
  assert.equal(celsiusAFahrenheit(100), 212);
});
