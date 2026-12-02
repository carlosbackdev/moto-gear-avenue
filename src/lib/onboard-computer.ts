export const ONBOARD_COMPUTER_SLUG = 'ordenador-bordo-kawasaki';
export const ONBOARD_COMPUTER_PATH = '/ordenador-a-bordo';

export interface CompatibleModel {
  model: string;
  years: string;
}

/** Única fuente de verdad de la compatibilidad: portada, ficha y FAQ leen de aquí. */
export const COMPATIBLE_MODELS: CompatibleModel[] = [
  { model: 'Kawasaki ER-6n', years: 'Todos los años (2006-2016)' },
  { model: 'Kawasaki ER-6f', years: 'Todos los años (2006-2016)' },
  { model: 'Kawasaki Ninja 650R', years: 'Modelos 2006-2011' },
  { model: 'Kawasaki Versys 650', years: 'Modelos 2007-2014' },
  { model: 'Kawasaki Z750', years: 'Modelos 2005-2012' },
  { model: 'Kawasaki Z750R', years: 'Modelos 2011-2012' },
  { model: 'Kawasaki Z800', years: 'Modelos 2013-2016' },
  { model: 'Kawasaki ZX-6R', years: 'Modelos 2003-2008' },
];

/** "ER-6n, ER-6f, … y ZX-6R" para textos y FAQ. */
export const COMPATIBLE_MODELS_TEXT = (() => {
  const names = COMPATIBLE_MODELS.map((item) => item.model.replace('Kawasaki ', ''));
  return `${names.slice(0, -1).join(', ')} y ${names[names.length - 1]}`;
})();
