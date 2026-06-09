import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import Reputation from '../Reputation.vue';
import { ref } from 'vue';

vi.mock('../../composables/useGame', () => {
  const { ref } = require('vue');
  const reputation = ref(null);
  const gameLoading = ref(false);
  const handleInvestigateReputation = vi.fn();

  return {
    useGame: () => ({
      reputation,
      gameLoading,
      handleInvestigateReputation
    })
  };
});

import { useGame } from '../../composables/useGame';

describe('Reputation.vue', () => {
  let wrapper;
  const { reputation, handleInvestigateReputation } = useGame();

  beforeEach(() => {
    vi.clearAllMocks();
    reputation.value = null;
    wrapper = mount(Reputation);
  });

  it('renders correctly when reputation data exist', async () => {
    reputation.value = {
      people: 1,
      state: 2,
      underworld: 3
    };
    await wrapper.vm.$nextTick();

    expect(wrapper.text()).toContain('People');
    expect(wrapper.text()).toContain('State');
    expect(wrapper.text()).toContain('Underworld');
  });

  it('automatically fetches reputation on mount if data is missing', () => {
    expect(handleInvestigateReputation).toHaveBeenCalled();
  });
});
