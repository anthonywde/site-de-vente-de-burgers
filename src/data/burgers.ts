export interface Burger {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: 'classic' | 'signature' | 'veggie'
  ingredients: string[]
  isNew?: boolean
  isPopular?: boolean
}

export const burgers: Burger[] = [
  {
    id: '1',
    name: 'Le Classique',
    description: 'Bœuf charolais, cheddar affiné 18 mois, tomates anciennes et sauce maison',
    price: 14.50,
    image: 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'classic',
    ingredients: ['Bœuf Charolais', 'Cheddar affiné', 'Tomates anciennes', 'Mesclun', 'Sauce signature'],
    isPopular: true
  },
  {
    id: '2',
    name: 'Le Montagnard',
    description: 'Double steak, tomme de Savoie AOP, lard fumé artisanal et confit d\'oignons',
    price: 18.90,
    image: 'https://images.pexels.com/photos/3738730/pexels-photo-3738730.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'signature',
    ingredients: ['Double bœuf', 'Tomme de Savoie', 'Lard fumé', 'Oignons confits', 'Roquette'],
    isNew: true
  },
  {
    id: '3',
    name: 'Le Végétal',
    description: 'Galette de légumes du marché, houmous maison et légumes grillés de saison',
    price: 13.50,
    image: 'https://images.pexels.com/photos/6896379/pexels-photo-6896379.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'veggie',
    ingredients: ['Galette végétale', 'Avocat bio', 'Légumes grillés', 'Pousses d\'épinards', 'Houmous']
  },
  {
    id: '4',
    name: 'Le BBQ Premium',
    description: 'Black Angus mariné, cheddar fumé au bois de hêtre et sauce BBQ maison',
    price: 16.90,
    image: 'https://images.pexels.com/photos/2983098/pexels-photo-2983098.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'signature',
    ingredients: ['Black Angus', 'Cheddar fumé', 'Oignons croustillants', 'Cornichons', 'Sauce BBQ'],
    isPopular: true
  },
  {
    id: '5',
    name: 'Le Parisien',
    description: 'Bœuf français, brie de Meaux AOP et champignons de Paris sautés',
    price: 17.50,
    image: 'https://images.pexels.com/photos/5554607/pexels-photo-5554607.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'signature',
    ingredients: ['Bœuf français', 'Brie de Meaux', 'Champignons', 'Cresson', 'Moutarde de Dijon']
  },
  {
    id: '6',
    name: 'Le Méditerranéen',
    description: 'Galette de quinoa bio, légumes confits et fromage de chèvre frais',
    price: 14.90,
    image: 'https://images.pexels.com/photos/6605214/pexels-photo-6605214.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'veggie',
    ingredients: ['Quinoa bio', 'Légumes confits', 'Chèvre frais', 'Tomates séchées', 'Basilic'],
    isNew: true
  },
  {
    id: '7',
    name: 'Le Bacon Deluxe',
    description: 'Bœuf maturé, bacon fermier croustillant et emmental de cave',
    price: 16.50,
    image: 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'classic',
    ingredients: ['Bœuf maturé', 'Bacon fermier', 'Emmental de cave', 'Tomate', 'Sauce béarnaise']
  },
  {
    id: '8',
    name: 'Le Truffe',
    description: 'Wagyu japonais, crème de truffe noire du Périgord et roquette sauvage',
    price: 32.00,
    image: 'https://images.pexels.com/photos/3616956/pexels-photo-3616956.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'signature',
    ingredients: ['Wagyu A5', 'Truffe noire', 'Parmesan 24 mois', 'Roquette', 'Huile de truffe'],
    isPopular: true
  },
  {
    id: '9',
    name: 'Le Fermier',
    description: 'Poulet fermier label rouge pané aux herbes, sauce au yaourt grec',
    price: 15.50,
    image: 'https://images.pexels.com/photos/2282532/pexels-photo-2282532.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'classic',
    ingredients: ['Poulet label rouge', 'Panure aux herbes', 'Crudités', 'Tomate', 'Sauce yaourt']
  }
]
