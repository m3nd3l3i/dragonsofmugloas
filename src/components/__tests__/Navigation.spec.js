import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Navigation from '../Navigation.vue';

describe('Navigation', () => {
  it('renders all navigation buttons', () => {
    const wrapper = mount(Navigation);
    const buttons = wrapper.findAll('button');
    expect(buttons.length).toBe(5);
    expect(wrapper.text()).toContain('Tasks');
    expect(wrapper.text()).toContain('Shop');
    expect(wrapper.text()).toContain('Reputation');
    expect(wrapper.text()).toContain('Leave');
  });

  it('disables buttons when loading is true', () => {
    const wrapper = mount(Navigation, {
      props: { loading: true }
    });
    const buttons = wrapper.findAll('button');
    buttons.forEach(button => {
      if (button.text().includes('Help')) {
        expect(button.element.disabled).toBe(false);
      } else {
        expect(button.element.disabled).toBe(true);
      }
    });
  });

  it('disables buttons when isGameOver is true', () => {
    const wrapper = mount(Navigation, {
      props: { isGameOver: true }
    });
    const buttons = wrapper.findAll('button');
    buttons.forEach(button => {
      if (button.text().includes('Help')) {
        expect(button.element.disabled).toBe(false);
      } else {
        expect(button.element.disabled).toBe(true);
      }
    });
  });

  it('emits correct events on click', async () => {
    const wrapper = mount(Navigation);
    const buttons = wrapper.findAll('button');

    await buttons[0].trigger('click');
    expect(wrapper.emitted()).toHaveProperty('get-messages');

    await buttons[1].trigger('click');
    expect(wrapper.emitted()).toHaveProperty('get-shop-items');

    await buttons[2].trigger('click');
    expect(wrapper.emitted()).toHaveProperty('investigate-reputation');

    await buttons[3].trigger('click');
    expect(wrapper.emitted()).toHaveProperty('leave-game');
  });

  it('enables all buttons when loading and isGameOver are false', () => {
    const wrapper = mount(Navigation, {
      props: { loading: false, isGameOver: false }
    });
    const buttons = wrapper.findAll('button');
    buttons.forEach(button => {
      expect(button.element.disabled).toBe(false);
    });
  });

  it('does not emit events when buttons are disabled', async () => {
    const wrapper = mount(Navigation, {
      props: { loading: true }
    });
    const buttons = wrapper.findAll('button');

    // 'Tasks' should be disabled
    await buttons[0].trigger('click');
    expect(wrapper.emitted()).not.toHaveProperty('get-messages');

    // 'Shop' should be disabled
    await buttons[1].trigger('click');
    expect(wrapper.emitted()).not.toHaveProperty('get-shop-items');
  });
});
