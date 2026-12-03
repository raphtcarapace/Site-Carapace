function texteSansHtml(s) {
    return String(s || '')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/(p|div|li|h[1-6])>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&')
        .replace(/&lt;/gi, '<')
        .replace(/&gt;/gi, '>')
        .replace(/&quot;/gi, '"')
        .replace(/&#39;|&apos;/gi, "'");
}

function titreApresComposition(ligne) {
    const low = ligne.toLowerCase().replace(/\s+/g, ' ').trim();
    return low.includes('points forts')
        || low.includes('caractéristiques')
        || low.includes('caracteristiques')
        || low.startsWith('fiche officielle')
        || low.startsWith('spécifications')
        || low.startsWith('specifications');
}

function contenuDepuisDescription(html) {
    const lignes = texteSansHtml(html).split('\n').map((l) => l.trim()).filter(Boolean);
    let dans = false;
    const items = [];
    lignes.forEach((ligne) => {
        if (!dans) {
            if (ligne.toLowerCase().includes('composition du kit')) dans = true;
            return;
        }
        if (titreApresComposition(ligne)) { dans = false; return; }
        if (!dans) return;
        const coupure = ligne.indexOf(' : ');
        const nom = (coupure >= 0 ? ligne.slice(0, coupure) : ligne).trim();
        if (nom) items.push(nom);
    });
    return items;
}

/** Noms du pack : contenu_pack s'il est rempli, sinon la section « Composition du kit ». */
export function contenuPack(produit) {
    if (!produit) return [];
    if (Array.isArray(produit.contenu_pack)) {
        const lignes = produit.contenu_pack.map((s) => String(s || '').trim()).filter(Boolean);
        if (lignes.length) return lignes;
    }
    return contenuDepuisDescription(produit.description_longue);
}
