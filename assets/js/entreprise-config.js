// =====================================================================
//  Informations de l'entreprise affichées sur les DEVIS (PDF)
//     (elles figurent sur votre extrait Kbis / avis de situation INSEE).
// =====================================================================
export const ENTREPRISE = {
    nom: "Carapace",
    slogan: "La protection de vos espaces",
    raison_sociale: "Carapace",
    forme_juridique: "",
    adresse: "",
    code_postal_ville: "",
    telephone: "",
    email: "contact@carapace-france.fr",
    siret: "",
    rcs_rm: "",
    tva_intra: "",
    assurance: "",
    iban: "", // facultatif : IBAN pour le règlement de l'acompte

    // Valeurs proposées par défaut sur un nouveau devis (modifiables devis par devis)
    validite_jours: 30,
    tva_defaut: 20,          // 20, 10, 5.5 ou 0
    tva_franchise_defaut: false, // true si vous êtes en franchise de TVA (art. 293 B du CGI)
    acompte_defaut: 30,      // % d'acompte demandé à la signature (0 = aucun)
    conditions_defaut:
        "Devis valable jusqu'à la date de validité indiquée.\n" +
        "Acompte à la signature, solde à la fin de l'installation.\n" +
        "En cas de retard de paiement (clients professionnels) : pénalités au taux légal et indemnité forfaitaire de 40 € pour frais de recouvrement."
};
