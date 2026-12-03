# Ce que dit la recherche sur l'apprentissage, et comment l'app l'applique

Objectif : maîtriser l'intégralité du Book 1 (Quantitative Methods, Economics, Corporate Issuers) et s'en souvenir le jour de l'examen, pas seulement le lendemain de la lecture. Ce document résume les résultats les plus solides de la psychologie cognitive et explique, pour chacun, la décision de conception qui en découle.

## 1. Les deux techniques qui dominent tout le reste

**Dunlosky, Rawson, Marsh, Nathan & Willingham (2013)**, *Improving Students' Learning With Effective Learning Techniques* (Psychological Science in the Public Interest, 14(1), 4–58). Revue de 10 techniques d'étude courantes. Seules deux obtiennent une utilité « élevée » : **le test de soi (practice testing)** et **la pratique espacée (distributed practice)**. L'interrogation élaborative, l'auto-explication et la pratique entrelacée sont jugées « modérées ». Relire et surligner, les deux méthodes les plus utilisées par les étudiants, sont jugées « faibles ».

**Roediger & Karpicke (2006)**, *Test-Enhanced Learning* (Psychological Science). Après une semaine, ceux qui s'étaient testés retenaient nettement plus que ceux qui avaient relu, alors que les relecteurs se sentaient plus confiants. **Rowland (2014)**, méta-analyse de l'effet test (Psychological Bulletin) : effet robuste, plus fort quand la réponse doit être produite (rappel) que reconnue (QCM).

**Cepeda et al. (2006, 2008)** : méta-analyse et étude à grande échelle sur l'espacement. L'intervalle optimal entre deux révisions augmente avec la durée pendant laquelle on veut retenir l'information (environ 10 à 20 % du délai de rétention).

→ **Dans l'app** : la lecture n'est qu'une étape courte. L'essentiel du temps se passe à récupérer l'information de mémoire (rappel libre, cartes, QCM, calculs), avec un planning espacé calculé automatiquement. Les cartes demandent de produire la réponse avant de la voir.

## 2. Planifier les révisions : FSRS

Les intervalles fixes (J+1, J+3, J+7…) sont une approximation. **FSRS** (Free Spaced Repetition Scheduler, Jarrett Ye, 2022, aujourd'hui intégré à Anki) modélise chaque carte avec trois variables : difficulté (D), stabilité (S, le nombre de jours pour que la probabilité de rappel tombe à 90 %) et récupérabilité (R, la probabilité de se souvenir maintenant). Sur les benchmarks publics de l'Open Spaced Repetition project, il prédit mieux l'oubli que SM-2, l'algorithme historique d'Anki.

→ **Dans l'app** : moteur FSRS (poids par défaut publiés de FSRS v4.5/5), rétention cible réglable (90 % par défaut, 0,85–0,95). Chaque réponse est notée Raté / Difficile / Bien / Facile. Si la date d'examen est saisie, les intervalles sont plafonnés pour qu'aucune carte ne « sorte » du planning après l'examen.

## 3. Réapprentissage successif (successive relearning)

**Rawson & Dunlosky (2011, 2013, 2022)** ; **Higham et al. (2022)**. Combiner test et espacement : à chaque session, on répète chaque élément jusqu'à le réussir (critère), puis on recommence lors de plusieurs sessions espacées. Dans leurs études, une seule session de réapprentissage augmente fortement la rétention, et ajouter des répétitions dans la première session est moins rentable que d'ajouter des sessions espacées.

→ **Dans l'app** : une carte ratée revient dans la même session jusqu'à être réussie (critère = 1 rappel correct par session). Un module n'est considéré « maîtrisé » qu'après **3 sessions espacées réussies** sur ses cartes, pas après une bonne journée.

## 4. Se poser des questions avant de lire : l'effet prétest

**Richland, Kornell & Kao (2009)** ; méta-analyse de **St. Hilaire et al. (2024, Psychonomic Bulletin & Review)** : effet moyen g ≈ 0,54 sur le contenu prétesté, plus fort quand on doit générer une réponse que simplement lire la question. **Pan & Carpenter (2023)** : l'effet tient même quand presque toutes les réponses au prétest sont fausses, à condition de voir les bonnes réponses ensuite.

→ **Dans l'app** : chaque module commence par 4–6 questions **avant** la lecture. Les erreurs sont attendues et ne comptent pas dans les stats.

## 5. Mélanger les sujets : la pratique entrelacée

**Rohrer, Dedrick, Hartwig & Cheung (2020)**, essai contrôlé randomisé préenregistré, 54 classes, 787 élèves : 61 % contre 38 % au test différé, d = 0,83. Mélanger des problèmes de types différents oblige à **choisir la bonne méthode**, ce que la pratique « en bloc » ne travaille jamais. C'est exactement la compétence exigée le jour du CFA, où les questions arrivent sans étiquette.

→ **Dans l'app** : une fois un module appris, ses cartes et questions sont mélangées avec celles des autres modules dans les sessions de révision. Le mode « Examen blanc » tire des questions de tout le livre sans indiquer le chapitre.

## 6. Comprendre plutôt qu'apprendre par cœur : élaboration et auto-explication

**Chi et al. (1989, 1994)** sur l'auto-explication ; **Pressley et al. (1987)** sur l'interrogation élaborative (« pourquoi est-ce vrai ? »). Expliquer avec ses propres mots les liens entre idées améliore la compréhension et le transfert.

→ **Dans l'app** : chaque module a des questions « Pourquoi ? / Et si ? » (cartes de type *why*) et un exercice de **rappel libre** : écrire tout ce dont on se souvient sur une page blanche, puis cocher les points clés retrouvés. Le rappel libre est la forme de test la plus exigeante, donc la plus efficace (Rowland, 2014).

## 7. Calculs : exemples résolus, puis estompage

**Sweller (charge cognitive)** ; **Renkl & Atkinson (2003)** sur l'estompage des exemples résolus. Pour un débutant, étudier un exemple résolu est plus efficace que résoudre seul ; puis il faut retirer progressivement l'aide.

→ **Dans l'app** : les modules quantitatifs ont des **générateurs de problèmes** (nombres aléatoires, infinis). Premier passage : solution détaillée visible étape par étape ; passages suivants : on répond d'abord, la solution n'apparaît qu'après.

## 8. Rétroaction, confiance et hypercorrection

**Butterfield & Metcalfe (2001)** : les erreurs commises **avec une forte confiance** sont mieux corrigées que les autres quand on reçoit le feedback (effet d'hypercorrection). **Kornell & Bjork** ; **Bjork (1994)** sur les « difficultés désirables » : ce qui paraît facile pendant l'étude (relire, réviser en bloc) donne une illusion de maîtrise.

→ **Dans l'app** : pour les QCM, on indique sa confiance avant de répondre. Les erreurs à forte confiance sont signalées et reprogrammées plus tôt. Chaque réponse est suivie d'une explication, y compris pourquoi les mauvaises options sont fausses.

## 9. Sommeil, durée des sessions, régularité

La consolidation se fait en partie pendant le sommeil (**Walker & Stickgold** ; **Diekelmann & Born, 2010**). Les sessions courtes et quotidiennes battent les longues sessions occasionnelles (effet d'espacement à l'échelle de la semaine).

→ **Dans l'app** : un plan du jour (révisions dues d'abord, puis nouveau module), un objectif quotidien réglable, un suivi des heures vers l'objectif de 400 h, et un rappel de faire les révisions avant le nouveau contenu.

## Ce que l'app évite volontairement

- Pas de surlignage ni de relecture passive comme activité principale (utilité faible, Dunlosky 2013).
- Pas d'apprentissage d'un module « en bloc » jusqu'à épuisement le même jour : mieux vaut arrêter au critère et revenir.
- Pas de note de maîtrise basée sur le ressenti seul : la maîtrise affichée vient des performances mesurées, le ressenti est affiché à côté pour repérer les illusions de compétence.

## Le cycle d'un module

1. **Prétest** (2–3 min) : questions avant la lecture.
2. **Lecture** : les pages du livre (affichées depuis ton PDF, en local) + la fiche de synthèse du module avec les questions « pourquoi ».
3. **Rappel libre** (5 min) : page blanche, puis checklist des points clés.
4. **Cartes** : apprentissage initial jusqu'au critère.
5. **Calculs** (modules quantitatifs) : exemples résolus puis problèmes.
6. **QCM** avec confiance.
7. **Révisions espacées** FSRS, entrelacées avec les autres modules, jusqu'à 3 sessions réussies → « maîtrisé ».

## Références principales

- Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). *Psychological Science in the Public Interest*, 14(1), 4–58.
- Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning. *Psychological Science*, 17(3), 249–255.
- Rowland, C. A. (2014). The effect of testing versus restudy on retention. *Psychological Bulletin*, 140(6), 1432–1463.
- Cepeda, N. J., et al. (2006). Distributed practice in verbal recall tasks. *Psychological Bulletin*, 132(3), 354–380. — Cepeda et al. (2008), *Psychological Science*, 19(11).
- Rawson, K. A., & Dunlosky, J. (2022). Successive relearning. *Current Directions in Psychological Science*.
- Higham, P. A., et al. (2022). The benefits of successive relearning on multiple learning outcomes. *Journal of Educational Psychology*.
- Richland, L. E., Kornell, N., & Kao, L. S. (2009). The pretesting effect. *Journal of Experimental Psychology: Applied*, 15(3), 243–257.
- St. Hilaire, K. J., et al. (2024). A meta-analytic review of the prequestion effect. *Psychonomic Bulletin & Review*, 31, 411–441.
- Pan, S. C., & Carpenter, S. K. (2023). Prequestioning and pretesting effects: a review. *Educational Psychology Review*.
- Rohrer, D., Dedrick, R. F., Hartwig, M. K., & Cheung, C.-N. (2020). A randomized controlled trial of interleaved mathematics practice. *Journal of Educational Psychology*, 112(1), 40–52.
- Chi, M. T. H., et al. (1994). Eliciting self-explanations improves understanding. *Cognitive Science*, 18(3).
- Renkl, A., & Atkinson, R. K. (2003). Structuring the transition from example study to problem solving. *Educational Psychologist*, 38(1).
- Butterfield, B., & Metcalfe, J. (2001). Errors committed with high confidence are hypercorrected. *JEP: Learning, Memory, and Cognition*, 27(6).
- Bjork, R. A. (1994). Memory and metamemory considerations in the training of human beings.
- Diekelmann, S., & Born, J. (2010). The memory function of sleep. *Nature Reviews Neuroscience*, 11, 114–126.
- Ye, J. (2022). FSRS — Open Spaced Repetition project (github.com/open-spaced-repetition).
