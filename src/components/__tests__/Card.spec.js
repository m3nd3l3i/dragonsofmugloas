import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Card from '../Card.vue';

describe('Card.vue', () => {
  it('renders title and slot content', () => {
    const wrapper = mount(Card, {
      props: { title: 'Dungeon' },
      slots: { default: '<div class="content">Content</div>' }
    });
    expect(wrapper.text()).toContain('Dungeon');
    expect(wrapper.find('.content').exists()).toBe(true);
  });
});
