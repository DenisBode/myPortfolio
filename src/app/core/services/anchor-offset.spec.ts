import { anchorOffset } from './anchor-offset';

describe('anchorOffset', () => {
  afterEach(() => {
    window.location.hash = '';
    document.getElementById('anchor-test')?.remove();
  });

  it('should be zero when the address has no anchor', () => {
    expect(anchorOffset()).toEqual([0, 0]);
  });

  it('should be zero when no element has the id of the anchor', () => {
    window.location.hash = '#missing';
    expect(anchorOffset()).toEqual([0, 0]);
  });

  it('should use the scroll margin of the element the anchor points to', () => {
    const target = document.createElement('section');
    target.id = 'anchor-test';
    target.style.scrollMarginTop = '24px';
    document.body.append(target);
    window.location.hash = '#anchor-test';
    expect(anchorOffset()).toEqual([0, 24]);
  });
});
