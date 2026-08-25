import assert from 'node:assert/strict';
import { validate } from './validator.ts';

assert.notEqual(validate('Ssspeak to me, sssnake').length, 0);
assert.deepEqual(validate("Ashhethh-ssi' Ssathha shaesh-eth ssith-esh."), []);

console.log('validator check passed');
