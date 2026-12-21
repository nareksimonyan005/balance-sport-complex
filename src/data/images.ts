import type { ServiceId } from '../i18n';

/**
 * Centralized image paths for Balance Sport Complex.
 * Replace these URLs/paths with real venue photos when ready.
 */
export const HERO_IMAGE = '/src/assets/images/hero_balance_gym_1797843921375.jpg';

export const SERVICE_IMAGES: Record<ServiceId, string> = {
  gym: '/src/assets/images/hero_balance_gym_1797843921375.jpg',
  pool: '/src/assets/images/service_pool_1797844048927.jpg',
  jacuzziSauna: '/src/assets/images/service_jacuzzi_sauna_1797844050695.jpg',
  groupClasses: '/src/assets/images/service_group_classes_1797844049994.jpg',
  personalTraining: '/src/assets/images/service_personal_training_1797844051535.jpg',
  massageSpa: '/src/assets/images/service_massage_spa_1797844049773.jpg',
  ladyZone: '/src/assets/images/service_lady_zone_1797844051816.jpg',
};

/**
 * Compressed decorative background photos used behind overlays in 3 sections:
 * stats strip, Davtashen coming soon, and the free trial split banner.
 */
export const SECTION_BACKGROUNDS = {
  stats: '/src/assets/images/hero_balance_gym_1797843921375.jpg',
  davtashen: '/src/assets/images/davtashen_empty_gym_1797845668925.jpg',
  trial: '/src/assets/images/service_personal_training_1797844051535.jpg',
} as const;
