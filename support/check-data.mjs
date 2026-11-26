import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const load = async name => JSON.parse(await readFile(new URL('../data/' + name, import.meta.url)));
const catalog = await load('catalog.json');
const records = await load('records.json');
const peer = await load('peer.json');
assert.equal(catalog.synthetic, true, '资料需明确为合成数据');
assert.equal(records.synthetic, true, '记录需明确为合成数据');
assert.ok(records.records.length > 0, '业务记录不可为空');
assert.equal(new Set(records.records.map(r => r.recordId)).size, records.records.length, '记录编号不可重复');
for (const record of records.records) { assert.equal(typeof record.kind, 'string'); assert.equal(typeof record.payload, 'object'); }
assert.ok(peer.operations.length > 0, '联调操作不可为空');
assert.equal(new Set(peer.operations).size, peer.operations.length, '联调操作不可重复');
for (const r of catalog.rolls) assert.ok(catalog.layouts.some(l => l.id === r.layout));
for (const b of catalog.production) assert.ok(catalog.products.some(p => p.id === b.product));
for (const c of catalog.customers) for (const id of c.acceptedLayouts) assert.ok(catalog.layouts.some(l => l.id === id));
console.log('合成资料格式及领域引用核查通过');
