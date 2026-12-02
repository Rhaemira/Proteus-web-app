import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildOrthogonalPath,
  getComponentWorldPins,
  hitTestComponent,
  hitTestPin,
  simplifyWirePoints,
  snapToGrid,
} from './geometry';
import { PlacedComponent } from '../types/proteus';

test('snapToGrid snaps values cleanly to 100th grid', () => {
  assert.equal(snapToGrid(142), 100);
  assert.equal(snapToGrid(155), 200);
  assert.equal(snapToGrid(-249), -200);
  assert.equal(snapToGrid(-251), -300);
});

test('getComponentWorldPins transforms rotation and mirror accurately', () => {
  const gate: PlacedComponent = {
    id: 'u1',
    deviceType: 'AND',
    reference: 'U1',
    value: 'AND',
    x: 0,
    y: 0,
    rotation: 90,
    mirrorX: false,
    mirrorY: false,
  };
  const pins = getComponentWorldPins(gate);
  const qPin = pins.find((p) => p.pin.id === 'Q')!;
  // (400, 0) rotated 90 deg CW -> (0, 400)
  assert.equal(qPin.x, 0);
  assert.equal(qPin.y, 400);

  const mirrored: PlacedComponent = {
    ...gate,
    rotation: 0,
    mirrorX: true,
  };
  const mPins = getComponentWorldPins(mirrored);
  const mQ = mPins.find((p) => p.pin.id === 'Q')!;
  assert.equal(mQ.x, -400);
  assert.equal(mQ.y, 0);
});

test('buildOrthogonalPath produces clean L-shaped Manhattan vertices and simplifies collinear points', () => {
  const path = buildOrthogonalPath({ x: 10, y: 10 }, { x: 490, y: 310 }, true);
  assert.deepEqual(path, [
    { x: 0, y: 0 },
    { x: 500, y: 0 },
    { x: 500, y: 300 },
  ]);

  const simplified = simplifyWirePoints([
    { x: 0, y: 0 },
    { x: 100, y: 0 },
    { x: 300, y: 0 },
    { x: 300, y: 200 },
  ]);
  assert.deepEqual(simplified, [
    { x: 0, y: 0 },
    { x: 300, y: 0 },
    { x: 300, y: 200 },
  ]);
});

test('hitTestComponent and hitTestPin locate placed gates and pins', () => {
  const gate: PlacedComponent = {
    id: 'u1',
    deviceType: 'AND',
    reference: 'U1',
    value: 'AND',
    x: 1000,
    y: 500,
    rotation: 0,
    mirrorX: false,
    mirrorY: false,
  };
  assert.equal(hitTestComponent({ x: 1050, y: 550 }, [gate])?.id, 'u1');
  assert.equal(hitTestComponent({ x: 2000, y: 550 }, [gate]), undefined);

  const pinHit = hitTestPin({ x: 1410, y: 505 }, [gate]);
  assert.equal(pinHit?.component.id, 'u1');
  assert.equal(pinHit?.worldPin.pin.id, 'Q');
});
