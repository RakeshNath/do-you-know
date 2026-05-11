import { Button, SegmentedRadio } from './index';

test('re-exports Button from ui barrel', () => {
  expect(Button).toBeDefined();
});

test('re-exports SegmentedRadio from ui barrel', () => {
  expect(SegmentedRadio).toBeDefined();
});
