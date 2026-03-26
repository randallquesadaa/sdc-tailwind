import Card from './card.twig';

export default {
  title: 'Molecules/Card',
  tags: ['autodocs'],
  render: (args) => Card(args),
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    image: { control: 'object' },
    cta: { control: 'object' },
  },
};

export const Default = {
  args: {
    title: 'Card title',
    description: 'A short description of the card content goes here.',
  },
};

export const WithImage = {
  args: {
    title: 'Card with image',
    description: 'A card that features an image at the top.',
    image: {
      src: 'https://placehold.co/600x400/e2e8f0/64748b?text=Image',
      alt: 'Placeholder image',
    },
  },
};

export const WithCTA = {
  args: {
    title: 'Card with call to action',
    description: 'This card includes a button at the bottom.',
    cta: { label: 'Learn more', url: '#' },
  },
};

export const Full = {
  args: {
    title: 'Complete card',
    description: 'A fully featured card with image and call to action.',
    image: {
      src: 'https://placehold.co/600x400/e2e8f0/64748b?text=Image',
      alt: 'Placeholder image',
    },
    cta: { label: 'Learn more', url: '#', variant: 'outline' },
  },
};
