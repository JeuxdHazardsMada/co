AVIATOR PREDICTOR PRO — STEP 8
Demandes de paiement Premium (validation manuelle)

FICHIERS
- client/src/App.jsx : formulaire de demande et historique personnel.
- client/src/step6.css : styles ajoutés au formulaire et à l'historique.
- database/payment-requests-step8.sql : table et règles RLS.

INSTALLATION
1. Appliquer les trois fichiers de ce patch sur le projet déjà préparé avec le patch Step 7.
2. Dans Supabase SQL Editor, exécuter database/payment-requests-step8.sql.
3. Déployer le frontend.
4. Pour qu'un administrateur examine les demandes dans Supabase, son utilisateur doit avoir app_metadata.role = 'admin'. Ne pas utiliser user_metadata pour ce rôle.

SÉCURITÉ / LIMITES
- Ce module enregistre uniquement une déclaration de paiement et sa référence. Il n'encaisse pas d'argent et ne vérifie pas le paiement auprès d'un opérateur.
- Ne communiquez aucune instruction de paiement avant d'avoir défini officiellement les tarifs et coordonnées de réception.
- Une demande approuvée dans la table ne donne pas automatiquement Premium. Après vérification effective du paiement, l'administrateur doit activer/mettre à jour user_memberships depuis un environnement de confiance.
- Le rôle admin doit être attribué uniquement côté serveur / Supabase sécurisé.

CORRECTION INCLUSE
- Suppression de l'import step7.css inexistant : les styles Step 7/8 sont regroupés dans step6.css.
