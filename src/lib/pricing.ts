/**
 * Tarification des courses et quartiers de Nouakchott
 * Grille tarifaire exacte mise à jour :
 * - Standard : entre 80 et 150 MRU (Délai : < 1 heure)
 * - Express : entre 180 et 230 MRU (Délai : < 30 minutes)
 * - Gros Colis & Volume : entre 500 et 1400 MRU (Selon poids et volume)
 */

export interface District {
  id: string;
  name: {
    fr: string;
    ar: string;
    en: string;
  };
  zone: 'centre' | 'sud' | 'nord' | 'est' | 'ouest';
  popularPlaces: {
    fr: string;
    ar: string;
    en: string;
  };
}

export const DISTRICTS: District[] = [
  {
    id: 'tevragh-zeina',
    name: {
      fr: 'Tevragh Zeina',
      ar: 'تفرغ زينة',
      en: 'Tevragh Zeina'
    },
    zone: 'centre',
    popularPlaces: {
      fr: 'Ambassades, Centre-ville, Las Palmas, Ilot C',
      ar: 'حي السفارات، وسط المدينة، لاس بالماس، إيلوت C',
      en: 'Embassies, Downtown, Las Palmas, Ilot C'
    }
  },
  {
    id: 'ksar',
    name: {
      fr: 'Ksar',
      ar: 'لكصر',
      en: 'Ksar'
    },
    zone: 'centre',
    popularPlaces: {
      fr: 'Marché Capitale, Socogim, Hôpital National',
      ar: 'سوق العاصمة، سوكوجيم، المستشفى الوطني',
      en: 'Capital Market, Socogim, National Hospital'
    }
  },
  {
    id: 'sebkha',
    name: {
      fr: 'Sebkha',
      ar: 'السبخة',
      en: 'Sebkha'
    },
    zone: 'ouest',
    popularPlaces: {
      fr: 'Marché Cinquième, Basse Medina',
      ar: 'سوق الخامسة، المدينة السفلى',
      en: 'Fifth Market, Lower Medina'
    }
  },
  {
    id: 'el-mina',
    name: {
      fr: 'El Mina',
      ar: 'الميناء',
      en: 'El Mina'
    },
    zone: 'ouest',
    popularPlaces: {
      fr: 'Marché Sixième, Carrefour Madrid Sud, Port',
      ar: 'سوق السادسة، كارفور مدريد جنوب، الميناء',
      en: 'Sixth Market, South Madrid Crossroads, Port'
    }
  },
  {
    id: 'arafat',
    name: {
      fr: 'Arafat',
      ar: 'عرفات',
      en: 'Arafat'
    },
    zone: 'sud',
    popularPlaces: {
      fr: 'Poteau 6, Carrefour Bilal, Clinique Chifaa',
      ar: 'العمود 6، كارفور بلال، عيادة الشفاء',
      en: 'Poteau 6, Bilal Junction, Chifaa Clinic'
    }
  },
  {
    id: 'riyad',
    name: {
      fr: 'Riyad',
      ar: 'الرياض',
      en: 'Riyad'
    },
    zone: 'sud',
    popularPlaces: {
      fr: 'PK 7 à PK 12, Carrefour Bamako',
      ar: 'الكيلومتر 7 إلى 12، كارفور باماكو',
      en: 'PK 7 to PK 12, Bamako Junction'
    }
  },
  {
    id: 'toujounine',
    name: {
      fr: 'Toujounine',
      ar: 'توجنين',
      en: 'Toujounine'
    },
    zone: 'est',
    popularPlaces: {
      fr: 'Mellah, Carrefour Mellah, Extension Nord-Est',
      ar: 'الملح، كارفور الملح، التوسعة الشمالية الشرقية',
      en: 'Mellah, Mellah Junction, Northeast Extension'
    }
  },
  {
    id: 'dar-naim',
    name: {
      fr: 'Dar Naim',
      ar: 'دار النعيم',
      en: 'Dar Naim'
    },
    zone: 'nord',
    popularPlaces: {
      fr: 'Hôpital Cheikh Zayed, Tensweilim, Virage',
      ar: 'مستشفى الشيخ زايد، تنسويلم، فيراج',
      en: 'Cheikh Zayed Hospital, Tensweilim'
    }
  },
  {
    id: 'teyarett',
    name: {
      fr: 'Teyarett',
      ar: 'تيارت',
      en: 'Teyarett'
    },
    zone: 'nord',
    popularPlaces: {
      fr: 'Marché Teyarett, Dar El Barka, Cité Smar',
      ar: 'سوق تيارت، دار البركة، سيتيه اسمار',
      en: 'Teyarett Market, Dar El Barka'
    }
  },
  {
    id: 'soukouk-plage',
    name: {
      fr: 'Soukouk / Cité Plage',
      ar: 'الصكوك / شاطئ الصيادين',
      en: 'Soukouk / Beach Area'
    },
    zone: 'centre',
    popularPlaces: {
      fr: 'Zone Résidentielle Soukouk, Université, Route Nouadhibou',
      ar: 'المنطقة السكنية الصكوك، الجامعة، طريق انواذيبو',
      en: 'Soukouk Residential Area, University, Nouadhibou Road'
    }
  }
];

export type DeliveryTier = 'standard' | 'express' | 'heavy';

export interface PricingPlan {
  id: DeliveryTier;
  minPriceMRU: number;
  maxPriceMRU: number;
  maxWeightKg: number;
  deliveryTime: {
    fr: string;
    ar: string;
    en: string;
  };
  description: {
    fr: string;
    ar: string;
    en: string;
  };
}

export const PRICING_PLANS: Record<DeliveryTier, PricingPlan> = {
  standard: {
    id: 'standard',
    minPriceMRU: 80,
    maxPriceMRU: 150,
    maxWeightKg: 5,
    deliveryTime: {
      fr: 'Moins de 1 heure',
      ar: 'أقل من ساعة واحدة',
      en: 'Under 1 hour'
    },
    description: {
      fr: 'Livraison économique et rapide pour vos petits colis et documents quotidiens.',
      ar: 'توصيل اقتصادي وسريع للطرود الصغيرة والوثائق اليومية.',
      en: 'Fast and cost-effective delivery for daily parcels and documents.'
    }
  },
  express: {
    id: 'express',
    minPriceMRU: 180,
    maxPriceMRU: 230,
    maxWeightKg: 7,
    deliveryTime: {
      fr: 'Moins de 30 à 45 minutes',
      ar: 'خلال 30 إلى 45 دقيقة',
      en: 'Within 30 to 45 minutes'
    },
    description: {
      fr: 'Coursier dédié immédiatement attribué, trajet direct sans arrêt intermédiaire.',
      ar: 'تخصيص فوري لمندوب مباشر مع مسار سريع دون أي توقف جانبي.',
      en: 'Dedicated courier dispatched immediately with non-stop direct route.'
    }
  },
  heavy: {
    id: 'heavy',
    minPriceMRU: 500,
    maxPriceMRU: 1400,
    maxWeightKg: 50,
    deliveryTime: {
      fr: 'Sous 1 à 2 heures',
      ar: 'خلال ساعة إلى ساعتين',
      en: 'Within 1 to 2 hours'
    },
    description: {
      fr: 'Pour colis lourds (10 à 50 kg) ou volumineux nécessitant manutention renforcée.',
      ar: 'للطرود الثقيلة (10 إلى 50 كلغ) أو كبيرة الحجم مع عناية ومساعدة في التحميل.',
      en: 'For bulky or heavy shipments (10 to 50 kg) requiring reinforced handling.'
    }
  }
};

// Matrice de distance entre zones de Nouakchott
// 0: même zone, 1: adjacente, 2: moyenne, 3: longue distance
const ZONE_DISTANCE_MATRIX: Record<string, Record<string, number>> = {
  centre: { centre: 0, ouest: 1, nord: 1, sud: 2, est: 2 },
  ouest: { centre: 1, ouest: 0, sud: 1, nord: 2, est: 3 },
  sud: { centre: 2, ouest: 1, sud: 0, est: 2, nord: 3 },
  nord: { centre: 1, ouest: 2, sud: 3, nord: 0, est: 1 },
  est: { centre: 2, ouest: 3, sud: 2, nord: 1, est: 0 },
};

/**
 * Calculateur dynamique et précis de tarif
 */
export function calculateDeliveryFee(
  departureDistrictId: string,
  arrivalDistrictId: string,
  tier: DeliveryTier = 'standard',
  heavyWeightKg: number = 15
): {
  totalPrice: number;
  minPrice: number;
  maxPrice: number;
  tier: DeliveryTier;
  tierInfo: PricingPlan;
  estimatedMinutes: number;
  distanceCategory: 'proche' | 'moyen' | 'eloigne';
} {
  const dep = DISTRICTS.find((d) => d.id === departureDistrictId) || DISTRICTS[0];
  const arr = DISTRICTS.find((d) => d.id === arrivalDistrictId) || DISTRICTS[1];

  const isSameDistrict = dep.id === arr.id;
  const zoneDist = ZONE_DISTANCE_MATRIX[dep.zone]?.[arr.zone] ?? 1;

  let calculatedPrice = 80;
  let estimatedMinutes = 35;
  let distanceCategory: 'proche' | 'moyen' | 'eloigne' = 'proche';

  if (isSameDistrict) {
    distanceCategory = 'proche';
    estimatedMinutes = 25;
  } else if (zoneDist <= 1) {
    distanceCategory = 'proche';
    estimatedMinutes = 35;
  } else if (zoneDist === 2) {
    distanceCategory = 'moyen';
    estimatedMinutes = 45;
  } else {
    distanceCategory = 'eloigne';
    estimatedMinutes = 55;
  }

  // 1. STANDARD : Entre 80 et 150 MRU
  if (tier === 'standard') {
    if (isSameDistrict) {
      calculatedPrice = 80;
    } else if (zoneDist === 1) {
      calculatedPrice = 100;
    } else if (zoneDist === 2) {
      calculatedPrice = 120;
    } else {
      calculatedPrice = 150;
    }
  }

  // 2. EXPRESS : Entre 180 et 230 MRU
  else if (tier === 'express') {
    estimatedMinutes = Math.round(estimatedMinutes * 0.6);
    if (isSameDistrict || zoneDist <= 1) {
      calculatedPrice = 180;
    } else if (zoneDist === 2) {
      calculatedPrice = 200;
    } else {
      calculatedPrice = 230;
    }
  }

  // 3. GROS COLIS & VOLUME : Entre 500 et 1400 MRU
  else if (tier === 'heavy') {
    // Calcul selon le poids et la distance
    const weightFactor = Math.min(Math.max(heavyWeightKg, 10), 50);
    const baseHeavy = 500 + Math.round(((weightFactor - 10) / 40) * 600); // 500 à 1100
    const distanceBonus = zoneDist * 100; // 0 à 300
    calculatedPrice = Math.min(1400, Math.max(500, baseHeavy + distanceBonus));
  }

  return {
    totalPrice: calculatedPrice,
    minPrice: PRICING_PLANS[tier].minPriceMRU,
    maxPrice: PRICING_PLANS[tier].maxPriceMRU,
    tier,
    tierInfo: PRICING_PLANS[tier],
    estimatedMinutes,
    distanceCategory,
  };
}
