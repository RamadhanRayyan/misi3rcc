const jenisZakat = document.getElementById("jenisZakat");
const formPenghasilan = document.getElementById("formPenghasilan");
const formEmas = document.getElementById("formEmas");

// ui untuk drpdwn
jenisZakat.addEventListener("change", function() {
    if(this.value === "penghasilan"){
        formPenghasilan.classList.remove("hidden");
        formEmas.classList.add("hidden")
    }else if(this.value === "emas") {
        formEmas.classList.remove("hidden");
        formPenghasilan.classList.add("hidden")
    }
});

// perhitungan zakat
const btnHitung = document.getElementById("btnHitung");

    btnHitung.addEventListener("click", function() {
    const jenis = document.getElementById("jenisZakat").value;

    
        let totalHarta = 0;
    let nisab = 85; //ini gram
    let status = "";
    let zakat = 0;

if(jenis === "penghasilan") {
        const gaji = Number(document.getElementById("gaji").value) || 0;
        const penghasilanLain = Number(document.getElementById("penghasilanLain").value) || 0;

        totalHarta = gaji + penghasilanLain;
        const hargaEmasPerGram = Number(document.getElementById("hargaEmas")?.value) || 1000000; 
        const nisabUang = nisab * hargaEmasPerGram;

        if(totalHarta >= nisabUang) {
            status = "Wajib Zakat";
            zakat = totalHarta * 0.025;
        } else {
            status = "Belum Wajib";
            zakat = 0;
        }
            
    } else if(jenis === "emas") {
        const jumlahEmas = Number(document. getElementById("jumlahEmas").value) || 0;
            const hargaEmas = Number(document.getElementById("hargaEmas").value) || 0;

        totalHarta = jumlahEmas * hargaEmas;

        if(jumlahEmas >= nisab) {
            status = "Wajib Zakat";
            zakat = totalHarta * 0.025;
        } else {
            status = "Belum Wajib";
            zakat = 0;
        }
    }

    // hasil utuk ui
        document.getElementById("totalHarta").innerText = totalHarta.toLocaleString("id-ID", {style:"currency", currency:"IDR"});
        document.getElementById("nisab").innerText = (jenis === "penghasilan" ? (nisab*1000000).toLocaleString("id-ID",{style:"currency",currency:"IDR"}) : nisab + " gram");
        document.getElementById("statusZakat").innerText = status;
    document.getElementById("jumlahZakat").innerText = zakat.toLocaleString("id-ID",{style:"currency",currency:"IDR"});
});