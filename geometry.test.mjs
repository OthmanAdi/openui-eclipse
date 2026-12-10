import test from 'node:test';
import assert from 'node:assert/strict';
import {shadow,towns} from './geometry.js';
test('concentric, tangent and disjoint discs',()=>{assert.equal(shadow(0,0).kind,'Total'); assert.equal(shadow(3,0).fraction,1); assert.equal(shadow(59,0).kind,'None'); assert.equal(shadow(105,0).fraction,0);});
test('annularity covers the smaller disc area',()=>{assert.deepEqual(shadow(0,0,14),{kind:'Annular',fraction:.25,offset:0});assert.equal(shadow(14,0,14).kind,'Annular');});
test('equal discs one radius apart match the analytic lens',()=>{assert.ok(Math.abs(shadow(28,0,28).fraction-(2/3-Math.sqrt(3)/(2*Math.PI)))<1e-12);});
test('mirror symmetry, monotonic fraction and finite endpoints',()=>{let prev=1;for(let i=0;i<101;i++){let f=shadow(i,0).fraction;assert.ok(f<=prev && f>=0);assert.equal(f,shadow(-i,0).fraction);prev=f;}});
test('one Moon and two city sightlines',()=>{assert.equal(shadow(0,towns.alder.pin).kind,'Total');assert.equal(shadow(0,towns.bell.pin).kind,'Partial');assert.equal(shadow(38,towns.bell.pin).kind,'Total');});
test('invalid inputs',()=>{for(const t of [[NaN,0],[0,Infinity],[0,0,-1]])assert.throws(()=>shadow(...t),RangeError);});