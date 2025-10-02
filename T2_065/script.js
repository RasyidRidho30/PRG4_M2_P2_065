function hitung() {
   const teks = document.getElementById("teks");
   var number = document.getElementById("input").value;

   if (number === "" || isNaN(number) || number <= 0) {
      teks.innerHTML = "Masukan angka yang valid (lebih dari 0)";
      return;
   }

   var hasil = "";

   for (let i = 1; i <= number; i++) {
      if (i % 15 == 0) {
         hasil += "MI2A";
      } else if (i % 3 == 0) {
         hasil += "MI";
      } else if (i % 5 == 0) {
         hasil += "2A";
      } else {
         hasil += i;
      }
      hasil += " , ";
   }
   teks.innerHTML = hasil;
}

function reset() {
   document.getElementById("input").value = "";
   document.getElementById("teks").innerHTML = "Masukan angka dan Klik hitung";
}
