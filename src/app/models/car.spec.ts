import { Make, Model } from './car';

describe('Make', () => {
  it('should create an instance', () => {
    expect(new Make('1', 'Test')).toBeTruthy();
  });
});

describe('Model', () => {
  it('should create an instance', () => {
    expect(new Model()).toBeTruthy();
  });
});