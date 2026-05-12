# 📚 Guide des versions du cours "Fonctions & Four Industriel"

## 🎯 Vue d'ensemble

Vous disposez maintenant de **3 versions différentes** du cours sur le four industriel, chacune ayant un objectif pédagogique spécifique.

---

## 📄 Les trois versions

### 1️⃣ **cours_SECONDE_maths_mspc_fonctions_four_industriel.html**
**Type :** Version basique / autonome  
**Style :** CSS inline (tout dans un seul fichier)  
**Caractéristiques :**
- ✅ Design minimaliste et sobre
- ✅ Totalement autonome (pas de dépendance externe)
- ✅ Facile à partager par email ou clé USB
- ✅ Cours magistral classique
- ✅ Contenu complet et linéaire
- ⚠️ L'élève est **spectateur** (lecture passive)

**Utilisation recommandée :**
- Distribuer aux élèves pour révision à la maison
- Version imprimable simple
- Support de cours classique

---

### 2️⃣ **cours-four-industriel-v2.html**
**Type :** Version intégrée au site  
**Style :** Utilise les CSS externes du site (styles.css, pages.css, cours.css)  
**Caractéristiques :**
- ✅ Design moderne et cohérent avec le site
- ✅ Navigation breadcrumb intégrée
- ✅ Graphique SVG interactif
- ✅ Cours magistral amélioré
- ✅ Contenu structuré et visuel
- ⚠️ L'élève est toujours **spectateur** (lecture passive)

**Utilisation recommandée :**
- Version en ligne sur le site
- Consultation depuis n'importe quel appareil
- Support visuel pour le cours en classe

---

### 3️⃣ **cours-four-participatif-local.html** ⭐ NOUVEAU
**Type :** Version participative / pédagogie active  
**Style :** Utilise les CSS externes + styles participatifs  
**Caractéristiques :**
- ✅ L'élève est **ACTEUR** de son apprentissage
- ✅ 40+ questions à compléter
- ✅ Espaces de travail pour noter ses réponses
- ✅ Phrases à trous
- ✅ Mini-débats et activités guidées
- ✅ Méthodologie : Je me questionne → J'observe → Je comprends → J'applique
- ✅ Estimation avant calcul
- ✅ Vérification et auto-évaluation
- ⚠️ Nécessite une impression ou un travail numérique interactif

**Utilisation recommandée :**
- **Séance de co-intervention en classe**
- Travail en binôme ou en groupe
- Construction active des savoirs
- Répond aux critiques de Dominique Mercier

---

## 🎓 Comparaison pédagogique

| Critère | Version basique | Version v2 | Version participative ⭐ |
|---------|----------------|------------|------------------------|
| **Rôle de l'élève** | Spectateur | Spectateur | **Acteur** |
| **Engagement** | Faible | Moyen | **Très élevé** |
| **Questions posées** | 0 | 5 exercices | **40+ questions** |
| **Manipulation** | Non | Non | **Oui** |
| **Appropriation** | Faible | Moyenne | **Forte** |
| **Autonomie** | Lecture seule | Lecture seule | **Construction** |

---

## 💡 Recommandation d'utilisation

### 📌 **Scénario pédagogique idéal**

#### **Avant la séance** (révisions/préparation)
→ Envoyer `cours-four-industriel-v2.html` aux élèves  
→ Lecture à la maison pour se familiariser avec le contexte

#### **Pendant la séance** (co-intervention)
→ Utiliser `cours-four-participatif-local.html` en classe  
→ Les élèves travaillent en binôme  
→ Ils complètent, réfléchissent, débattent  
→ L'enseignant guide et accompagne

#### **Après la séance** (consolidation)
→ Remettre `cours_SECONDE_maths_mspc_fonctions_four_industriel.html`  
→ Version propre avec toutes les réponses  
→ Support pour réviser avant l'évaluation

---

## 🔄 Comment intégrer au site ?

### Dans `seconde-maths.html`, ajouter :

```html
<div class="course-card">
    <h3>🔥 Fonctions & Four Industriel</h3>
    <p>Période 4 - Mars/Avril</p>
    <div class="course-links">
        <!-- Version classique -->
        <a href="cours-four-industriel-v2.html" class="btn-primary">
            📖 Cours magistral
        </a>
        
        <!-- Version participative -->
        <a href="cours-four-participatif-local.html" class="btn-success">
            ✏️ Version participative (NEW!)
        </a>
        
        <!-- Exercices -->
        <a href="exercices-four-industriel.html" class="btn-secondary">
            📝 Exercices
        </a>
    </div>
</div>
```

---

## 📊 Tableau récapitulatif des fichiers

| Fichier | Taille | Dépendances | Usage |
|---------|--------|-------------|-------|
| `cours_SECONDE_maths_mspc_fonctions_four_industriel.html` | ~15 Ko | Aucune | Distribution / Impression |
| `cours-four-industriel-v2.html` | ~34 Ko | styles.css, pages.css, cours.css | Site web |
| `cours-four-participatif-local.html` | ~60 Ko | styles.css, pages.css, cours.css | **Séance active** |

---

## ✅ Actions recommandées

### Conserver les 3 versions
- ✅ **Version basique** : pour distribution autonome
- ✅ **Version v2** : pour consultation en ligne
- ✅ **Version participative** : pour séances de co-intervention

### Renommage suggéré (optionnel)
Pour plus de clarté :
- `cours-four-MAGISTRAL.html` (au lieu de v2)
- `cours-four-PARTICIPATIF.html` (au lieu de local)
- `cours-four-BASIQUE.html` (au lieu de cours_SECONDE...)

### Sur le site, afficher
- Un badge "VERSION PARTICIPATIVE" sur la nouvelle version
- Un badge "NOUVEAU" pour attirer l'attention
- Une description courte pour chaque version

---

## 🎯 Réponse à Dominique Mercier

La version participative répond directement aux critiques :

✅ **"L'élève n'est pas acteur"**  
→ 40+ questions actives, manipulation des données

✅ **"Cours trop complet et linéaire"**  
→ Construction progressive, étape par étape

✅ **"Risque de non-appropriation"**  
→ L'élève construit lui-même chaque notion

✅ **"Manque de questions déclenchantes"**  
→ Chaque section commence par des questions

✅ **"Pas de manipulation"**  
→ Traçage de courbe, calculs guidés, vérifications

---

## 📞 Support

Pour toute question sur l'utilisation de ces versions :
- **Auteur :** Eric MORMIN
- **Éditeur :** EKM Conseils (www.ekmconseils.eu)
- **Établissement :** La Salle Saint-Nicolas, Issy-les-Moulineaux

---

**Dernière mise à jour :** Décembre 2025  
**Version de ce guide :** 1.0