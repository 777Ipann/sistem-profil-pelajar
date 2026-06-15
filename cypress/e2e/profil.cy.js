describe('Ujian Sistem Profil Pelajar', () => {
  it('Memastikan borang maklumat pelajar berfungsi dengan betul', () => {
    cy.visit('index.html'); 
    
    // 2. Masukkan nama pelajar
    cy.get('#nama').type('Ahmad Zaki');

    // 3. Pilih program daripada senarai dropdown
    cy.get('#program').select('Perisian');

    // 4. Masukkan alamat e-mel
    cy.get('#emel').type('ahmadzaki@example.com');

    // 5. Klik butang Papar Maklumat
    cy.get('#btnPapar').click();

    // 6. Pastikan maklumat yang dimasukkan dipaparkan dengan betul
    cy.get('#resultBox').should('be.visible');
    cy.get('#outNama').should('have.text', 'Ahmad Zaki');
    cy.get('#outProgram').should('have.text', 'Perisian');
    cy.get('#outEmel').should('have.text', 'ahmadzaki@example.com');
  });
});