import assert from 'node:assert/strict';
import test from 'node:test';
import { productoAgotado } from './stock.js';

test('a zero price does not mark the whole product as sold out', () => {
  assert.equal(
    productoAgotado({
      stock: 'si',
      licensePrices: { PS4: { Principal: { price: 0 } } },
    }),
    false
  );
});

test('a manually sold-out product remains sold out when it has a nonzero price', () => {
  assert.equal(
    productoAgotado({
      stock: 'no',
      licensePrices: { PS4: { Principal: { price: 8 } } },
    }),
    true
  );
});
