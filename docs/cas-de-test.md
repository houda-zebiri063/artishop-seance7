# Cas de test · Panier ArtiShop

Règles de Nadia (PO) : quantité de 1 au stock (tajine de Safi : 250 MAD, stock 12) ; livraison selon la ville (Rabat 35 MAD), offerte dès 1 000 MAD après remise ; RAMADAN20 retire 20 %.

| ID | Objectif / Description | Données | Résultat attendu |
| --- | --- | --- | --- |
| TC01 | Quantité, limite basse invalide | quantité 0, stock 12 | erreur (`RangeError` : quantité invalide) |
| TC02 | Quantité, limite basse valide | quantité 1, stock 12 | accepté |
| TC03 | Quantité, limite haute valide | quantité 12, stock 12 | accepté |
| TC04 | Quantité, limite haute invalide | quantité 13, stock 12 | erreur (`RangeError` : stock insuffisant) |
| TC05 | Livraison payante sous 1 000 MAD | 2 tajines à 250 MAD, ville : Rabat | 535 MAD (`500 + 35`) |
| TC06 | Livraison offerte dès 1 000 MAD | 4 tajines à 250 MAD, ville : Rabat | 1 000 MAD (`1000 + 0`) |
| TC07 | RAMADAN20 appliqué une seule fois | 2 tajines à 250 MAD, ville : Rabat, codes : `["RAMADAN20", "RAMADAN20"]` | 435 MAD (`500 × 0,8 + 35`) |