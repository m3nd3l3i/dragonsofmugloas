import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import PlayerProgress from '../PlayerProgress.vue';

describe('PlayerProgress.vue', () => {
  it('renders health, gold and level correctly', () => {
    const wrapper = mount(PlayerProgress, {
      props: {
        gameState: {
          lives: 3,
          gold: 500,
          level: 4,
          score: 100,
          turn: 10
        }
      }
    });

    expect(wrapper.text()).toContain('3'); // Lives
    expect(wrapper.text()).toContain('500'); // Gold
    expect(wrapper.text()).toContain('4'); // Level
  });
});
