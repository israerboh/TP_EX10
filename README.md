Documentation des Hooks React : useMemo et useCallback

 Partie 1 : useMemo

 1. Définition

`useMemo` est un Hook React qui permet de mémoriser le résultat d'un calcul entre plusieurs rendus d'un composant.

Il permet d'éviter de refaire un calcul inutilement lorsque ses dépendances n'ont pas changé.

 2. Pourquoi utiliser useMemo ?

On utilise `useMemo` pour :
- Éviter les calculs répétitifs.
- Optimiser les performances.
- Améliorer la rapidité des composants qui effectuent des calculs complexes.
- Réutiliser un résultat déjà calculé.

 3. Syntaxe

```jsx
const resultat = useMemo(() => {
  return calcul();
}, [dependances]);
```

**Explication :**
- `useMemo` : Hook de mémorisation.
- `() =>` : fonction qui contient le calcul.
- `return` : retourne le résultat du calcul.
- `[dependances]` : valeurs surveillées par React.

 4. Fonctionnement de useMemo

1. Au premier rendu, React exécute le calcul.
2. React mémorise le résultat obtenu.
3. Lors d'un nouveau rendu, React vérifie les dépendances.
4. Si les dépendances n'ont pas changé, React réutilise le résultat mémorisé.
5. Si une dépendance change, React refait le calcul.

 5. Avantages et limites

**Avantages :**
- Réduit les calculs inutiles.
- Améliore les performances dans certains cas.
- Utile pour les calculs complexes et les grandes listes.

**Limites :**
- Ne doit pas être utilisé systématiquement.
- Ajoute une certaine complexité au code.
- N'apporte pas forcément un avantage pour les calculs simples.

---

 Partie 2 : useCallback

 1. Définition

`useCallback` est un Hook React qui permet de mémoriser une fonction entre plusieurs rendus d'un composant.

Il permet de conserver la même référence de fonction tant que ses dépendances n'ont pas changé.

 2. Pourquoi utiliser useCallback ?

On utilise `useCallback` pour :
- Éviter de recréer inutilement des fonctions.
- Conserver une référence stable.
- Optimiser les interactions avec les composants enfants.
- Éviter certains rendus inutiles lorsqu'il est utilisé avec `React.memo`.

 3. Syntaxe

```jsx
const maFonction = useCallback(() => {
  // Instructions
}, [dependances]);
```

**Explication :**
- `useCallback` : Hook de mémorisation d'une fonction.
- `() =>` : fonction à mémoriser.
- `Instructions` : opérations exécutées par la fonction.
- `[dependances]` : valeurs utilisées par la fonction.

 4. Fonctionnement de useCallback

1. Au premier rendu, React mémorise la fonction.
2. Lors d'un nouveau rendu, React vérifie les dépendances.
3. Si les dépendances n'ont pas changé, React conserve la même référence.
4. Si une dépendance change, React retourne une nouvelle fonction.

 5. Avantages et limites

**Avantages :**
- Conserve une référence stable.
- Évite certaines recréations de fonctions.
- Peut optimiser les composants enfants avec `React.memo`.

**Limites :**
- Ne doit pas être utilisé systématiquement.
- Ajoute de la complexité au code.
- N'améliore pas automatiquement les performances.

---

 Partie 3 : Différence entre useMemo et useCallback

| useMemo | useCallback |
|---|---|
| Mémorise une valeur | Mémorise une fonction |
| Retourne le résultat du calcul | Retourne la fonction |
| Optimise les calculs | Stabilise les références des fonctions |

 Conclusion

`useMemo` et `useCallback` sont deux Hooks React utilisés pour optimiser les performances.

- `useMemo` permet de mémoriser le résultat d'un calcul.
- `useCallback` permet de mémoriser une fonction.

Leur utilisation dépend du besoin et ils ne doivent pas être utilisés systématiquement.