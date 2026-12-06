const { expect } = require("chai");
const sinon = require("sinon");
const { passerCommande } = require("../../src/commande");

describe("Commande – paiement simulé (stub)", () => {
  it("passe la commande avec le statut PAYEE si le paiement est accepté", async () => {
    // Arrange
    const lignes = [{ price: 250, quantity: 2 }]; // 500 + 35 (Rabat) = 535
    const paiement = {
      debiter: sinon.stub().resolves({ ok: true, id: "TX-100" }),
    };

    // Act
    const commande = await passerCommande(lignes, { ville: "Rabat", codes: [] }, paiement);

    // Assert
    expect(commande.statut).to.equal("PAYEE");
    expect(paiement.debiter.calledOnceWith(535)).to.be.true;
  });

  it("passe la commande avec le statut REFUSEE si le paiement est refusé", async () => {
    // Arrange
    const lignes = [{ price: 250, quantity: 2 }];
    const paiement = {
      debiter: sinon.stub().resolves({ ok: false }),
    };

    // Act
    const commande = await passerCommande(lignes, { ville: "Rabat", codes: [] }, paiement);

    // Assert
    expect(commande.statut).to.equal("REFUSEE");
  });
});