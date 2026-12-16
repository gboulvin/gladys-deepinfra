# DeepInfra

Utilisez les modèles ouverts à bas coût de DeepInfra (Llama, Qwen, DeepSeek...) comme fournisseur d'IA de Gladys Assistant.

## Installation

1. Dans Gladys, ouvrez **Intégrations**, puis le store des intégrations externes.
2. Cherchez **DeepInfra** et cliquez sur **Installer**.
3. Attendez le démarrage du conteneur : l'intégration apparaît dans la liste.

## Configuration

1. Créez une clé d'API sur [deepinfra.com](https://deepinfra.com) (tableau de bord, **API keys**).
2. Ouvrez l'onglet **Configuration** de l'intégration et collez-la dans **Clé d'API**.
3. Au besoin, changez le **modèle de conversation** (il doit gérer les outils), le **modèle rapide** qui détermine l'intention, et la **température**.
4. Enregistrez, puis sélectionnez DeepInfra comme fournisseur d'IA dans les réglages IA de Gladys.

## Utilisation

Une fois sélectionné, toutes les requêtes d'IA de Gladys (chat, routeur d'intentions, création de scènes, résumé hebdomadaire) passent par DeepInfra. Les appels sont facturés par DeepInfra. Le fournisseur voit vos messages et les états d'appareils utiles à la réponse.

Cette intégration n'a ni appareils, ni déclencheurs, ni actions de scène, ni widgets : c'est uniquement un fournisseur d'IA.

## Aide

Une question ou un problème ? Demandez sur le [forum de la communauté Gladys](https://community.gladysassistant.com) ou ouvrez un ticket sur le [dépôt GitHub](https://github.com/gboulvin/gladys-deepinfra/issues).
