import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import HelpWindow from '../HelpWindow.vue';

describe('HelpWindow.vue', () => {
  it('is hidden when show prop is false', () => {
    const wrapper = mount(HelpWindow, {
      props: { show: false }
    });
    expect(wrapper.find('.help-window-open').exists()).toBe(false);
  });

  it('is visible when show prop is true', () => {
    const wrapper = mount(HelpWindow, {
      props: { show: true }
    });
    expect(wrapper.find('.help-window').exists()).toBe(true);
  });

  it('emits close event when close button is clicked', async () => {
    const wrapper = mount(HelpWindow, {
      props: { show: true }
    });

    const closeButton = wrapper.find('.close-button');
    await closeButton.trigger('click');

    expect(wrapper.emitted()).toHaveProperty('close');
  });
});
