const hitungRataRata = (arr) => {
   const total = arr.reduce((acc, val) => acc + val, 0);
   return total / arr.length;
};

function hitungDanTampilkan() {
   const input = document.getElementById("inputArray").value;
   const array = input.split(",").map((num) => parseFloat(num.trim()));

   if (array.some(isNaN)) {
      alert("Masukan array yang valid dengan angka yang benar");
      return;
   }
   const rataRata = hitungRataRata(array);

   const nilaiMin = Math.min(...array);
   const nilaiMax = Math.max(...array);

   document.getElementById("result").innerHTML = `
        <p>Array Angka: [${array.join(", ")}]</p>
        <p>Rata-Rata: ${rataRata.toFixed(2)}</p>
        <p>Nilai Minimum: ${nilaiMin}</p>
        <p>Nilai Maksimum: ${nilaiMax}</p>
    `;
}
