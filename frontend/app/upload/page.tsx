"use client";

import { useState, useCallback, useEffect } from "react";
import { uploadStatement, getStatements, deleteStatement, deleteAllStatements } from "@/lib/api";
import { formatEur } from "@/lib/utils";
import { useUser } from "@/hooks/useUser";
import type { Statement } from "@/types";
import { useDemo } from '@/components/DemoProvider';
import { DEMO_APP } from '@/data/demoData';

interface UploadResult {
  statementId: string;
  period: string;
  transactionsImported: number;
  closingBalance: number;
}

export default function UploadPage() {
  const { userId } = useUser();
  const { isDemoMode } = useDemo();
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState<UploadResult | null>(null);
  const [error, setError] = useState("");
  
  const [statements, setStatements] = useState<Statement[]>([]);
  const [isDeleting, setIsDeleting] = useState("");

  const loadStatements = useCallback(async () => {
    if (isDemoMode) {
      setStatements(DEMO_APP.statements);
      return;
    }

    if (!userId) return;
    try {
      const data = await getStatements(userId);
      setStatements(data);
    } catch (e) {
      console.error(e);
    }
  }, [isDemoMode, userId]);

  useEffect(() => {
    loadStatements();
  }, [loadStatements]);

  const handleDeleteStatement = async (id: string) => {
    if (isDemoMode) return;
    if (!userId) return;
    if (!confirm("Voulez-vous vraiment supprimer ce relevÃ© et toutes ses transactions ?")) return;
    setIsDeleting(id);
    try {
      await deleteStatement(userId, id);
      setStatements(statements.filter((s) => s.id !== id));
    } catch (e: any) {
      alert("Erreur lors de la suppression : " + (e.message || "inconnue"));
    } finally {
      setIsDeleting("");
    }
  };

  const handleDeleteAll = async () => {
    if (isDemoMode) return;
    if (!userId) return;
    if (!confirm("ATTENTION : ÃŠtes-vous sÃ»r de vouloir rÃ©initialiser toutes vos donnÃ©es ? Cela supprimera TOUS les relevÃ©s et transactions.")) return;
    setIsDeleting("all");
    try {
      await deleteAllStatements(userId);
      setStatements([]);
    } catch (e: any) {
      alert("Erreur lors de la suppression : " + (e.message || "inconnue"));
    } finally {
      setIsDeleting("");
    }
  };

  const handleFile = useCallback((f: File) => {
    if (isDemoMode) return;
    if (f.type !== "application/pdf") {
      setError("Seuls les fichiers PDF sont acceptés.");
      return;
    }
    setFile(f);
    setResult(null);
    setError("");
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      if (isDemoMode) return;
      e.preventDefault();
      setDragging(false);
      const f = e.dataTransfer.files[0];
      if (f) handleFile(f);
    },
    [handleFile, isDemoMode],
  );

  const onFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isDemoMode) return;
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  };

  const submit = async () => {
    if (isDemoMode) return;
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      if (!userId) return;
      const res = await uploadStatement(file, userId);
      setResult(res);
      setFile(null);
    } catch (e: any) {
      setError(e.message ?? "Erreur lors de l'import");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      {isDemoMode && (
        <div className="rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-200">
          Mode démo actif: les relevés ci-dessous sont fictifs et l’import PDF est désactivé.
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Importer un relevÃ©</h1>
          <p className="text-sm text-zinc-500 mt-1">
            Importez votre relevÃ© PDF Trade Republic pour l'analyser. Les donnÃ©es
            sont extraites automatiquement.
          </p>
        </div>
        {statements.length > 0 && !isDemoMode && (
          <button
            onClick={handleDeleteAll}
            disabled={isDeleting === "all"}
            className="flex-shrink-0 px-3 py-1.5 text-xs text-red-500 bg-red-500/10 hover:bg-red-500/20 font-medium rounded-lg border border-red-500/20 transition-all"
          >
            {isDeleting === "all" ? "Suppression..." : "Tout rÃ©initialiser"}
          </button>
        )}
      </div>

      {/* Uploaded statements history */}
      {statements.length > 0 && (
        <div className="card p-4 space-y-3 mb-6">
          <p className="text-sm font-medium text-white mb-2">RelevÃ©s importÃ©s ({statements.length})</p>
          <div className="space-y-2 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
            {statements.map((s) => (
              <div key={s.id} className="flex items-center justify-between p-3 bg-zinc-900/50 rounded-lg border border-zinc-800">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white">{s.filename}</span>
                  <span className="text-xs text-zinc-500">PÃ©riode: {s.period_start} â†’ {s.period_end}</span>
                </div>
                <button
                  onClick={() => handleDeleteStatement(s.id)}
                  disabled={isDemoMode || isDeleting === s.id}
                  className="p-1.5 text-red-400 hover:bg-red-500/10 rounded transition-colors"
                  title="Supprimer ce relevÃ©"
                >
                  {isDeleting === s.id ? (
                    <span className="block w-4 h-4 border-2 border-red-400/30 border-t-red-400 rounded-full animate-spin" />
                  ) : (
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Drop zone */}
      <div
        onDragOver={(e) => {
          if (isDemoMode) return;
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-colors cursor-pointer ${
          isDemoMode
            ? "border-green-500/30 bg-green-500/5 cursor-not-allowed"
            : dragging
            ? "border-green-500 bg-green-500/5"
            : file
              ? "border-green-500/50 bg-green-500/5"
              : "border-zinc-700 hover:border-zinc-500 bg-zinc-900/30"
        }`}
      >
        <input
          type="file"
          accept=".pdf,application/pdf"
          onChange={onFileInput}
          disabled={isDemoMode}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />

        {isDemoMode ? (
          <div className="space-y-3">
            <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center mx-auto">
              <span className="text-green-400 text-xl">⚡</span>
            </div>
            <div>
              <p className="text-white font-medium">Mode démo activé</p>
              <p className="text-sm text-zinc-500 mt-0.5">
                Les données d’exemple sont déjà chargées dans l’application.
              </p>
            </div>
          </div>
        ) : file ? (
          <div className="space-y-2">
            <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center mx-auto">
              <svg
                className="w-6 h-6 text-green-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <p className="text-white font-medium">{file.name}</p>
            <p className="text-sm text-zinc-500">
              {(file.size / 1024).toFixed(1)} KB
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center mx-auto">
              <svg
                className="w-6 h-6 text-zinc-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                />
              </svg>
            </div>
            <div>
              <p className="text-white font-medium">Glissez votre PDF ici</p>
              <p className="text-sm text-zinc-500 mt-0.5">
                ou cliquez pour sélectionner
              </p>
            </div>
            <p className="text-xs text-zinc-600">
              Relevé Trade Republic uniquement · PDF
            </p>
          </div>
        )}
      </div>

      {/* Error */}
      {error && !isDemoMode && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Submit */}
      {file && !result && !isDemoMode && (
        <button
          onClick={submit}
          disabled={uploading}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          {uploading ? (
            <>
              <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              Analyse en cours…
            </>
          ) : (
            "Analyser le relevé"
          )}
        </button>
      )}

      {/* Success result */}
      {result && !isDemoMode && (
        <div className="card p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-green-500/10 rounded-full flex items-center justify-center">
              <svg
                className="w-5 h-5 text-green-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-white">Import réussi</p>
              <p className="text-sm text-zinc-500">Période : {result.period}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-zinc-900 rounded-lg p-3">
              <p className="text-xs text-zinc-500">Transactions importées</p>
              <p className="text-xl font-bold text-white mt-0.5">
                {result.transactionsImported}
              </p>
            </div>
            <div className="bg-zinc-900 rounded-lg p-3">
              <p className="text-xs text-zinc-500">Solde final</p>
              <p className="text-xl font-bold text-white mt-0.5">
                {formatEur(result.closingBalance)}
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <a href="/dashboard" className="btn-primary flex-1 text-center">
              Voir le dashboard
            </a>
            <button
              onClick={() => setResult(null)}
              className="btn-ghost flex-1"
            >
              Importer un autre
            </button>
          </div>
        </div>
      )}

      {/* How it works */}
      <div className="card p-5 space-y-3">
        <p className="text-sm font-medium text-white">Comment ça fonctionne</p>
        <div className="space-y-2.5">
          {[
            [
              "1",
              "Téléchargez votre relevé PDF Trade Republic",
              "Le fichier est traité localement via notre API sécurisée",
            ],
            [
              "2",
              "Extraction automatique des transactions",
              "Dates, montants, actifs et types sont détectés automatiquement",
            ],
            [
              "3",
              "Analyse et scoring",
              "KPIs, score de risque et analyse des décisions sont calculés",
            ],
            [
              "4",
              "Conseils IA personnalisés",
              "Le chat IA peut répondre à vos questions sur votre portefeuille",
            ],
          ].map(([num, title, desc]) => (
            <div key={num} className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-green-500/10 text-green-400 text-xs flex items-center justify-center shrink-0 mt-0.5">
                {num}
              </div>
              <div>
                <p className="text-sm text-white">{title}</p>
                <p className="text-xs text-zinc-500">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
