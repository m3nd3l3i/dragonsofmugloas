import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import Messages from '../Messages.vue';

vi.mock('../../composables/useGame', () => {
  const { ref } = require('vue');
  const messages = ref([]);
  const gameLoading = ref(false);
  const gameLastMessage = ref('');
  const lastAdStatus = ref('');
  const handleHearRumors = vi.fn();
  const handleSolveMessage = vi.fn();

  return {
    useGame: () => ({
      messages,
      gameLoading,
      gameLastMessage,
      lastAdStatus,
      handleHearRumors,
      handleSolveMessage
    })
  };
});

import { useGame } from '../../composables/useGame';

describe('Messages.vue', () => {
  let wrapper;
  const { messages, handleHearRumors, handleSolveMessage } = useGame();

  beforeEach(() => {
    vi.clearAllMocks();
    messages.value = [];
    wrapper = mount(Messages);
  });

  it('renders the empty state when no messages are present', () => {
    expect(wrapper.text()).toContain('The board is currently empty');
  });

  it('renders a list of tasks when messages are loaded', async () => {
    messages.value = [
      { adId: '1', message: 'Defeat the slimes', reward: 100, expiresIn: 5, probability: 'Piece of cake' }
    ];

    await wrapper.vm.$nextTick();

    expect(wrapper.text()).toContain('Defeat the slimes');
    expect(wrapper.text()).toContain('Reward: 100 Gold');
    expect(wrapper.find('.difficulty.easy').exists()).toBe(true);
  });

  it('calls handleSolveMessage when the action button is clicked', async () => {
    messages.value = [{ adId: 'ad_id_123', message: 'Test task' }];
    await wrapper.vm.$nextTick();

    const button = wrapper.find('button');
    await button.trigger('click');

    expect(handleSolveMessage).toHaveBeenCalledWith('ad_id_123');
  });

  it('automatically fetches rumors on mount if list is empty', () => {
    expect(handleHearRumors).toHaveBeenCalled();
  });
});
