'use client';

import { useState, useEffect, use } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link, useRouter } from '@/i18n/routing';
import {
  ArrowLeft,
  User,
  Phone,
  MapPin,
  Bike,
  Calendar,
  CreditCard,
  Camera,
  Users,
  MessageCircle,
  CheckCircle2,
  XCircle,
  CalendarCheck,
  Clock,
  ExternalLink,
  ShieldCheck,
  FileCheck,
} from 'lucide-react';
import { formatMaskedNin } from '@/lib/security';
import {
  generateCandidateWhatsAppLink,
  generateReferentWhatsAppLink,
} from '@/lib/email';

export default function CandidateDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const t = useTranslations('admin');
  const locale = useLocale();
  const router = useRouter();

  const [candidate, setCandidate] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const fetchCandidate = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/livreurs/${id}`);
      if (res.status === 401) {
        router.push('/admin/login');
        return;
      }
      const data = await res.json();
      setCandidate(data.data);
    } catch (err) {
      console.error('Failed to load candidate:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidate();
  }, [id]);

  const handleUpdateStatus = async (newStatut: string) => {
    setUpdatingStatus(true);
    setSuccessMsg(null);
    try {
      const res = await fetch(`/api/admin/livreurs/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ statut: newStatut }),
      });
      const data = await res.json();
      if (res.ok) {
        setCandidate((prev: any) => ({ ...prev, statut: newStatut }));
        setSuccessMsg(t('statusUpdated'));
        setTimeout(() => setSuccessMsg(null), 4000);
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    } finally {
      setUpdatingStatus(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#05070B] text-slate-100 flex items-center justify-center">
        <div className="flex items-center gap-3 text-slate-400 text-sm">
          <span className="w-5 h-5 border-2 border-[#EE840E] border-t-transparent rounded-full animate-spin" />
          <span>Chargement du dossier candidat...</span>
        </div>
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="min-h-screen bg-[#05070B] text-slate-100 flex flex-col items-center justify-center p-4">
        <h2 className="text-xl font-bold text-white mb-4">Candidat introuvable</h2>
        <Link
          href="/admin"
          className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
        >
          &larr; Retour à la liste
        </Link>
      </div>
    );
  }

  const candidateWaLink = generateCandidateWhatsAppLink(candidate);
  const referent1WaLink = generateReferentWhatsAppLink(
    candidate.referent1_nom,
    candidate.referent1_tel,
    `${candidate.prenom} ${candidate.nom}`
  );
  const referent2WaLink = generateReferentWhatsAppLink(
    candidate.referent2_nom,
    candidate.referent2_tel,
    `${candidate.prenom} ${candidate.nom}`
  );

  return (
    <div className="min-h-screen bg-[#05070B] text-slate-100 pb-24">
      {/* Top Bar */}
      <div className="border-b border-slate-800 bg-[#0E121B] py-4 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-[#EE840E] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 rtl-flip" />
            <span>{t('backToList')}</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Statut actuel :</span>
            <span className="font-bold text-xs uppercase px-2.5 py-1 rounded-full bg-slate-800 text-[#EE840E]">
              {candidate.statut}
            </span>
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 sm:px-8 pt-8">
        {/* Success Alert */}
        {successMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Candidate Header Banner */}
        <div className="bg-[#0E121B] border border-slate-800 rounded-3xl p-6 sm:p-8 mb-8 shadow-xl flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl sm:text-3xl font-black text-white">
                {candidate.prenom} {candidate.nom}
              </h1>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-800 text-slate-300">
                {candidate.type_document.toUpperCase()}: {formatMaskedNin(candidate.nin_last4)}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Dossier soumis le{' '}
              <strong className="text-slate-300">
                {new Date(candidate.created_at).toLocaleString('fr-FR')}
              </strong>{' '}
              depuis l'IP <code className="text-orange-400">{candidate.ip_address}</code>
            </p>
          </div>

          {/* Direct WhatsApp button for Candidate */}
          <a
            href={candidateWaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-black shadow-lg shadow-emerald-950/40 hover:scale-105 transition-all cursor-pointer w-fit"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
            <span>{t('btnContactWhatsApp')}</span>
          </a>
        </div>

        {/* Action Status Toolbar */}
        <div className="bg-[#151B27] border border-orange-500/30 rounded-2xl p-5 mb-8 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            {t('actionChangeStatus')}
          </span>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => handleUpdateStatus('valide')}
              disabled={updatingStatus || candidate.statut === 'valide'}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-all cursor-pointer disabled:opacity-40"
            >
              ✓ {t('btnValidate')}
            </button>

            <button
              onClick={() => handleUpdateStatus('entretien')}
              disabled={updatingStatus || candidate.statut === 'entretien'}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md transition-all cursor-pointer disabled:opacity-40"
            >
              📅 {t('btnInterview')}
            </button>

            <button
              onClick={() => handleUpdateStatus('refuse')}
              disabled={updatingStatus || candidate.statut === 'refuse'}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-md transition-all cursor-pointer disabled:opacity-40"
            >
              ✕ {t('btnReject')}
            </button>
          </div>
        </div>

        {/* Grid Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column : Information Cards */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Coordonnées & Résidence */}
            <div className="bg-[#0E121B] border border-slate-800 rounded-3xl p-6 shadow-lg">
              <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2 border-b border-slate-800 pb-3">
                <User className="w-4 h-4 text-[#EE840E]" />
                <span>{t('contactInfo')}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block mb-1">Téléphone WhatsApp :</span>
                  <span className="font-bold font-mono text-white text-sm">
                    {candidate.telephone_whatsapp}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1">Quartier de résidence :</span>
                  <span className="font-bold text-white capitalize text-sm">
                    {candidate.quartier_residence.replace('-', ' ')}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1">Langue préférée :</span>
                  <span className="font-bold text-white uppercase">
                    {candidate.langue_preferee}
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Équipement & Disponibilités */}
            <div className="bg-[#0E121B] border border-slate-800 rounded-3xl p-6 shadow-lg">
              <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2 border-b border-slate-800 pb-3">
                <Bike className="w-4 h-4 text-[#EE840E]" />
                <span>{t('equipmentInfo')}</span>
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Possède une moto personnelle :</span>
                  <span
                    className={`font-bold px-3 py-1 rounded-full ${
                      candidate.a_une_moto
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-amber-500/20 text-amber-400'
                    }`}
                  >
                    {candidate.a_une_moto ? 'Oui, moto personnelle' : 'Non (souhaite louer)'}
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 block mb-2">Créneaux de disponibilité :</span>
                  <div className="flex flex-wrap gap-2">
                    {candidate.disponibilites.map((disp: string, idx: number) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 font-semibold"
                      >
                        {disp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Référents (Garants) */}
            <div className="bg-[#0E121B] border border-slate-800 rounded-3xl p-6 shadow-lg">
              <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2 border-b border-slate-800 pb-3">
                <Users className="w-4 h-4 text-[#EE840E]" />
                <span>{t('referentsInfo')}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Referent 1 */}
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
                  <div className="mb-3">
                    <span className="text-[11px] font-bold text-[#EE840E] uppercase block mb-1">
                      Référent 1
                    </span>
                    <p className="font-bold text-white text-xs">{candidate.referent1_nom}</p>
                    <p className="font-mono text-slate-400 text-xs mt-0.5">
                      {candidate.referent1_tel}
                    </p>
                  </div>
                  <a
                    href={referent1WaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#25D366]/20 text-[#25D366] hover:bg-[#25D366] hover:text-white text-xs font-bold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>{t('contactReferent1')}</span>
                  </a>
                </div>

                {/* Referent 2 */}
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
                  <div className="mb-3">
                    <span className="text-[11px] font-bold text-[#FFA843] uppercase block mb-1">
                      Référent 2
                    </span>
                    <p className="font-bold text-white text-xs">{candidate.referent2_nom}</p>
                    <p className="font-mono text-slate-400 text-xs mt-0.5">
                      {candidate.referent2_tel}
                    </p>
                  </div>
                  <a
                    href={referent2WaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#25D366]/20 text-[#25D366] hover:bg-[#25D366] hover:text-white text-xs font-bold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>{t('contactReferent2')}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column : 3 Photos with 15-min Signed URLs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0E121B] border border-slate-800 rounded-3xl p-6 shadow-lg space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Camera className="w-4 h-4 text-[#EE840E]" />
                  <span>{t('identityDocs')}</span>
                </h3>
                <span className="text-[10px] text-orange-400 font-mono">15 min URL</span>
              </div>

              {/* Photo 1: Selfie */}
              <div>
                <span className="text-xs font-bold text-slate-400 block mb-2">
                  1. {t('selfiePreview')} :
                </span>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 relative">
                  {candidate.photo_selfie_signed_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={candidate.photo_selfie_signed_url}
                      alt="Selfie"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs">
                      Indisponible
                    </div>
                  )}
                </div>
              </div>

              {/* Photo 2: Pièce d'identité */}
              <div>
                <span className="text-xs font-bold text-slate-400 block mb-2">
                  2. {t('idDocPreview')} :
                </span>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 relative">
                  {candidate.photo_piece_signed_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={candidate.photo_piece_signed_url}
                      alt="Piece Identite"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs">
                      Indisponible
                    </div>
                  )}
                </div>
              </div>

              {/* Photo 3: Permis de conduire (Optionnel) */}
              <div>
                <span className="text-xs font-bold text-slate-400 block mb-2">
                  3. {t('driverLicensePreview')} :
                </span>
                {candidate.permis_signed_url ? (
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={candidate.permis_signed_url}
                      alt="Permis"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-slate-900/60 border border-dashed border-slate-800 text-slate-500 text-xs text-center">
                    {t('noLicense')}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
