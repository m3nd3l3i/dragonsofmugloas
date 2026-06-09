import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Badge from '../Badge.vue';

describe('Badge.vue', () => {
  it('renders the slot content', () => {
    const wrapper = mount(Badge, {
      slots: { default: 'Test Content' }
    });
    expect(wrapper.text()).toBe('Test Content');
  });

  it('applies correct variant class', () => {
    const wrapper = mount(Badge, {
      props: { variant: 'success' }
    });
    expect(wrapper.find('.badge-success').exists()).toBe(true);
  });
});
