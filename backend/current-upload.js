"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = UploadPage;
const react_1 = require("react");
const api_1 = require("@/lib/api");
const useUser_1 = require("@/hooks/useUser");
function UploadPage() {
    const { userId } = (0, useUser_1.useUser)();
    const [dragging, setDragging] = (0, react_1.useState)(false);
    const [file, setFile] = (0, react_1.useState)(null);
    const [uploading, setUploading] = (0, react_1.useState)(false);
    const [result, setResult] = (0, react_1.useState)(null);
    const [error, setError] = (0, react_1.useState)("");
    const [statements, setStatements] = (0, react_1.useState)([]);
    const [isDeleting, setIsDeleting] = (0, react_1.useState)("");
    const loadStatements = (0, react_1.useCallback)(async () => {
        if (!userId)
            return;
        try {
            const data = await (0, api_1.getStatements)(userId);
            setStatements(data);
        }
        catch (e) {
            console.error(e);
        }
    }, [userId]);
    (0, react_1.useEffect)(() => {
        loadStatements();
    }, [loadStatements]);
    const handleDeleteStatement = async (id) => {
        if (!userId)
            return;
        if (!confirm("Voulez-vous vraiment supprimer ce relevÃƒÂ© et toutes ses transactions ?"))
            return;
        setIsDeleting(id);
        try {
            await (0, api_1.deleteStatement)(userId, id);
            setStatements(statements.filter((s) => s.id !== id));
        }
        catch (e) {
            alert("Erreur lors de la suppression : " + (e.message || "inconnue"));
        }
        finally {
            setIsDeleting("");
        }
    };
    const handleDeleteAll = async () => {
        if (!userId)
            return;
        if (!confirm("ATTENTION : ÃƒÅ tes-vous sÃƒÂ»r de vouloir rÃƒÂ©initialiser toutes vos donnÃƒÂ©es ? Cela supprimera TOUS les relevÃƒÂ©s et transactions."))
            return;
        setIsDeleting("all");
        try {
            await (0, api_1.deleteAllStatements)(userId);
            setStatements([]);
        }
        catch (e) {
            alert("Erreur lors de la suppression : " + (e.message || "inconnue"));
        }
        finally {
            setIsDeleting("");
        }
    };
    const handleFile = (0, react_1.useCallback)((f) => {
        if (f.type !== "application/pdf") {
            setError("Seuls les fichiers PDF sont acceptÃ©s.");
            return;
        }
        setFile(f);
        setResult(null);
        setError("");
    }, []);
    const onDrop = (0, react_1.useCallback)((e) => {
        e.preventDefault();
        setDragging(false);
        const f = e.dataTransfer.files[0];
        if (f)
            handleFile(f);
    }, [handleFile]);
    const onFileInput = (e) => {
        const f = e.target.files?.[0];
        if (f)
            handleFile(f);
    };
    const submit = async () => {
        if (!file)
            return;
        setUploading(true);
        setError("");
        try {
            if (!userId)
                return;
            const res = await (0, api_1.uploadStatement)(file, userId);
            setResult(res);
            setFile(null);
        }
        catch (e) {
            setError(e.message ?? "Erreur lors de l'import");
        }
        finally {
            setUploading(false);
        }
    };
    return className = "p-6 max-w-2xl mx-auto space-y-6" >
        className;
    "text-xl font-semibold text-white" > Importer;
    un;
    relevÃ;
    /h1>
        < p;
    className = "text-sm text-zinc-500 mt-1" >
        Importez;
    votre;
    relevÃ;
    PDF;
    Trade;
    Republic;
    pour;
    l;
    'analyser. Les donnÃ©es;
    sont;
    extraites;
    automatiquement.
        < /p>
        < /div>;
    { }
    onDragOver;
    {
        (e) => {
            e.preventDefault();
            setDragging(true);
        };
    }
    onDragLeave = {}();
    setDragging(false);
}
onDrop = { onDrop };
className = {} `relative border-2 border-dashed rounded-xl p-12 text-center transition-colors cursor-pointer ${dragging
    ? "border-green-500 bg-green-500/5"
    : file
        ? "border-green-500/50 bg-green-500/5"
        : "border-zinc-700 hover:border-zinc-500 bg-zinc-900/30"}`;
    >
        type;
"file";
accept = ".pdf,application/pdf";
onChange = { onFileInput };
className = "absolute inset-0 w-full h-full opacity-0 cursor-pointer"
    /  >
    {} >
    className;
"w-6 h-6 text-green-400";
fill = "none";
viewBox = "0 0 24 24";
stroke = "currentColor"
    >
        strokeLinecap;
"round";
strokeLinejoin = "round";
strokeWidth = { 1.5:  };
d = "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    /  >
    /svg>
    < /div>
    < p;
className = "text-white font-medium" > { file, : .name } < /p>
    < p;
className = "text-sm text-zinc-500" >
    {}(file.size / 1024).toFixed(1);
KB
    < /p>
    < /div>;
className = "space-y-3" >
    className;
"w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center mx-auto" >
    className;
"w-6 h-6 text-zinc-500";
fill = "none";
viewBox = "0 0 24 24";
stroke = "currentColor"
    >
        strokeLinecap;
"round";
strokeLinejoin = "round";
strokeWidth = { 1.5:  };
d = "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
    /  >
    /svg>
    < /div>
    < div >
    className;
"text-white font-medium" > Glissez;
votre;
PDF;
ici < /p>
    < p;
className = "text-sm text-zinc-500 mt-0.5" >
    ou;
cliquez;
pour;
sÃ;
lectionner
    < /p>
    < /div>
    < p;
className = "text-xs text-zinc-600" >
    RelevÃ;
Trade;
Republic;
uniquement;
Â·;
PDF
    < /p>
    < /div>;
/div>;
{ }
{
    error && className;
    "bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 text-sm text-red-400" >
        { error }
        < /div>;
}
{ }
{
    file && !result && onClick;
    {
        submit;
    }
    disabled = { uploading };
    className = "btn-primary w-full flex items-center justify-center gap-2"
        >
            {} >
        className;
    "w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" /  >
        Analyse;
    en;
    coursâ;
    />;
    ("Analyser le relevÃ©");
}
/button>;
{ }
{
    result && className;
    "card p-5 space-y-4" >
        className;
    "flex items-center gap-3" >
        className;
    "w-9 h-9 bg-green-500/10 rounded-full flex items-center justify-center" >
        className;
    "w-5 h-5 text-green-400";
    fill = "none";
    viewBox = "0 0 24 24";
    stroke = "currentColor"
        >
            strokeLinecap;
    "round";
    strokeLinejoin = "round";
    strokeWidth = { 2:  };
    d = "M5 13l4 4L19 7"
        /  >
        /svg>
        < /div>
        < div >
        className;
    "font-semibold text-white" > Import;
    rÃ;
    ussi < /p>
        < p;
    className = "text-sm text-zinc-500" > PÃ;
    riode: {
        result.period;
    }
    /p>
        < /div>
        < /div>
        < div;
    className = "grid grid-cols-2 gap-3" >
        className;
    "bg-zinc-900 rounded-lg p-3" >
        className;
    "text-xs text-zinc-500" > Transactions;
    importÃ;
    es < /p>
        < p;
    className = "text-xl font-bold text-white mt-0.5" >
        { result, : .transactionsImported }
        < /p>
        < /div>
        < div;
    className = "bg-zinc-900 rounded-lg p-3" >
        className;
    "text-xs text-zinc-500" > Solde;
    final < /p>
        < p;
    className = "text-xl font-bold text-white mt-0.5" >
        { formatEur(result) { }, : .closingBalance }
        < /p>
        < /div>
        < /div>
        < div;
    className = "flex gap-3" >
        href;
    "/dashboard";
    className = "btn-primary flex-1 text-center" >
        Voir;
    le;
    dashboard
        < /a>
        < button;
    onClick = {}();
    setResult(null);
}
className = "btn-ghost flex-1"
    >
        Importer;
un;
autre
    < /button>
    < /div>
    < /div>;
{ }
className;
"card p-5 space-y-3" >
    className;
"text-sm font-medium text-white" > Comment;
Ã;
a;
fonctionne < /p>
    < div;
className = "space-y-2.5" >
    { [[
            "1",
            "TÃ©lÃ©chargez votre relevÃ© PDF Trade Republic",
            "Le fichier est traitÃ© localement via notre API sÃ©curisÃ©e",
        ],
            [
                "2",
                "Extraction automatique des transactions",
                "Dates, montants, actifs et types sont dÃ©tectÃ©s automatiquement",
            ],
            [
                "3",
                "Analyse et scoring",
                "KPIs, score de risque et analyse des dÃ©cisions sont calculÃ©s",
            ],
            [
                "4",
                "Conseils IA personnalisÃ©s",
                "Le chat IA peut rÃ©pondre Ã  vos questions sur votre portefeuille",
            ],
        ]: .map(([num, title, desc]) => key = { num }, className = "flex gap-3" >
            className, "w-6 h-6 rounded-full bg-green-500/10 text-green-400 text-xs flex items-center justify-center shrink-0 mt-0.5" >
            { num }
            < /div>
            < div >
            className, "text-sm text-white" > { title } < /p>
            < p, className = "text-xs text-zinc-500" > { desc } < /p>
            < /div>
            < /div>) }
    < /div>
    < /div>
    < /div>;
;
//# sourceMappingURL=current-upload.js.map