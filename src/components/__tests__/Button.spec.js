import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Button from '../Button.vue';

describe('Button', () => {
  it('renders slot content', () => {
    const wrapper = mount(Button, {
      slots: {
        default: 'Click Me'
      }
    });
    expect(wrapper.text()).toContain('Click Me');
  });

  it('emits click event when clicked', async () => {
    const wrapper = mount(Button);
    await wrapper.trigger('click');
    expect(wrapper.emitted()).toHaveProperty('click');
  });

  it('is disabled when disabled prop is true', () => {
    const wrapper = mount(Button, {
      props: {
        disabled: true
      }
    });
    const button = wrapper.find('button');
    expect(button.element.disabled).toBe(true);
  });

  it('applies variant classes correctly', () => {
    const wrapper = mount(Button, {
      props: {
        variant: 'destructive'
      }
    });
    expect(wrapper.classes()).toContain('button-destructive');
  });
});
