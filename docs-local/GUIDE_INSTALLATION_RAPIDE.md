# 🚀 Guide d'installation rapide - Bouton Version Participative

## 📋 Ce qu'il faut faire

Vous devez ajouter un 4ème bouton dans votre page `seconde-maths.html` pour la section **Période 4**.

---

## ✅ Option 1 : Code à copier-coller (RECOMMANDÉ)

### Étape 1 : Ouvrez `seconde-maths.html`

### Étape 2 : Trouvez la section Période 4
Cherchez cette section :
```html
<div class="period-card">
    <span class="period-badge">Période 4</span>
    <h3>Courbes simples et interprétation graphique</h3>
    <!-- ... -->
```

### Étape 3 : Localisez les boutons existants
Vous devriez voir quelque chose comme :
```html
<div class="course-buttons">
    <a href="cours-four-industriel-v2.html" class="btn btn-primary">
        📖 Accéder aux cours
    </a>
    
    <a href="exercices-four-industriel.html" class="btn btn-secondary">
        ✍️ Exercices
    </a>
    
    <a href="quiz_four_industriel_SECONDE.html" class="btn btn-quiz">
        🎯 Quiz / QCM
    </a>
</div>
```

### Étape 4 : Ajoutez le nouveau bouton
**Ajoutez ce code ENTRE le bouton "Accéder aux cours" et "Exercices" :**

```html
<!-- NOUVEAU : Version participative -->
<a href="cours-four-participatif-local.html" class="btn btn-participative">
    ✏️ Version participative
    <span class="badge-new">NEW!</span>
</a>
```

**Le résultat final doit être :**
```html
<div class="course-buttons">
    <!-- Bouton 1 -->
    <a href="cours-four-industriel-v2.html" class="btn btn-primary">
        📖 Accéder aux cours
    </a>
    
    <!-- NOUVEAU Bouton 2 -->
    <a href="cours-four-participatif-local.html" class="btn btn-participative">
        ✏️ Version participative
        <span class="badge-new">NEW!</span>
    </a>
    
    <!-- Bouton 3 -->
    <a href="exercices-four-industriel.html" class="btn btn-secondary">
        ✍️ Exercices
    </a>
    
    <!-- Bouton 4 -->
    <a href="quiz_four_industriel_SECONDE.html" class="btn btn-quiz">
        🎯 Quiz / QCM
    </a>
</div>
```

---

## 🎨 Étape 5 : Ajouter le CSS

### Dans votre fichier `styles.css`, ajoutez à la fin :

```css
/* ===================================
   BOUTON VERSION PARTICIPATIVE
   =================================== */

.btn-participative {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white !important;
    border: none;
    position: relative;
    overflow: visible;
}

.btn-participative:hover {
    background: linear-gradient(135deg, #7c8ef5 0%, #8b5ab8 100%);
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}

.btn-participative .badge-new {
    position: absolute;
    top: -8px;
    right: -8px;
    background: #ff6b35;
    color: white;
    font-size: 0.7rem;
    padding: 0.3rem 0.6rem;
    border-radius: 12px;
    font-weight: 700;
    animation: pulse-badge 2s infinite;
    box-shadow: 0 2px 8px rgba(255, 107, 53, 0.5);
}

@keyframes pulse-badge {
    0%, 100% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.15);
    }
}

/* Effet de brillance sur hover */
.btn-participative::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
    transition: left 0.5s;
}

.btn-participative:hover::before {
    left: 100%;
}
```

---

## 🎯 Résultat attendu

Après ces modifications, vous aurez **4 boutons** dans la section Période 4 :

1. **📖 Accéder aux cours** (gris foncé)
2. **✏️ Version participative** (violet dégradé avec badge "NEW!") ⭐
3. **✍️ Exercices** (gris)
4. **🎯 Quiz / QCM** (vert)

---

## ✅ Vérification

1. Ouvrez `seconde-maths.html` dans votre navigateur
2. Scrollez jusqu'à "Période 4"
3. Vous devez voir 4 boutons
4. Le bouton "Version participative" doit avoir :
   - Un fond violet en dégradé
   - Un badge "NEW!" rouge en haut à droite
   - Un effet de brillance au survol

---

## 🆘 En cas de problème

### Le bouton ne s'affiche pas correctement ?
- Vérifiez que vous avez bien ajouté le CSS dans `styles.css`
- Videz le cache de votre navigateur (Ctrl + F5)

### Le badge "NEW!" ne s'affiche pas ?
- Vérifiez que la ligne `<span class="badge-new">NEW!</span>` est bien présente
- Assurez-vous que le CSS pour `.badge-new` est ajouté

### Le lien ne fonctionne pas ?
- Vérifiez que le fichier `cours-four-participatif-local.html` est bien dans le même dossier que `seconde-maths.html`

---

## 📦 Fichiers fournis

1. **snippet-bouton-participatif.html** - Code à copier-coller
2. **demo-boutons-participatif.html** - Démonstration visuelle
3. **GUIDE_INSTALLATION_RAPIDE.md** - Ce guide

---

## 💡 Bonus : Ajouter une info box

Pour informer les utilisateurs de la nouvelle version, ajoutez AVANT les boutons :

```html
<div class="info-participative">
    <h4>✨ Nouvelle version participative disponible !</h4>
    <ul>
        <li>L'élève construit ses savoirs activement</li>
        <li>40+ questions à compléter</li>
        <li>Idéal pour les séances de co-intervention</li>
    </ul>
</div>
```

Et ajoutez ce CSS :

```css
.info-participative {
    background: linear-gradient(135deg, #e8eaf6 0%, #f3e5f5 100%);
    border-left: 4px solid #667eea;
    padding: 1.5rem;
    border-radius: 12px;
    margin: 1.5rem 0;
}

.info-participative h4 {
    color: #667eea;
    font-weight: 700;
    margin-bottom: 0.5rem;
}

.info-participative ul {
    list-style: none;
    padding-left: 0;
}

.info-participative li {
    padding: 0.3rem 0;
    padding-left: 1.5rem;
    position: relative;
}

.info-participative li::before {
    content: '✅';
    position: absolute;
    left: 0;
}
```

---

**Temps estimé : 5 minutes** ⏱️  
**Difficulté : Facile** ✅

Bon courage ! 🚀