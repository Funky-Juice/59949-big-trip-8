import {DATA} from './data';

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;
const now = Date.now();

const picture = (id, description) => ({
  src: `https://picsum.photos/id/${id}/300/200`,
  description,
});

const offer = (name, price) => ({name, price});

const offerSets = {
  'taxi': [offer(`Order Uber`, 20), offer(`Upgrade to business`, 45)],
  'bus': [offer(`Choose seats`, 5), offer(`Add luggage`, 15)],
  'train': [offer(`Travel by train`, 40), offer(`Add meal`, 15)],
  'ship': [offer(`Choose cabin`, 80), offer(`Add breakfast`, 20)],
  'transport': [offer(`Book a seat`, 10), offer(`Add luggage`, 12)],
  'drive': [offer(`Rent a car`, 50), offer(`Add insurance`, 30)],
  'flight': [offer(`Add luggage`, 30), offer(`Switch to comfort`, 100), offer(`Add meal`, 15)],
  'check-in': [offer(`Add breakfast`, 50), offer(`Late checkout`, 20)],
  'sightseeing': [offer(`Book tickets`, 40), offer(`Lunch in city`, 30)],
  'Restaurant': [offer(`Choose live music`, 20), offer(`Add wine`, 25)],
};

const pointOffers = (type, acceptedNames) => offerSets[type].map((item) => ({
  title: item.name,
  price: item.price,
  accepted: acceptedNames.includes(item.name),
}));

export const destinations = [
  {
    name: `Amsterdam`,
    description: `Amsterdam is a beautiful city with canals, museums and bicycles.`,
    pictures: [
      picture(1015, `Canal in Amsterdam`),
      picture(1016, `Bridge over the water`),
    ],
  },
  {
    name: `Geneva`,
    description: `Geneva is a city on the lake with a famous fountain.`,
    pictures: [
      picture(1018, `Lake Geneva`),
      picture(1019, `Mountains near Geneva`),
    ],
  },
  {
    name: `Chamonix`,
    description: `Chamonix is a resort town at the foot of Mont Blanc.`,
    pictures: [
      picture(1036, `Snowy peaks`),
      picture(1039, `Alpine valley`),
    ],
  },
  {
    name: `Paris`,
    description: `Paris is the capital of France, known for the Seine and museums.`,
    pictures: [
      picture(1011, `River in the city`),
      picture(1037, `City street`),
    ],
  },
  {
    name: `Prague`,
    description: `Prague is a city of bridges, spires and old town squares.`,
    pictures: [
      picture(1040, `Old town roofs`),
      picture(1067, `River bank`),
    ],
  },
];

const place = (name) => destinations.find((item) => item.name === name);

const point = ({id, type, destination, basePrice, from, to, isFavorite, accepted}) => ({
  'id': id,
  'type': type,
  'base_price': basePrice,
  'date_from': from,
  'date_to': to,
  'is_favorite': isFavorite,
  'offers': pointOffers(type, accepted),
  'destination': place(destination),
});

export const points = [
  point({
    id: `1`,
    type: `flight`,
    destination: `Amsterdam`,
    basePrice: 160,
    from: now - 6 * DAY,
    to: now - 6 * DAY + 5 * HOUR,
    isFavorite: true,
    accepted: [`Add luggage`],
  }),
  point({
    id: `2`,
    type: `train`,
    destination: `Geneva`,
    basePrice: 90,
    from: now - 4 * DAY,
    to: now - 4 * DAY + 8 * HOUR,
    isFavorite: false,
    accepted: [],
  }),
  point({
    id: `3`,
    type: `sightseeing`,
    destination: `Chamonix`,
    basePrice: 40,
    from: now - 2 * DAY,
    to: now - 2 * DAY + 3 * HOUR,
    isFavorite: false,
    accepted: [`Book tickets`],
  }),
  point({
    id: `4`,
    type: `check-in`,
    destination: `Paris`,
    basePrice: 220,
    from: now - 10 * HOUR,
    to: now + 14 * HOUR,
    isFavorite: true,
    accepted: [`Add breakfast`],
  }),
  point({
    id: `5`,
    type: `Restaurant`,
    destination: `Prague`,
    basePrice: 30,
    from: now - HOUR,
    to: now + 2 * HOUR,
    isFavorite: false,
    accepted: [`Add wine`],
  }),
  point({
    id: `6`,
    type: `bus`,
    destination: `Amsterdam`,
    basePrice: 50,
    from: now + 2 * DAY,
    to: now + 2 * DAY + 6 * HOUR,
    isFavorite: false,
    accepted: [],
  }),
  point({
    id: `7`,
    type: `ship`,
    destination: `Geneva`,
    basePrice: 180,
    from: now + 5 * DAY,
    to: now + 5 * DAY + 30 * HOUR,
    isFavorite: true,
    accepted: [`Choose cabin`],
  }),
  point({
    id: `8`,
    type: `drive`,
    destination: `Paris`,
    basePrice: 70,
    from: now + 8 * DAY,
    to: now + 8 * DAY + 4 * HOUR,
    isFavorite: false,
    accepted: [`Rent a car`],
  }),
];

export const offers = Object.keys(DATA.ICONS).map((type) => ({
  type,
  offers: offerSets[type],
}));
