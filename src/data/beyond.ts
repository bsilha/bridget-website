// "Beyond the Data" content. To add a photo, add an entry here.
// TODO(Phase 3): move originals into src/assets/adventures so they are resized and served from the site.

export type Adventure = {
  src: string;
  title: string;
  place: string;
  category: 'Air' | 'Water' | 'Culture' | 'Land';
};

export const adventures: Adventure[] = [
  { src: 'https://i.imgur.com/7L67Cjw.jpg', title: 'BASE jumping', place: 'Twin Falls, ID', category: 'Air' },
  { src: 'https://i.imgur.com/bsxsDxh.jpg', title: 'Skydiving', place: 'Midland, VA', category: 'Air' },
  { src: 'https://i.imgur.com/M1Jkj4d.jpg', title: 'Paragliding', place: 'La Jolla, CA', category: 'Air' },
  { src: 'https://i.imgur.com/1yXoWJG.jpg', title: 'Hot air balloon', place: 'Phoenix, AZ', category: 'Air' },
  { src: 'https://i.imgur.com/rTvaVnx.jpg', title: 'Bungee jumping', place: 'Canada', category: 'Land' },
  { src: 'https://i.imgur.com/2SW3VEh.jpg', title: 'Nile cruise', place: 'Egypt', category: 'Water' },
];

export const recipes = {
  title: 'Recipe Collection',
  description:
    'Documenting my baking experiments with the same rigor I bring to compliance work, because good data practices apply everywhere.',
  link: 'https://www.notion.so/Recipe-List-2e6358f3099780089e74ef0efff63a62?source=copy_link',
};
