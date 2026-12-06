const { expect } = require("chai");
const { calculerTotal, verifierQuantite } = require("../../src/panier");

describe("Panier – calculerTotal et verifierQuantite", () => {
  let tajines;

  beforeEach(() => {
    // Fixture : panier commun réinitialisé avant chaque test (2 tajines à 250 MAD = 500 MAD)
    tajines = { price: 250, quantity: 2 };
  });

  // Exemple du cours : RAMADAN20 appliqué une fois
  it("applique RAMADAN20 (−20 %)", () => {
    // Arrange
    const options = { ville: "Rabat", codes: ["RAMADAN20"] };

    // Act : 500 × 0,8 + 35 (livraison Rabat)
    const total = calculerTotal([tajines], options);

    // Assert
    expect(total).to.equal(435);
  });

  // TC01 : Quantité, limite basse invalide (0) -> erreur
  it("TC01 : rejette une quantité nulle (limite basse invalide : 0)", () => {
    // Arrange
    const quantite = 0;
    const stock = 12;

    // Act & Assert
    expect(() => verifierQuantite(quantite, stock)).to.throw();
  });

  // TC02 : Quantité, limite basse valide (1) -> accepté
  it("TC02 : accepte une quantité de 1 (limite basse valide : 1)", () => {
    // Arrange
    const quantite = 1;
    const stock = 12;

    // Act & Assert
    expect(() => verifierQuantite(quantite, stock)).to.not.throw();
  });

  // TC03 : Quantité, limite haute valide (12) -> accepté
  it("TC03 : accepte une quantité égale au stock (limite haute valide : 12)", () => {
    // Arrange
    const quantite = 12;
    const stock = 12;

    // Act & Assert
    expect(() => verifierQuantite(quantite, stock)).to.not.throw();
  });

  // TC04 : Quantité, limite haute invalide (13) -> stock insuffisant / erreur
  it("TC04 : rejette une quantité supérieure au stock (limite haute invalide : 13)", () => {
    // Arrange
    const quantite = 13;
    const stock = 12;

    // Act & Assert
    expect(() => verifierQuantite(quantite, stock)).to.throw();
  });

  // TC05 : Livraison payante sous 1 000 MAD (2 tajines à 250, Rabat -> 535 MAD)
  it("TC05 : applique les frais de livraison sous 1 000 MAD (Rabat : 35 MAD)", () => {
    // Arrange : tajines (500 MAD) + livraison Rabat (35 MAD)
    const options = { ville: "Rabat" };

    // Act
    const total = calculerTotal([tajines], options);

    // Assert
    expect(total).to.equal(535);
  });

  // TC06 : Livraison offerte dès 1 000 MAD (4 tajines à 250, Rabat -> 1 000 MAD)
  it("TC06 : offre la livraison dès 1 000 MAD", () => {
    // Arrange : 4 tajines à 250 MAD = 1 000 MAD, livraison à Rabat offerte
    const quatreTajines = { price: 250, quantity: 4 };
    const options = { ville: "Rabat" };

    // Act
    const total = calculerTotal([quatreTajines], options);

    // Assert
    expect(total).to.equal(1000);
  });
 
  it("TC07 : n'applique RAMADAN20 qu'une seule fois", () => {
  const ligneTajines = { price: 250, quantity: 2 };
  const total = calculerTotal([ligneTajines], {
    ville: "Rabat",
    codes: ["RAMADAN20", "RAMADAN20"],
  });
  expect(total).to.equal(435);
});
});