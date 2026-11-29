import assert from 'node:assert/strict';
import test from 'node:test';
import { CASE_INPUTS, loadCaseById } from '@/cases';
import { length, sub } from '@/core/vec3';
import { buildCaseModels, REST_PATIENT } from '@/simulator/anatomy/caseModels';
import { beamFrameFromPose, nudgedControl, poseFromControl } from '@/simulator/probe/pose';
import { shortestArcDeg } from '@/simulator/probe/interpolate';
import { canonicalControl, getViewTarget } from './viewTargets';

test('all ten hearts reach the three canonical sections using a single angular degree of freedom', () => {
  for (const c of CASE_INPUTS) {
    const { heart, thorax } = buildCaseModels(loadCaseById(c.id), REST_PATIENT);
    const preset = (id: string) => canonicalControl(getViewTarget(id), heart, thorax);
    for (const [from, to] of [['a4c', 'a5c'], ['a4c', 'a2c'], ['plax', 'psax-pm']] as const) {
      const start = preset(from), goal = preset(to);
      const tilt = goal.tiltDeg - start.tiltDeg, turn = shortestArcDeg(start.rotationDeg, goal.rotationDeg);
      if (to === 'a5c') {
        assert.ok(tilt > 0 && tilt < 20, c.id);
        assert.equal(turn, 0);
      } else {
        assert.equal(tilt, 0);
        if (to === 'a2c') assert.ok(turn <= -55 && turn >= -65, c.id);
        else assert.equal(turn, 90);
      }
      const reached = nudgedControl(start, tilt, turn);
      assert.deepEqual(reached, goal, c.id + ' ' + to);
      const a = beamFrameFromPose(poseFromControl(thorax, start));
      const b = beamFrameFromPose(poseFromControl(thorax, goal));
      assert.deepEqual(a.origin, b.origin);
      const invariant = tilt ? 'lateral' : 'forward';
      assert.ok(length(sub(a[invariant], b[invariant])) < 1e-10);
    }
  }
});
