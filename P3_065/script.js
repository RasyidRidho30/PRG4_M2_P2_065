let daftarTugas = [];

daftarTugas.push("tugas1");
daftarTugas.push("tugas1");
daftarTugas.push("tugas1");

tampilkanTugas();

function tambahTugas() {
   const input = document.getElementById("inputTugas");
   const tugas = input.value.trim();

   if (tugas) {
      daftarTugas.push(tugas);
      console.log(tugas);
      input.value = "";
      alert("Tugas " + tugas + " berhasil ditambahkan.");
      tampilkanTugas();
   } else {
      alert("Masukan tugas yang valid.");
   }
}

function tampilkanTugas() {
   const listTugas = document.getElementById("listTugas");
   listTugas.innerHTML = "";
   if (daftarTugas.length == 0) {
      let li = document.createElement("li");
      li.textContent = "Tidak ada tugas";

      listTugas.appendChild(li);
   } else {
      daftarTugas.forEach((tugas, index) => {
         const ul = document.getElementById("listTugas");
         const li = document.createElement("li");
         const btnHapus = document.createElement("button");
         const btnEdit = document.createElement("button");
         const div = document.createElement("div");

         btnHapus.textContent = "Hapus";
         btnHapus.onclick = () => hapusTugas(index);
         btnHapus.className = "btn btn-danger btn-sm mb-1";

         btnEdit.textContent = "Edit";
         btnEdit.onclick = () => editTugas(index);
         btnEdit.className = "btn btn-primary btn-sm mb-1 me-2";

         li.textContent = tugas + " ";
         li.className =
            "border-bottom mb-2 pb-1 d-flex justify-content-between align-items-center";
         li.appendChild(div);
         div.appendChild(btnEdit);
         div.appendChild(btnHapus);

         listTugas.appendChild(li);
      });
   }
}

function editTugas(index) {
   const tugasLama = daftarTugas[index];

   const inputText = document.createElement("input");
   const btnSimpan = document.createElement("button");
   const btnBatal = document.createElement("button");
   const div = document.createElement("div");

   inputText.type = "text";
   inputText.value = tugasLama;

   btnSimpan.textContent = "Simpan";
   btnSimpan.className = "btn btn-success btn-sm mb-1";
   btnSimpan.onclick = () => {
      const tugasBaru = inputText.value.trim();
      if (tugasBaru) {
         daftarTugas[index] = tugasBaru;
         alert("Tugas berhasil diupdate");
         tampilkanTugas();
      }
   };

   btnBatal.textContent = "Batal";
   btnBatal.className = "btn btn-secondary btn-sm mb-1 me-2";
   btnBatal.onclick = () => {
      tampilkanTugas();
   };
   const li = document.getElementById("listTugas").children[index];

   li.innerHTML = "";
   li.appendChild(inputText);
   li.appendChild(div);
   div.appendChild(btnBatal);
   div.appendChild(btnSimpan);
}

function hapusTugas(index) {
   if ((index) => 0 && index < daftarTugas.length) {
      const tugasTerhapus = daftarTugas.splice(index, 1);
      console.log("Tugas " + tugasTerhapus + " berhasil dihapus");
      alert("Tugas " + tugasTerhapus + " berhasil dihapus");
      tampilkanTugas();
   } else {
      alert("Index tidak valid");
   }
}
