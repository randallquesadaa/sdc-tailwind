import Button from './button.twig';

export default {
  title: 'Atoms/Button',
  tags: ['autodocs'],
  render: (args) => Button(args),
  argTypes: {
    label: { control: 'text' },
    url: { control: 'text' },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: { control: 'boolean' },
  },
};

export const Primary = {
  args: { label: 'Button', variant: 'primary', size: 'md' },
};

export const Secondary = {
  args: { label: 'Button', variant: 'secondary', size: 'md' },
};

export const Outline = {
  args: { label: 'Button', variant: 'outline', size: 'md' },
};

export const Ghost = {
  args: { label: 'Button', variant: 'ghost', size: 'md' },
};

export const Small = {
  args: { label: 'Button', variant: 'primary', size: 'sm' },
};

export const Large = {
  args: { label: 'Button', variant: 'primary', size: 'lg' },
};

export const AsLink = {
  args: { label: 'Go to page', url: '#', variant: 'primary', size: 'md' },
};

export const Disabled = {
  args: { label: 'Button', variant: 'primary', size: 'md', disabled: true },
};
