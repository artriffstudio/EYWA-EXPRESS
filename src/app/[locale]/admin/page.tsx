'use client';

import { useState, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { signOut, useSession } from 'next-auth/react';
import { Link, useRouter } from '@/i18n/routing';
import {
  ShieldCheck,
  Search,
  Filter,
  Users,
  Clock,
  CalendarCheck,
  CheckCircle2,
  XCircle,
  LogOut,
  ExternalLink,
  Bike,
  MessageCircle,
  Eye,
  RefreshCw,
  Zap,
} from 'lucide-react';
import { formatMaskedNin } from '@/lib/security';
import { LivreurRecord } from '@/lib/supabase';
import { generateCandidateWhatsAppLink } from '@/lib/email';

export default function AdminDashboardPage() {
  const t = useTranslations('admin');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const router = useRouter();

  const [candidates, setCandidates] = useState<LivreurRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const fetchCandidates = async () => {
    setLoading(true);
    try {
      const url = new URL('/api/admin/livreurs', window.location.origin);
      if (selectedStatus !== 'all') {
        url.searchParams.set('status', selectedStatus);
      }
      if (searchTerm) {
        url.searchParams.set('search', searchTerm);
      }

      const res = await fetch(url.toString());
      if (res.status === 401) {
        router.push('/admin/login');
        return;
      }
      const data = await res.json();
      setCandidates(data.data || []);
    } catch (err) {
      console.error('Failed to load candidates:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, [selectedStatus]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCandidates();
  };

  // Counts
  const totalCount = candidates.length;
  const pendingCount = candidates.filter((c) => c.statut === 'en_attente').length;
  const interviewCount = candidates.filter((c) => c.statut === 'entretien').length;
  const validatedCount = candidates.filter((c) => c.statut === 'valide').length;
  const rejectedCount = candidates.filter((c) => c.statut === 'refuse').length;

  const getStatusBadge = (statut: string) => {
    switch (statut) {
      case 'valide':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{t('statusValidated')}</span>
          </span>
        );
      case 'entretien':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-400 text-xs font-bold">
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>{t('statusInterview')}</span>
          </span>
        );
      case 'refuse':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/15 border border-red-500/30 text-red-400 text-xs font-bold">
            <XCircle className="w-3.5 h-3.5" />
            <span>{t('statusRejected')}</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold">
            <Clock className="w-3.5 h-3.5" />
            <span>{t('statusPending')}</span>
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#05070B] text-slate-100 pb-20">
      {/* Top Admin Navbar */}
      <nav className="border-b border-slate-800 bg-[#0E121B] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#EE840E] flex items-center justify-center">
                  <Zap className="w-5 h-5 text-black fill-black" />
                </div>
                <span className="text-lg font-black text-white">
                  EYWA<span className="text-[#EE840E]">'XPRESS</span>
                </span>
              </Link>
              <span className="text-xs px-2.5 py-1 rounded-md bg-slate-800 text-slate-400 font-mono">
                Admin
              </span>
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="text-xs text-slate-400 hover:text-white transition-colors hidden sm:inline-block"
              >
                Voir le site public
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: '/fr/admin/login' })}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t('logout')}</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Dashboard Title Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {t('dashboardTitle')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Gestion et vérification anti-doublon des dossiers de candidatures livreurs
            </p>
          </div>

          <button
            onClick={fetchCandidates}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-[#EE840E] text-slate-300 hover:text-white text-xs font-bold transition-all cursor-pointer w-fit"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Actualiser</span>
          </button>
        </div>

        {/* 4 Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-[#0E121B] border border-slate-800 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase">
                {t('totalCandidates')}
              </span>
              <Users className="w-4 h-4 text-[#EE840E]" />
            </div>
            <div className="mt-3 text-3xl font-black text-white">{totalCount}</div>
          </div>

          <div className="bg-[#0E121B] border border-slate-800 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400 uppercase">
                {t('pendingCount')}
              </span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <div className="mt-3 text-3xl font-black text-amber-400">{pendingCount}</div>
          </div>

          <div className="bg-[#0E121B] border border-slate-800 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-400 uppercase">
                {t('interviewCount')}
              </span>
              <CalendarCheck className="w-4 h-4 text-blue-400" />
            </div>
            <div className="mt-3 text-3xl font-black text-blue-400">{interviewCount}</div>
          </div>

          <div className="bg-[#0E121B] border border-slate-800 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 uppercase">
                {t('validatedCount')}
              </span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="mt-3 text-3xl font-black text-emerald-400">{validatedCount}</div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-[#0E121B] border border-slate-800 rounded-2xl p-4 mb-6 shadow-lg flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search */}
          <form onSubmit={handleSearchSubmit} className="relative flex-1">
            <Search className="w-4 h-4 absolute inset-y-0 left-3.5 my-auto text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-[#EE840E] outline-none"
            />
          </form>

          {/* Status Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {[
              { id: 'all', label: t('allStatus') },
              { id: 'en_attente', label: t('statusPending') },
              { id: 'entretien', label: t('statusInterview') },
              { id: 'valide', label: t('statusValidated') },
              { id: 'refuse', label: t('statusRejected') },
            ].map((st) => (
              <button
                key={st.id}
                onClick={() => setSelectedStatus(st.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedStatus === st.id
                    ? 'bg-[#EE840E] text-black font-black'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* Candidates Table */}
        <div className="bg-[#0E121B] border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/90 text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-800">
                <tr>
                  <th className="py-4 px-5">{t('colName')}</th>
                  <th className="py-4 px-4">{t('colPhone')}</th>
                  <th className="py-4 px-4">{t('colDistrict')}</th>
                  <th className="py-4 px-3 text-center">{t('colMoto')}</th>
                  <th className="py-4 px-4">{t('colNin')}</th>
                  <th className="py-4 px-4">{t('colStatus')}</th>
                  <th className="py-4 px-4">{t('colDate')}</th>
                  <th className="py-4 px-5 text-right">{t('colActions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {loading ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-slate-400">
                      <div className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-[#EE840E] border-t-transparent rounded-full animate-spin" />
                        <span>Chargement des candidatures...</span>
                      </div>
                    </td>
                  </tr>
                ) : candidates.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-slate-400">
                      Aucune candidature trouvée.
                    </td>
                  </tr>
                ) : (
                  candidates.map((cand) => {
                    const waLink = generateCandidateWhatsAppLink(cand);

                    return (
                      <tr
                        key={cand.id}
                        className="hover:bg-slate-900/60 transition-colors"
                      >
                        {/* Name */}
                        <td className="py-4 px-5 font-bold text-white whitespace-nowrap">
                          {cand.prenom} {cand.nom}
                        </td>

                        {/* WhatsApp */}
                        <td className="py-4 px-4 font-mono text-slate-300 whitespace-nowrap">
                          {cand.telephone_whatsapp}
                        </td>

                        {/* District */}
                        <td className="py-4 px-4 text-slate-300 capitalize">
                          {cand.quartier_residence.replace('-', ' ')}
                        </td>

                        {/* Moto */}
                        <td className="py-4 px-3 text-center">
                          {cand.a_une_moto ? (
                            <span className="inline-flex items-center text-emerald-400 font-bold">
                              <Bike className="w-4 h-4" />
                            </span>
                          ) : (
                            <span className="text-slate-500">Non</span>
                          )}
                        </td>

                        {/* NIN Masked */}
                        <td className="py-4 px-4 font-mono text-slate-400 whitespace-nowrap">
                          {formatMaskedNin(cand.nin_last4)}
                        </td>

                        {/* Status */}
                        <td className="py-4 px-4 whitespace-nowrap">
                          {getStatusBadge(cand.statut)}
                        </td>

                        {/* Date */}
                        <td className="py-4 px-4 text-slate-400 whitespace-nowrap">
                          {new Date(cand.created_at).toLocaleDateString('fr-FR')}
                        </td>

                        {/* Actions */}
                        <td className="py-4 px-5 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-2">
                            <a
                              href={waLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-lg bg-[#25D366]/20 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
                              title="Contacter sur WhatsApp"
                            >
                              <MessageCircle className="w-4 h-4" />
                            </a>

                            <Link
                              href={`/admin/livreurs/${cand.id}`}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-[#EE840E] text-slate-300 hover:text-black font-bold text-xs transition-colors"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>{t('viewDetails')}</span>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
