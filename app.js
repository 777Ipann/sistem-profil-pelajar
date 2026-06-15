function paparMaklumat() {
    // mengambil nilai input daripada borang
    const nama = document.getElementById('nama').value.trim();
    const program = document.getElementById('program').value;
    const emel = document.getElementById('emel').value.trim();

    // membuat valid ringkas untuk memastikan semuanya diisi
    if (nama === "" || program === "" || emel === "") {
        alert("Sila isi semua medan maklumat dengan betul.");
        return;
    }

    // masukkan nilai input ke dalam elemen paparan hasil
    document.getElementById('outNama').innerText = nama;
    document.getElementById('outProgram').innerText = program;
    document.getElementById('outEmel').innerText = emel;

    // Paparkan kotak keputusan 
    document.getElementById('resultBox').style.display = 'block';
}