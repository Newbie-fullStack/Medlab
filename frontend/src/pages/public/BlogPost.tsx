import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock, Calendar, Share2, Bookmark, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { OptimizedImage } from '@/components/ui/OptimizedImage'

interface BlogArticle {
  slug: string
  title: string
  category: string
  categoryColor: string
  readTime: string
  date: string
  image: string
  content: string
  author: string
  tags: string[]
}

const blogArticles: BlogArticle[] = [
  {
    slug: 'comprendre-nfs-hemogramme',
    title: 'Comment lire et comprendre votre NFS (hémogramme) ?',
    category: 'Éducation',
    categoryColor: 'bg-teal-500',
    readTime: '5 min',
    date: '15 Mai 2024',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=80',
    author: 'Dr. Amal Benali',
    tags: ['NFS', 'hémogramme', 'sang', 'analyse'],
    content: `
## Qu'est-ce que la NFS ?

La **Numération Formule Sanguine (NFS)**, aussi appelée hémogramme, est l'analyse de sang la plus couramment prescrite en biologie médicale. Elle permet d'évaluer la composition du sang et de détecter d'éventuelles anomalies.

## Les paramètres principaux

### 1. Les globules rouges (GR ou RBC)

**Valeurs normales :**
- Hommes : 4,5 à 5,5 millions/mm³
- Femmes : 4,0 à 5,0 millions/mm³

**À quoi servent-ils ?** Les globules rouges transportent l'oxygène des poumons vers tous les tissus de l'organisme.

**Signification des anomalies :**
- **Trop bas** : anémie (fatigue, essoufflement)
- **Trop élevé** : polyglobulie (risque de caillots)

### 2. L'hémoglobine (Hb)

**Valeurs normales :**
- Hommes : 13,5 à 17,5 g/dL
- Femmes : 12,0 à 16,0 g/dL

L'hémoglobine est la protéine contenue dans les globules rouges qui fixe l'oxygène.

### 3. L'hématocrite (Ht)

**Valeurs normales :**
- Hommes : 40% à 52%
- Femmes : 36% à 48%

Représente le pourcentage du volume sanguin occupé par les globules rouges.

### 4. Les globules blancs (GB ou WBC)

**Valeurs normales :** 4 000 à 10 000/mm³

Les globules blancs sont les soldats du système immunitaire :
- **Polynucléaires neutrophiles** : combattent les bactéries
- **Lymphocytes** : défense antivirale et immune
- **Éosinophiles** : allergènes et parasites
- **Monocytes** : nettoyage cellulaire

**Signification :**
- **Leucocytose** (GB élevés) : infection bactérienne, inflammation, stress
- **Leucopénie** (GB bas) : infection virale, problème de moelle osseuse

### 5. Les plaquettes

**Valeurs normales :** 150 000 à 450 000/mm³

Les plaquettes permettent la coagulation sanguine. Un taux bas peut entraîner des saignements.

## Quand consulter un médecin ?

Consultez rapidement si :
- Hémoglobine < 8 g/dL (anémie sévère)
- Globules blancs > 20 000/mm³ (infection majeure)
- Plaquettes < 50 000/mm³ (risque hémorragique)
- Taux anormaux persistant dans le temps

## Conseils pour une analyse fiable

1. **À jeun** : 8-12h sans manger (eau autorisée)
2. **Éviter le sport intense** 48h avant
3. **Signaler les médicaments** pris (anticoagulants, aspirine...)
4. **Rester hydraté** pour faciliter le prélèvement

*Cet article est fourni à titre informatif. Consultez toujours un professionnel de santé pour interpréter vos résultats.*
    `
  },
  {
    slug: 'diabete-bilans-biologiques',
    title: 'Diabète : quels bilans biologiques surveiller régulièrement ?',
    category: 'Maladies chroniques',
    categoryColor: 'bg-amber-500',
    readTime: '7 min',
    date: '10 Mai 2024',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80',
    author: 'Dr. Karim Fassi',
    tags: ['diabète', 'HbA1c', 'glycémie', 'suivi'],
    content: `
## Pourquoi surveiller son diabète ?

Le diabète est une maladie chronique qui nécessite un **suivi biologique régulier** pour prévenir les complications. Un bon contrôle glycémique réduit les risques cardiovasculaires, rénales et oculaires.

## Les bilans essentiels

### 1. Glycémie à jeun

**Valeurs cibles pour un diabétique :**
- **Bien contrôlé** : < 1,26 g/L (7,0 mmol/L)
- **À améliorer** : 1,26-1,80 g/L
- **Mal contrôlé** : > 1,80 g/L

**Fréquence** : À chaque consultation (tous les 3-6 mois)

### 2. HbA1c (Hémoglobine glyquée)

**Le marqueur de référence !** C'est la moyenne de votre glycémie sur 3 mois.

**Valeurs cibles :**
- **Diabète type 1** : < 7%
- **Diabète type 2** : < 6,5-7% selon l'âge et les comorbidités
- **Prédiabète** : 5,7% à 6,4%

**Fréquence** : Tous les 3-6 mois

### 3. Microalbuminurie

Détecte les **lésions rénales précoces** avant que les urines ne deviennent anormales à l'œil nu.

**Valeurs :**
- **Normale** : < 30 mg/24h
- **Anormale** : > 30 mg/24h = risque de néphropathie

**Fréquence** : 1 fois par an minimum

### 4. Créatinine et DFG (Débit de Filtration Glomérulaire)

Évaluent la **fonction rénale**.

**DFG cible :** > 60 mL/min (stade 1-2)

### 5. Bilan lipidique

Le diabète augmente le risque cardiovasculaire :
- **LDL (mauvais cholestérol)** : < 1,0 g/L si risque élevé
- **HDL (bon cholestérol)** : > 0,40 g/L (H), > 0,50 g/L (F)
- **Triglycérides** : < 1,5 g/L

### 6. Bilan hépatique

Les **transaminases** (ASAT, ALAT) surveillent le foie, particulièrement important si vous prenez des statines ou si vous avez un foie gras.

### 7. NFS (Numération Formule Sanguine)

Certains médicaments peuvent affecter la moelle osseuse.

## Fréquence des contrôles recommandée

| Bilan | Fréquence |
|-------|-----------|
| HbA1c | Tous les 3-6 mois |
| Glycémie à jeun | À chaque visite |
| Microalbuminurie | 1x/an |
| Créatinine/DFG | 1-2x/an |
| Bilan lipidique | 1-2x/an |
| Bilan hépatique | 1x/an |
| NFS | Si traitement modifiant |

## Le bilan complet du diabétique

**Chez MEDLAB Maroc**, nous proposons un **Pack Suivi Diabète** incluant :
- Glycémie + HbA1c
- Microalbuminurie
- Créatinine + DFG
- Bilan lipidique complet
- Bilan hépatique
- NFS

**Tarif préférentiel** avec rendez-vous en ligne et résultats en 24h.

## Conseils pratiques

1. **Faites vos prises de sang le matin** pour les jeûnes
2. **Gardez un carnet** de vos résultats pour voir l'évolution
3. **Apportez votre traitement** lors du prélèvement
4. **Signalez tout changement** de santé à votre médecin

*Un diabète bien contrôlé = une vie normale !*
    `
  },
  {
    slug: 'tsh-t3-t4-guide-complet',
    title: 'TSH, T3, T4 : le guide complet du bilan thyroïdien',
    category: 'Hormonologie',
    categoryColor: 'bg-violet-500',
    readTime: '6 min',
    date: '5 Mai 2024',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&q=80',
    author: 'Dr. Fatima Zahra',
    tags: ['thyroïde', 'TSH', 'T3', 'T4', 'hormones'],
    content: `
## La thyroïde : une glande essentielle

La **thyroïde** est une petite glande en forme de papillon située au cou qui produit des hormones régulant le métabolisme de tout l'organisme. Un déséquilibre thyroïdien affecte l'énergie, le poids, la température corporelle et même l'humeur.

## Les marqueurs du bilan thyroïdien

### 1. TSH (Thyroid Stimulating Hormone)

**L'hormone la plus importante à doser !**

Produite par l'hypophyse, elle stimule la thyroïde. C'est le marqueur de référence pour le dépistage.

**Valeurs normales :** 0,4 à 4,0 mUI/L (milieux internationaux)
- **Valeurs optimales** : 1,0 à 2,5 mUI/L

**Interprétation :**
- **TSH élevée + T4 basse** = Hypothyroïdie (thyroïde paresseuse)
- **TSH basse + T4 élevée** = Hyperthyroïdie (thyroïde trop active)
- **TSH normale** = Fonction thyroïdienne normale

### 2. T4 Libre (Thyroxine)

C'est l'hormone thyroïdienne la plus abondante (90% de la sécrétion).

**Valeurs normales :** 10 à 20 pmol/L

**Signification :**
- **Basse** : Hypothyroïdie
- **Élevée** : Hyperthyroïdie

### 3. T3 Libre (Triiodothyronine)

Hormone active à l'action rapide, responsable des effets métaboliques.

**Valeurs normales :** 3,5 à 6,5 pmol/L

**À savoir :** Chez certaines personnes, la T3 peut être basse même si T4 et TSH sont normales (trouble de conversion).

### 4. Anticorps anti-TPO (Thyroperoxydase)

Marqueur des **maladies auto-immunes thyroïdiennes** :
- **Hashimoto** (hypothyroïdie auto-immune)
- **Basedow** (hyperthyroïdie auto-immune)

**Valeurs :**
- **Négatif** : < 10 UI/mL
- **Positif** : > 10 UI/mL = atteinte auto-immune

## Symptômes à surveiller

### Hypothyroïdie (TSH élevée)
- Fatigue intense
- Prise de poids inexpliquée
- Intolérance au froid
- Constipation
- Peau sèche
- Chute de cheveux
- Dépression

### Hyperthyroïdie (TSH basse)
- Palpitations, tachycardie
- Perte de poids malgré appétit
- Intolérance à la chaleur
- Tremblements
- Anxiété, irritabilité
- Insomnie
- Yeux exorbités (Basedow)

## Qui doit faire un bilan thyroïdien ?

- **Femmes +40 ans** (surtout après ménopause)
- **Antécédents familiaux** de thyroïdite
- **Grossesse** ou projet de grossesse
- **Symptômes** évoqués ci-dessus
- **Cholestérol élevé** rebelle au traitement
- **Infertilité** inexpliquée

## Préparation au bilan

1. **À jeun** (8-12h)
2. **Éviter les médicaments** interférant 48h avant (bêtabloquants, amiodarone...)
3. **Pas de biotine** (vitamine B8, contenue dans certains compléments) 48h avant car elle fausse les résultats
4. **Signaler une grossesse** : les valeurs normales changent

## Suivi et traitement

### Hypothyroïdie
- **Traitement** : Lévothyroxine (hormone synthétique T4)
- **Surveillance** : TSH tous les 6-8 semaines jusqu'à stabilisation, puis 1x/an
- **A vie** généralement

### Hyperthyroïdie
- **Options** : Antithyroïdiens de synthèse, iode radioactif, chirurgie
- **Surveillance** : Bilan complet tous les 1-2 mois initialement

## Pack Bilan Thyroïde MEDLAB

Notre pack complet inclut :
- TSH
- T4 Libre
- T3 Libre  
- Anticorps anti-TPO
- Anticorps anti-Tg

**Avec interprétation gratuite** par nos biologistes.

*Prenez soin de votre thyroïde, elle contrôle votre énergie vitale !*
    `
  },
  {
    slug: 'carence-vitamine-d-epidemie-maroc',
    title: 'Carence en vitamine D : épidémie silencieuse au Maroc',
    category: 'Nutrition',
    categoryColor: 'bg-rose-500',
    readTime: '4 min',
    date: '28 Avr 2024',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&q=80',
    author: 'Dr. Nadia Bennani',
    tags: ['vitamine D', 'carence', 'soleil', 'Maroc'],
    content: `
## Une carence très répandue

Au **Maroc**, malgré le soleil généreux, près de **70% de la population** souffre d'une carence en vitamine D. Ce paradoxe s'explique par nos modes de vie modernes : peu d'exposition au soleil, vêtements couvrants, et crèmes solaires excessives.

## Pourquoi la vitamine D est essentielle ?

La vitamine D n'est pas seulement une vitamine, c'est une **hormone** qui régule :

### 1. La santé osseuse
- Fixe le calcium sur les os
- Prévent l'ostéoporose et les fractures
- Essentielle pour la croissance des enfants

### 2. Le système immunitaire
- Réduit les infections respiratoires
- Modulation de la réponse immune
- Potentiellement protectrice contre les maladies auto-immunes

### 3. La santé musculaire
- Prévient les chutes chez les personnes âgées
- Réduit les douleurs musculaires inexpliquées

### 4. Le système cardiovasculaire
- Régule la tension artérielle
- Potentiellement protectrice contre les maladies cardiaques

### 5. L'humeur et le cerveau
- Carence associée à la dépression saisonnière
- Potentiellement protectrice contre les démences

## Les signes d'une carence

Souvent **silencieuse**, mais peut se manifester par :
- **Fatigue chronique** inexpliquée
- **Douleurs osseuses** (notamment bassin, tibia)
- **Douleurs musculaires** et crampes
- **Chutes de cheveux** diffuses
- **Dépression** légère ou humeur dépressive
- **Entorses** fréquentes
- **Troubles du sommeil**

## Facteurs de risque au Maroc

- **Vêtements couvrants** (limitent l'exposition UVB)
- **Vie sédentaire** (bureau, intérieur)
- **Peau mate** (synthèse cutanée moins efficace)
- **Âge avancé** (peau moins efficace avec l'âge)
- **Obésité** (vitamine D stockée dans les graisses)
- **Grossesse** et allaitement
- **Régime végétalien strict**

## Comment doser la vitamine D ?

Le dosage se fait par prise de sang : **25-OH vitamine D** (calcidiol).

**Interprétation des résultats :**

| Niveau | Statut |
|--------|--------|
| < 10 ng/mL | Carence sévère |
| 10-20 ng/mL | Insuffisance |
| 20-30 ng/mL | Insuffisance légère |
| 30-50 ng/mL | Optimal |
| 50-100 ng/mL | Cible thérapeutique |
| > 100 ng/mL | Trop élevé (toxicité) |

## Stratégies pour corriger la carence

### 1. Exposition solaire
- **15-30 minutes** par jour, bras et jambes découvertes
- **Horaires** : 10h-15h (UVB maximaux)
- **Pas de protection solaire** pendant l'exposition thérapeutique
- **Attention** : ne pas brûler !

### 2. Alimentation
Sources alimentaires (apport limité) :
- **Poissons gras** : sardine, maquereau, saumon
- **Jaunes d'œufs**
- **Champignons** exposés au UV
- **Lait et yaourts** enrichis

### 3. Supplémentation

**Protocoles courants :**

| Carence | Posologie |
|-----------|-----------|
| Sévère (<10) | 100 000 UI/semaine x 4 semaines, puis 50 000 UI/mois |
| Modérée (10-20) | 50 000 UI/semaine x 8 semaines, puis entretien |
| Entretien | 25 000 à 50 000 UI/mois |

**Formes disponibles :**
- Vitamine D3 (cholécalciférol) : préférable
- Vitamine D2 (ergocalciférol) : alternative végétale

## Suivi du traitement

- **Contrôle** à 2-3 mois après début du traitement
- **Objectif** : atteindre 30-50 ng/mL
- **Maintenance** : dosage annuel une fois stabilisé

## Précautions

- **Hypercalcémie** possible si surdosage (nausées, soif, confusion)
- **Interactions** : certains médicaments (anticonvulsivants, corticoïdes)
- **Maladies** : sarcoidose, hyperparathyroïdie (contre-indications)

## Dépistage MEDLAB Maroc

Nous proposons le **Pack Vitamine D** :
- Dosage 25-OH vitamine D
- Dosage Calcémie
- Dosage Phosphorémie
- Dosage PTH (hormone parathyroïde)

**Résultats en 24h**, avec interprétation et conseils personnalisés.

*Exposez-vous au soleil, c'est gratuit et c'est bon pour la santé ! ☀️*
    `
  },
  {
    slug: 'cholestérol-bon-mauvais-comprendre',
    title: 'Cholestérol : comprendre le bon et le mauvais',
    category: 'Éducation',
    categoryColor: 'bg-teal-500',
    readTime: '5 min',
    date: '20 Avr 2024',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80',
    author: 'Dr. Omar Idrissi',
    tags: ['cholestérol', 'HDL', 'LDL', 'triglycérides', 'cœur'],
    content: `
## Le cholestérol : ami ou ennemi ?

Le **cholestérol** est essentiel à la vie : il entre dans la composition des membranes cellulaires, des hormones, et de la vitamine D. Mais un excès, particulièrement du "mauvais" cholestérol, augmente le risque cardiovasculaire.

## Les différents types de cholestérol

### LDL : Le "mauvais" cholestérol

La **LDL (Low Density Lipoprotein)** transporte le cholestérol des foie vers les cellules.

**Problème :** En excès, il se dépose dans les parois des vaisseaux sanguins, formant des **plaques d'athérome** qui rétrécissent les artères.

**Valeurs cibles :**

| Profil | Objectif LDL |
|--------|--------------|
| Faible risque | < 1,6 g/L |
| Risque modéré | < 1,3 g/L |
| Risque élevé (diabète) | < 1,0 g/L |
| Très haut risque | < 0,7 g/L |

### HDL : Le "bon" cholestérol

La **HDL (High Density Lipoprotein)** ramène le cholestérol excédentaire vers le foie pour élimination.

**Protection :** Elle nettoie les vaisseaux et réduit l'inflammation.

**Valeurs :**
- **Hommes** : > 0,40 g/L
- **Femmes** : > 0,50 g/L
- **Optimal** : > 0,60 g/L (protecteur)

### Triglycérides

Ce sont des **graisses** stockées dans le corps. Taux élevés = risque pancréatite et cardiovasculaire.

**Valeurs :**
- **Normal** : < 1,5 g/L
- **Élevé** : 1,5-2,0 g/L
- **Très élevé** : > 2,0 g/L

### Cholestérol total

Somme de tous les cholestérols. Moins pertinent seul car HDL protecteur peut masquer LDL élevé.

**Valeur :** < 2,0 g/L (mais regarder surtout LDL et HDL)

## Quand faire un bilan lipidique ?

- **Dépistage** : Hommes >40 ans, Femmes >50 ans ou ménopausées
- **Antécédents familiaux** de cholestérol ou maladies cardiaques précoces
- **Surpoids/obésité**, sédentarité
- **Diabète**, hypertension
- **Tabagisme**
- **Suivi** : tous les 3-6 mois sous traitement

## Facteurs influençant le cholestérol

### Ce qui augmente le mauvais cholestérol :
- **Alimentation** : graisses saturées (viande rouge, fromage), trans (friture industrielle), sucre raffiné
- **Sédentarité**
- **Surpoids** (surtout tour de taille élevé)
- **Tabagisme**
- **Stress chronique**
- **Âge** (augmente avec l'âge)
- **Génétique** (hypercholestérolémie familiale)

### Ce qui augmente le bon cholestérol :
- **Activité physique** régulière (30 min/jour)
- **Perte de poids** modérée
- **Arrêt du tabac**
- **Alimentation** : oméga-3 (poissons gras), fibres (légumineuses, fruits), fruits rouges
- **Verre de vin rouge** (avec modération)

## Traitement naturel avant médicaments

**Essayez d'abord pendant 3-6 mois :**

1. **Régime méditerranéen** : huile d'olive, poissons, légumes, fruits
2. **30 min d'exercice** modéré par jour (marche rapide, vélo)
3. **Perte de poids** : 5-10% du poids suffit
4. **Arrêt tabac**
5. **Gestion du stress** : yoga, méditation

## Quand prendre des statines ?

Les **statines** (simvastatine, atorvastatine, rosuvastatine...) sont prescrites si :
- LDL > 1,9 g/L malgré hygiène de vie
- LDL > 1,0 g/L avec antécédents cardiovasculaires
- LDL > 0,7 g/L avec diabète + autres facteurs

**Surveillance** : bilan hépatique tous les 6 mois

## Le bilan lipidique complet

Chez **MEDLAB Maroc**, notre pack inclut :
- Cholestérol total
- HDL
- LDL (calculé ou direct)
- Triglycérides
- Rapport total/HDL
- ApoB (marqueur avancé disponible)

**À jeun 12h** pour les triglycérides.

*Votre cœur vous remerciera d'avoir pris soin de votre cholestérol ! ❤️*
    `
  },
  {
    slug: 'anemie-fer-symptomes-traitement',
    title: 'Anémie : causes, symptômes et traitement',
    category: 'Maladies chroniques',
    categoryColor: 'bg-amber-500',
    readTime: '6 min',
    date: '15 Avr 2024',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80',
    author: 'Dr. Leila Moussaoui',
    tags: ['anémie', 'fer', 'fatigue', 'sang', 'globules rouges'],
    content: `
## Qu'est-ce que l'anémie ?

L'**anémie** est une diminution du taux d'hémoglobine dans le sang, qui réduit la capacité du sang à transporter l'oxygène vers les tissus. C'est l'affection hématologique la plus fréquente dans le monde.

## Les différents types d'anémie

### 1. Anémie ferriprive (par carence en fer)
**La plus fréquente** - représente 50% des anémies.

**Causes :**
- Règles abondantes (ménorragies)
- Grossesse et allaitement
- Alimentation pauvre en fer
- Saignements digestifs (ulcères, hémorroïdes)
- Absorption diminuée (maladie cœliaque, gastrite)

### 2. Anémie par carence en vitamine B12
**Causes :**
- Régime végétalien strict
- Maladie de Biermer (anémie pernicieuse)
- Médicaments (inhibiteurs de la pompe à protons)
- Chirurgie gastrique

### 3. Anémie par carence en folates (B9)
**Causes :**
- Alcoolisme
- Grossesse (besoins augmentés)
- Dialyse
- Médicaments (méthotrexate)

### 4. Anémies hémolytiques
Destruction accélérée des globules rouges.

### 5. Anémies d'origine médullaire
Production insuffisante (cancer, aplasie, insuffisance rénale).

## Symptômes de l'anémie

### Les signes communs :
- **Fatigue intense** et asthénie
- **Pâleur** des muqueuses et de la peau
- **Essoufflement** au moindre effort
- **Vertiges** et malaises
- **Palpitations** cardiaques
- **Céphalées** fréquentes
- **Hypothermie** (sensation de froid)

### Signes spécifiques selon le type :

**Carence en fer :**
- Ongles fragiles, striés ou en cuillère
- Chute de cheveux
- Glossite (langue lisse et douloureuse)
- Envies de manger des substances non nutritives (pagophagie)

**Carence en B12 :**
- Fourmillements dans les mains et pieds
- Troubles de la mémoire
- Troubles de l'équilibre
- Langue rouge et douloureuse

## Diagnostic : les examens

### Bilan initial :
1. **NFS** : hémoglobine, hématocrite, VGM (volume globulaire moyen)
2. **Ferritine** : stock de fer
3. **Transferrine et coefficient de saturation**

### Bilan complémentaire si besoin :
- **Vitamine B12** et **folates**
- **Reticulocytes** (jeunes globules rouges)
- **CRP** (inflammation)
- **Bilan hépatique et rénal**
- **Sonde digestive** si saignement suspecté
- **Test de Schilling** (absorption B12)

## Interprétation des résultats

| Paramètre | Valeurs | Signification |
|-----------|---------|---------------|
| Hémoglobine | < 12 g/dL (F) < 13 g/dL (H) | Anémie |
| Ferritine | < 15 ng/mL | Carence en fer |
| VGM | < 80 fL | Microcytaire (fer) |
| VGM | > 100 fL | Macrocytaire (B12/folates) |
| B12 | < 200 pg/mL | Carence B12 |
| Folates | < 3 ng/mL | Carence folates |

## Traitement de l'anémie

### Anémie ferriprive

**1. Supplémentation orale**
- Sels ferreux : 100-200 mg/jour de fer élémentaire
- **Conseils** : à jeun, avec vitamine C (jus d'orange), éviter café/thé/calcium 2h autour

**2. Alimentation**
- ** riches en fer héminique** : viande rouge, foie, moules
- **Riches en fer non-héminique** : lentilles, épinards, tofu (absorption ↓)

**3. Traitement de la cause**
- Règles abondantes : consultez un gynécologue
- Saignement digestif : endoscopie nécessaire

**Durée** : 3-6 mois minimum après normalisation pour reconstituer les stocks.

### Carence en B12
- **Injections IM** : 1000 μg par semaine x 4, puis mensuel à vie
- Ou supplémentation orale à haute dose si absorption conservée

### Carence en folates
- **Acide folique** : 5 mg/jour pendant 4 mois
- **Prévention grossesse** : 0,4 mg/jour avant conception et pendant 3 mois

## Alimentation anti-anémie

### Aliments les plus riches en fer :
1. Foie de bœuf (6 mg/100g)
2. Huîtres et moules (12 mg/100g)
3. Lentilles cuites (3,3 mg/100g)
4. Épinards (2,7 mg/100g)
5. Bœuf maigre (2,6 mg/100g)

### Astuces pour meilleure absorption :
- **Manger** fer non-héminique + vitamine C
- **Exemple** : lentilles + poivron/tomate
- **Éviter** thé/café 1h avant et après les repas riches en fer

## Quand consulter ?

**Urgence** si :
- Hémoglobine < 8 g/dL
- Perte de connaissance
- Douleur thoracique
- SOA (shortness of air) sévère

**Consultation rapide** si :
- Fatigue inexpliquée persistante
- Pâleur nouvelle
- Règles excessivement abondantes
- Selles noires (saignement digestif)

## Prévention

- **Bilan prénuptial** avec ferritine
- **Surveillance grossesse** : fer + folates systématiques
- **Régime végétarien** : supplémentation B12 obligatoire
- **Dépistage** des saignements occultes après 50 ans

## Pack Anémie MEDLAB

Bilan complet incluant :
- NFS complète
- Ferritine
- Profil martial complet
- Vitamine B12
- Folates
- Reticulocytes
- CRPC

Avec interprétation détaillée et conseils personnalisés.

*Ne laissez pas l'anémie vous vider de votre énergie, un simple bilan peut tout changer !*
    `
  }
]

export default function BlogPost() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const article = blogArticles.find(a => a.slug === slug)

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl font-bold text-navy mb-4">Article non trouvé</h1>
          <p className="text-gray-600 mb-6">L'article que vous recherchez n'existe pas.</p>
          <Button onClick={() => navigate('/blog')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour au Blog
          </Button>
        </div>
      </div>
    )
  }

  const relatedArticles = blogArticles
    .filter(a => a.slug !== article.slug && a.category === article.category)
    .slice(0, 2)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px]">
        <OptimizedImage
          src={article.image}
          alt={article.title}
          className="absolute inset-0 w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent" />
        
        <div className="absolute inset-0 container mx-auto px-4 flex flex-col justify-end pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link 
              to="/blog" 
              className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour aux articles
            </Link>
            
            <span className={`inline-block px-3 py-1 rounded-full text-white text-sm font-medium mb-4 ${article.categoryColor}`}>
              {article.category}
            </span>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-4xl mb-4">
              {article.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-white/80">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {article.date}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {article.readTime}
              </span>
              <span>Par {article.author}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            {/* Share & Bookmark */}
            <div className="flex justify-between items-center mb-8 pb-8 border-b border-gray-100">
              <div className="flex gap-2">
                {article.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-sm">
                    #{tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <button className="p-2 text-gray-400 hover:text-teal-600 transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-teal-600 transition-colors">
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Article Content */}
            <div 
              className="prose prose-lg max-w-none prose-headings:text-navy prose-headings:font-bold prose-a:text-teal-600 prose-strong:text-navy prose-table:border-collapse prose-td:border prose-td:p-3 prose-th:bg-teal-50 prose-th:p-3 prose-th:font-semibold"
              dangerouslySetInnerHTML={{ 
                __html: article.content
                  .replace(/## (.*)/g, '<h2 class="text-2xl font-bold text-navy mt-8 mb-4">$1</h2>')
                  .replace(/### (.*)/g, '<h3 class="text-xl font-semibold text-navy mt-6 mb-3">$1</h3>')
                  .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                  .replace(/\n\n/g, '</p><p class="mb-4 text-gray-700 leading-relaxed">')
                  .replace(/^/, '<p class="mb-4 text-gray-700 leading-relaxed">')
                  .replace(/$/, '</p>')
                  .replace(/<p class="mb-4 text-gray-700 leading-relaxed"><h/g, '<h')
                  .replace(/<\/h2><\/p>/g, '</h2>')
                  .replace(/<\/h3><\/p>/g, '</h3>')
                  .replace(/<p class="mb-4 text-gray-700 leading-relaxed"><table/g, '<table')
                  .replace(/<\/table><\/p>/g, '</table>')
                  .replace(/<p class="mb-4 text-gray-700 leading-relaxed"><ul/g, '<ul')
                  .replace(/<\/ul><\/p>/g, '</ul>')
                  .replace(/<li>(.*?)<\/li>/g, '<li class="mb-2 text-gray-700">$1</li>')
              }}
            />

            {/* CTA */}
            <div className="mt-12 p-6 bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl text-white">
              <h3 className="text-xl font-bold mb-2">Besoin d'analyses médicales ?</h3>
              <p className="mb-4 opacity-90">
                MEDLAB Maroc vous accompagne avec des analyses fiables et des résultats en 24h.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact">
                  <Button className="bg-white text-teal-600 hover:bg-white/90">
                    Prendre rendez-vous
                  </Button>
                </Link>
                <Link to="/services">
                  <Button variant="ghost" className="text-white hover:bg-white/20">
                    Nos services
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-navy mb-6">Articles similaires</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {relatedArticles.map(related => (
                  <Link 
                    key={related.slug}
                    to={`/blog/${related.slug}`}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
                  >
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={related.image} 
                        alt={related.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <span className={`inline-block px-3 py-1 rounded-full text-white text-xs font-medium mb-2 ${related.categoryColor}`}>
                        {related.category}
                      </span>
                      <h4 className="font-bold text-navy mb-2 line-clamp-2">{related.title}</h4>
                      <span className="text-teal-600 text-sm font-medium flex items-center">
                        Lire l'article <ChevronRight className="w-4 h-4 ml-1" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
