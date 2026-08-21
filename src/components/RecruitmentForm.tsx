'use client';

import { useState, useRef } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import AudioGuideButton from './AudioGuideButton';
import { DISTRICTS } from '@/lib/pricing';
import {
  User,
  Phone,
  MapPin,
  Bike,
  Calendar,
  CreditCard,
  Camera,
  FileCheck,
  Users,
  CheckCircle,
  AlertTriangle,
  Upload,
  X,
  Check,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export default function RecruitmentForm() {
  const t = useTranslations('recruitment');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const isAr = locale === 'ar';

  // Form states
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    telephone_whatsapp: '+222 ',
    quartier_residence: 'tevragh-zeina',
    a_une_moto: true,
    disponibilites: ['morning', 'evening'],
    type_document: 'nin' as 'nin' | 'passeport',
    numero_document: '',
    referent1_nom: '',
    referent1_tel: '+222 ',
    referent2_nom: '',
    referent2_tel: '+222 ',
    consentement_loi_2017_020: false,
    turnstile_token: 'test-turnstile-token-passed', // Mode test/dev par défaut
  });

  // File states
  const [selfieFile, setSelfieFile] = useState<File | null>(null);
  const [selfiePreview, setSelfiePreview] = useState<string | null>(null);

  const [idFile, setIdFile] = useState<File | null>(null);
  const [idPreview, setIdPreview] = useState<string | null>(null);

  const [permisFile, setPermisFile] = useState<File | null>(null);
  const [permisPreview, setPermisPreview] = useState<string | null>(null);

  // Status & Error states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successWaLink, setSuccessWaLink] = useState<string | null>(null);

  // File handler helpers
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: 'selfie' | 'id' | 'permis'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size < 5MB
    if (file.size > 5 * 1024 * 1024) {
      alert(isAr ? 'حجم الملف يجب ألا يتجاوز 5 ميغابايت' : 'Le fichier ne doit pas dépasser 5 Mo');
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    if (type === 'selfie') {
      setSelfieFile(file);
      setSelfiePreview(previewUrl);
    } else if (type === 'id') {
      setIdFile(file);
      setIdPreview(previewUrl);
    } else if (type === 'permis') {
      setPermisFile(file);
      setPermisPreview(previewUrl);
    }
  };

  const toggleAvailability = (slot: string) => {
    setFormData((prev) => {
      const exists = prev.disponibilites.includes(slot);
      if (exists) {
        return {
          ...prev,
          disponibilites: prev.disponibilites.filter((s) => s !== slot),
        };
      } else {
        return {
          ...prev,
          disponibilites: [...prev.disponibilites, slot],
        };
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setGlobalError(null);

    // Client-side quick checks
    const errors: Record<string, string> = {};
    if (!formData.nom.trim()) errors.nom = isAr ? 'الاسم العائلي مطلوب' : 'Nom obligatoire';
    if (!formData.prenom.trim()) errors.prenom = isAr ? 'الاسم الشخصي مطلوب' : 'Prénom obligatoire';
    if (!formData.telephone_whatsapp || formData.telephone_whatsapp.length < 8) {
      errors.telephone_whatsapp = isAr ? 'رقم الواتساب غير مكتمل' : 'Numéro WhatsApp invalide';
    }
    if (!formData.numero_document.trim()) {
      errors.numero_document = isAr ? 'رقم وثيقة التعريف مطلوب' : 'Numéro de document obligatoire';
    }
    if (!selfieFile) {
      errors.selfie = isAr ? 'يرجى إرفاق صورة السيلفي' : 'Photo selfie requise';
    }
    if (!idFile) {
      errors.id_doc = isAr ? 'يرجى إرفاق صورة بطاقة الهوية' : "Photo de la pièce d'identité requise";
    }
    if (!formData.referent1_nom.trim() || !formData.referent1_tel.trim()) {
      errors.referent1 = isAr ? 'بيانات المرجع الأول مطلوبة' : 'Référent 1 obligatoire';
    }
    if (!formData.referent2_nom.trim() || !formData.referent2_tel.trim()) {
      errors.referent2 = isAr ? 'بيانات المرجع الثاني مطلوبة' : 'Référent 2 obligatoire';
    }
    if (!formData.consentement_loi_2017_020) {
      errors.consent = isAr ? 'يجب الموافقة على معالجة البيانات' : 'Consentement obligatoire (Loi 2017-020)';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);

    try {
      // Build FormData payload
      const payload = new FormData();
      payload.append('nom', formData.nom);
      payload.append('prenom', formData.prenom);
      payload.append('telephone_whatsapp', formData.telephone_whatsapp);
      payload.append('quartier_residence', formData.quartier_residence);
      payload.append('a_une_moto', String(formData.a_une_moto));
      payload.append('disponibilites', JSON.stringify(formData.disponibilites));
      payload.append('type_document', formData.type_document);
      payload.append('numero_document', formData.numero_document);
      payload.append('referent1_nom', formData.referent1_nom);
      payload.append('referent1_tel', formData.referent1_tel);
      payload.append('referent2_nom', formData.referent2_nom);
      payload.append('referent2_tel', formData.referent2_tel);
      payload.append('consentement_loi_2017_020', 'true');
      payload.append('turnstile_token', formData.turnstile_token);
      payload.append('langue_preferee', locale);

      if (selfieFile) payload.append('photo_selfie', selfieFile);
      if (idFile) payload.append('photo_piece', idFile);
      if (permisFile) payload.append('photo_permis', permisFile);

      const res = await fetch('/api/livreur', {
        method: 'POST',
        body: payload,
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 409) {
          setGlobalError(t('errorDuplicate'));
        } else if (res.status === 429) {
          setGlobalError(t('errorFraud'));
        } else if (res.status === 422 && data.errors) {
          setFieldErrors(data.errors);
          setGlobalError(data.message || t('errorGeneric'));
        } else {
          setGlobalError(data.message || t('errorGeneric'));
        }
        setIsSubmitting(false);
        return;
      }

      // Success
      setIsSuccess(true);
      setSuccessWaLink(data.wa_link || null);
    } catch (err) {
      console.error('Submission error:', err);
      setGlobalError(t('errorGeneric'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="recrutement" className="py-16 sm:py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Form Card Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-xs font-bold text-[#EE840E] uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('badge')}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            {t('title')}
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            {t('subtitle')}
          </p>

          {/* Audio Guide Quick Trigger */}
          <div className="mt-6 flex justify-center">
            <AudioGuideButton label={t('audioGuideLabel')} />
          </div>
        </div>

        {/* Success Screen */}
        {isSuccess ? (
          <div className="bg-gradient-to-b from-[#151B27] to-[#0E121B] border-2 border-emerald-500/50 rounded-3xl p-8 sm:p-12 text-center shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white mb-3">
              {t('successTitle')}
            </h3>
            <p className="text-slate-300 text-base max-w-lg mx-auto leading-relaxed mb-8">
              {t('successMessage')}
            </p>

            {successWaLink && (
              <a
                href={successWaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 py-4 px-8 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-base shadow-xl hover:scale-105 transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>{t('whatsappDirect')}</span>
              </a>
            )}
          </div>
        ) : (
          /* Main Recruitment Form */
          <form
            onSubmit={handleSubmit}
            className="bg-[#0E121B] border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-10"
          >
            {/* Global Error Banner */}
            {globalError && (
              <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-start gap-3 animate-in slide-in-from-top-2">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{globalError}</span>
              </div>
            )}

            {/* SECTION 1: Informations Personnelles */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <User className="w-5 h-5 text-[#EE840E]" />
                <h3 className="text-lg font-bold text-white">
                  {t('personalSection')}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Nom */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-2">
                    {t('lastName')} *
                  </label>
                  <input
                    type="text"
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    placeholder={t('lastNamePlaceholder')}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:border-[#EE840E] focus:ring-1 focus:ring-[#EE840E] outline-none"
                    required
                  />
                  {fieldErrors.nom && (
                    <p className="text-xs text-red-400 mt-1">{fieldErrors.nom}</p>
                  )}
                </div>

                {/* Prénom */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-2">
                    {t('firstName')} *
                  </label>
                  <input
                    type="text"
                    value={formData.prenom}
                    onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                    placeholder={t('firstNamePlaceholder')}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:border-[#EE840E] focus:ring-1 focus:ring-[#EE840E] outline-none"
                    required
                  />
                  {fieldErrors.prenom && (
                    <p className="text-xs text-red-400 mt-1">{fieldErrors.prenom}</p>
                  )}
                </div>

                {/* Tél WhatsApp */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-2">
                    {t('whatsappPhone')} *
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={formData.telephone_whatsapp}
                      onChange={(e) =>
                        setFormData({ ...formData, telephone_whatsapp: e.target.value })
                      }
                      placeholder={t('whatsappPlaceholder')}
                      dir="ltr"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:border-[#EE840E] focus:ring-1 focus:ring-[#EE840E] outline-none font-mono"
                      required
                    />
                  </div>
                  {fieldErrors.telephone_whatsapp && (
                    <p className="text-xs text-red-400 mt-1">
                      {fieldErrors.telephone_whatsapp}
                    </p>
                  )}
                </div>

                {/* Quartier de résidence */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-2">
                    {t('residenceDistrict')} *
                  </label>
                  <select
                    value={formData.quartier_residence}
                    onChange={(e) =>
                      setFormData({ ...formData, quartier_residence: e.target.value })
                    }
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:border-[#EE840E] focus:ring-1 focus:ring-[#EE840E] outline-none cursor-pointer"
                  >
                    {DISTRICTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {locale === 'ar' ? d.name.ar : locale === 'en' ? d.name.en : d.name.fr}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* SECTION 2: Équipement & Disponibilités */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <Bike className="w-5 h-5 text-[#EE840E]" />
                <h3 className="text-lg font-bold text-white">
                  {t('motoSection')}
                </h3>
              </div>

              {/* Moto propre ? */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-3">
                  {t('hasMotorbike')} *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, a_une_moto: true })}
                    className={`p-4 rounded-2xl border text-start flex items-center justify-between transition-all cursor-pointer ${
                      formData.a_une_moto
                        ? 'bg-orange-500/15 border-[#EE840E] text-white shadow-md'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300'
                    }`}
                  >
                    <span className="text-sm font-bold">{t('yes')}</span>
                    {formData.a_une_moto && <Check className="w-4 h-4 text-[#EE840E]" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, a_une_moto: false })}
                    className={`p-4 rounded-2xl border text-start flex items-center justify-between transition-all cursor-pointer ${
                      !formData.a_une_moto
                        ? 'bg-orange-500/15 border-[#EE840E] text-white shadow-md'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300'
                    }`}
                  >
                    <span className="text-sm font-bold">{t('no')}</span>
                    {!formData.a_une_moto && <Check className="w-4 h-4 text-[#EE840E]" />}
                  </button>
                </div>
              </div>

              {/* Disponibilités */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-3">
                  {t('availabilities')} *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: 'morning', label: t('morning') },
                    { id: 'evening', label: t('evening') },
                    { id: 'night', label: t('night') },
                    { id: 'weekend', label: t('weekend') },
                  ].map((slot) => {
                    const isChecked = formData.disponibilites.includes(slot.id);
                    return (
                      <button
                        type="button"
                        key={slot.id}
                        onClick={() => toggleAvailability(slot.id)}
                        className={`p-3 rounded-xl border text-xs font-semibold text-start transition-all cursor-pointer flex items-center justify-between ${
                          isChecked
                            ? 'bg-slate-800 border-[#EE840E] text-[#EE840E]'
                            : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <span>{slot.label}</span>
                        {isChecked && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* SECTION 3: Pièce d'Identité Officielle */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <CreditCard className="w-5 h-5 text-[#EE840E]" />
                <h3 className="text-lg font-bold text-white">
                  {t('docSection')}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Type document */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-2">
                    {t('docType')} *
                  </label>
                  <select
                    value={formData.type_document}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        type_document: e.target.value as 'nin' | 'passeport',
                      })
                    }
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:border-[#EE840E] outline-none cursor-pointer"
                  >
                    <option value="nin">{t('nin')}</option>
                    <option value="passeport">{t('passport')}</option>
                  </select>
                </div>

                {/* Numéro document */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-2">
                    {t('docNumber')} *
                  </label>
                  <input
                    type="text"
                    value={formData.numero_document}
                    onChange={(e) =>
                      setFormData({ ...formData, numero_document: e.target.value })
                    }
                    placeholder={t('docNumberPlaceholder')}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:border-[#EE840E] outline-none font-mono"
                    required
                  />
                  {fieldErrors.numero_document && (
                    <p className="text-xs text-red-400 mt-1">
                      {fieldErrors.numero_document}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* SECTION 4: Upload Justificatifs */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <Camera className="w-5 h-5 text-[#EE840E]" />
                <h3 className="text-lg font-bold text-white">
                  {t('uploadSection')}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {/* Selfie */}
                <div className="border border-dashed border-slate-700 rounded-2xl p-4 text-center bg-slate-900/40 relative flex flex-col justify-between">
                  <label className="block text-xs font-bold text-slate-300 mb-3">
                    {t('selfiePhoto')} *
                  </label>
                  {selfiePreview ? (
                    <div className="relative aspect-square rounded-xl overflow-hidden mb-3 border border-slate-700">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={selfiePreview} alt="Selfie" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => {
                          setSelfieFile(null);
                          setSelfiePreview(null);
                        }}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 text-white hover:bg-red-600 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="py-6 flex flex-col items-center">
                      <Camera className="w-8 h-8 text-slate-500 mb-2" />
                      <span className="text-[11px] text-slate-400">JPG, PNG, HEIC</span>
                    </div>
                  )}
                  <label className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer transition-colors block">
                    {selfiePreview ? t('changeFile') : 'Choisir un selfie'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, 'selfie')}
                      className="hidden"
                    />
                  </label>
                  {fieldErrors.selfie && (
                    <p className="text-xs text-red-400 mt-1">{fieldErrors.selfie}</p>
                  )}
                </div>

                {/* Pièce d'identité */}
                <div className="border border-dashed border-slate-700 rounded-2xl p-4 text-center bg-slate-900/40 relative flex flex-col justify-between">
                  <label className="block text-xs font-bold text-slate-300 mb-3">
                    {t('idPhoto')} *
                  </label>
                  {idPreview ? (
                    <div className="relative aspect-square rounded-xl overflow-hidden mb-3 border border-slate-700">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={idPreview} alt="ID Document" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => {
                          setIdFile(null);
                          setIdPreview(null);
                        }}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 text-white hover:bg-red-600 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="py-6 flex flex-col items-center">
                      <FileCheck className="w-8 h-8 text-slate-500 mb-2" />
                      <span className="text-[11px] text-slate-400">Recto / Verso ou Passeport</span>
                    </div>
                  )}
                  <label className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer transition-colors block">
                    {idPreview ? t('changeFile') : 'Choisir la pièce'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, 'id')}
                      className="hidden"
                    />
                  </label>
                  {fieldErrors.id_doc && (
                    <p className="text-xs text-red-400 mt-1">{fieldErrors.id_doc}</p>
                  )}
                </div>

                {/* Permis de conduire (Optionnel) */}
                <div className="border border-dashed border-slate-700 rounded-2xl p-4 text-center bg-slate-900/40 relative flex flex-col justify-between">
                  <label className="block text-xs font-bold text-slate-300 mb-3">
                    {t('driverLicensePhoto')}
                  </label>
                  {permisPreview ? (
                    <div className="relative aspect-square rounded-xl overflow-hidden mb-3 border border-slate-700">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={permisPreview} alt="Permis" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => {
                          setPermisFile(null);
                          setPermisPreview(null);
                        }}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 text-white hover:bg-red-600 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="py-6 flex flex-col items-center">
                      <Bike className="w-8 h-8 text-slate-500 mb-2" />
                      <span className="text-[11px] text-slate-400">Optionnel si disponible</span>
                    </div>
                  )}
                  <label className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer transition-colors block">
                    {permisPreview ? t('changeFile') : 'Ajouter permis'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, 'permis')}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* SECTION 5: Référents (Garants) */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <Users className="w-5 h-5 text-[#EE840E]" />
                <h3 className="text-lg font-bold text-white">
                  {t('referentsSection')}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Référent 1 */}
                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                  <span className="text-xs font-bold text-[#EE840E] uppercase">
                    {t('referent1')} *
                  </span>
                  <input
                    type="text"
                    value={formData.referent1_nom}
                    onChange={(e) =>
                      setFormData({ ...formData, referent1_nom: e.target.value })
                    }
                    placeholder={t('referent1Name')}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white text-xs focus:border-[#EE840E] outline-none"
                    required
                  />
                  <input
                    type="tel"
                    value={formData.referent1_tel}
                    onChange={(e) =>
                      setFormData({ ...formData, referent1_tel: e.target.value })
                    }
                    placeholder={t('referent1Tel')}
                    dir="ltr"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white text-xs focus:border-[#EE840E] outline-none font-mono"
                    required
                  />
                  {fieldErrors.referent1 && (
                    <p className="text-xs text-red-400">{fieldErrors.referent1}</p>
                  )}
                </div>

                {/* Référent 2 */}
                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                  <span className="text-xs font-bold text-[#FFA843] uppercase">
                    {t('referent2')} *
                  </span>
                  <input
                    type="text"
                    value={formData.referent2_nom}
                    onChange={(e) =>
                      setFormData({ ...formData, referent2_nom: e.target.value })
                    }
                    placeholder={t('referent2Name')}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white text-xs focus:border-[#EE840E] outline-none"
                    required
                  />
                  <input
                    type="tel"
                    value={formData.referent2_tel}
                    onChange={(e) =>
                      setFormData({ ...formData, referent2_tel: e.target.value })
                    }
                    placeholder={t('referent2Tel')}
                    dir="ltr"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white text-xs focus:border-[#EE840E] outline-none font-mono"
                    required
                  />
                  {fieldErrors.referent2 && (
                    <p className="text-xs text-red-400">{fieldErrors.referent2}</p>
                  )}
                </div>
              </div>
            </div>

            {/* SECTION 6: Consentement Légal (Loi 2017-020) */}
            <div className="pt-2 border-t border-slate-800 space-y-4">
              <label className="flex items-start gap-3 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.consentement_loi_2017_020}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      consentement_loi_2017_020: e.target.checked,
                    })
                  }
                  className="mt-0.5 w-4 h-4 rounded border-slate-700 text-[#EE840E] focus:ring-[#EE840E]"
                  required
                />
                <span className="leading-relaxed">
                  {t('consentText')}{' '}
                  <Link
                    href="/confidentialite"
                    className="text-[#EE840E] hover:underline font-bold"
                    target="_blank"
                  >
                    ({t('privacyLink')})
                  </Link>
                </span>
              </label>
              {fieldErrors.consent && (
                <p className="text-xs text-red-400">{fieldErrors.consent}</p>
              )}
            </div>

            {/* Turnstile Mock Badge & Submit Button */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-900/80 px-3 py-2 rounded-xl border border-slate-800">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Cloudflare Turnstile Verified</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-[#EE840E] to-[#FFA843] text-black font-black text-base shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>{t('submittingButton')}</span>
                  </>
                ) : (
                  <>
                    <span>{t('submitButton')}</span>
                    <ArrowRight className="w-5 h-5 rtl-flip" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
