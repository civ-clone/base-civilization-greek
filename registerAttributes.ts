import Greek from './Greek';
import Attribute from '@civ-clone/core-civilization/Attribute';
import { instance as attributeRegistryInstance } from '@civ-clone/core-civilization/AttributeRegistry';

Object.entries({
  people: 'Greek',
  nation: 'Greece',
  colors: ['#7EC8F0', '#0D3B8C'],
}).forEach(([name, value]: [string, any]): void =>
  attributeRegistryInstance.register(new Attribute(Greek, name, value))
);
