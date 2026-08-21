import { z } from 'zod';

// Regex pour le numéro de téléphone mauritanien (+222 suivi de 8 chiffres, commençant par 2, 3 ou 4)
const MAURITANIAN_PHONE_REGEX = /^(?:\+222|00222|222)?[234]\d{7}$/;

export const livreurFormSchema = z.object({
  nom: z
    .string()
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(50, 'Le nom ne peut pas dépasser 50 caractères')
    .trim(),
  prenom: z
    .string()
    .min(2, 'Le prénom doit contenir au moins 2 caractères')
    .max(50, 'Le prénom ne peut pas dépasser 50 caractères')
    .trim(),
  telephone_whatsapp: z
    .string()
    .trim()
    .transform((val) => val.replace(/\s+/g, ''))
    .refine(
      (val) => MAURITANIAN_PHONE_REGEX.test(val),
      'Numéro invalide. Format mauritanien requis (+222 suivi de 8 chiffres, ex: +222 46 12 34 56)'
    ),
  quartier_residence: z.enum(
    [
      'tevragh-zeina',
      'arafat',
      'sebkha',
      'ksar',
      'toujounine',
      'dar-naim',
      'el-mina',
      'riyad',
      'teyarett',
      'soukouk-plage',
    ],
    {
      errorMap: () => ({ message: 'Veuillez sélectionner un quartier valide à Nouakchott' }),
    }
  ),
  a_une_moto: z.boolean({
    required_error: 'Veuillez préciser si vous disposez d’une moto',
  }),
  disponibilites: z
    .array(z.enum(['morning', 'evening', 'night', 'weekend']))
    .min(1, 'Veuillez cocher au moins une disponibilité dans la semaine'),
  type_document: z.enum(['nin', 'passeport'], {
    errorMap: () => ({ message: 'Type de document requis (NIN ou Passeport)' }),
  }),
  numero_document: z
    .string()
    .min(6, 'Le numéro de document doit comporter au moins 6 caractères')
    .max(20, 'Le numéro de document est trop long')
    .trim(),
  referent1_nom: z
    .string()
    .min(3, 'Le nom complet du premier référent est obligatoire')
    .max(80)
    .trim(),
  referent1_tel: z
    .string()
    .trim()
    .transform((val) => val.replace(/\s+/g, ''))
    .refine(
      (val) => MAURITANIAN_PHONE_REGEX.test(val),
      'Numéro du référent 1 invalide (ex: +222 46 12 34 56)'
    ),
  referent2_nom: z
    .string()
    .min(3, 'Le nom complet du deuxième référent est obligatoire')
    .max(80)
    .trim(),
  referent2_tel: z
    .string()
    .trim()
    .transform((val) => val.replace(/\s+/g, ''))
    .refine(
      (val) => MAURITANIAN_PHONE_REGEX.test(val),
      'Numéro du référent 2 invalide (ex: +222 46 12 34 56)'
    ),
  consentement_loi_2017_020: z.literal(true, {
    errorMap: () => ({
      message: 'Vous devez accepter le traitement de vos données selon la loi mauritanienne n° 2017-020',
    }),
  }),
  turnstile_token: z.string().min(1, 'Vérification anti-robot requise'),
  langue_preferee: z.enum(['fr', 'ar', 'en']).default('fr'),
});

export type LivreurFormData = z.infer<typeof livreurFormSchema>;
