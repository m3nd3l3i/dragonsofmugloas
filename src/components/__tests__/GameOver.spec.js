import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import GameOver from '../GameOver.vue';

describe('GameOver.vue', () => {
  it('renders score and stats correctly', () => {
    const wrapper = mount(GameOver, {
      props: {
        score: 1500,
        highScore: 2000,
        gold: 300,
        loading: false
      }
    });

    expect(wrapper.text()).toContain('1500');
    expect(wrapper.text()).toContain('2000');
    expect(wrapper.text()).toContain('300');
  });

  it('emits restart event when button is clicked', async () => {
    const wrapper = mount(GameOver, {
      props: { score: 0, highScore: 0, gold: 0, loading: false }
    });

    const button = wrapper.find('button');
    await button.trigger('click');

    expect(wrapper.emitted()).toHaveProperty('restart');
  });
});
