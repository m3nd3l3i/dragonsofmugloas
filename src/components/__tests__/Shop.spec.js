import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import Shop from '../Shop.vue';

vi.mock('../../composables/useShop', () => {
  const { ref } = require('vue');
  const shopItems = ref([]);
  const shopLoading = ref(false);
  const shopError = ref(null);
  const shopLastMessage = ref('');
  const handleGetShopItems = vi.fn();
  const handlePurchaseItem = vi.fn();

  return {
    useShop: () => ({
      shopItems,
      shopLoading,
      shopError,
      shopLastMessage,
      handleGetShopItems,
      handlePurchaseItem
    })
  };
});

vi.mock('../../composables/useGame', () => {
  const { ref } = require('vue');
  return {
    useGame: () => ({
      gameState: ref({ gold: 100 })
    })
  };
});

import { useShop } from '../../composables/useShop';

describe('Shop.vue', () => {
  let wrapper;
  const { shopItems, handlePurchaseItem } = useShop();

  beforeEach(() => {
    vi.clearAllMocks();
    shopItems.value = [];
    wrapper = mount(Shop);
  });

  it('renders correctly with items', async () => {
    shopItems.value = [
      { id: 'h1', name: 'Health Potion', cost: 50 }
    ];
    await wrapper.vm.$nextTick();

    expect(wrapper.text()).toContain('Health Potion');
    expect(wrapper.text()).toContain('50 Gold');
  });

  it('calls handlePurchaseItem when Buy is clicked', async () => {
    shopItems.value = [{ id: 'item_777', name: 'Magic Sword', cost: 100 }];
    await wrapper.vm.$nextTick();

    const button = wrapper.find('button');
    await button.trigger('click');

    expect(handlePurchaseItem).toHaveBeenCalledWith('item_777');
  });
});
