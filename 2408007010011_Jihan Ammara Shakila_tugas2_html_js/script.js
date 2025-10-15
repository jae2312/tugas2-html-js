function ubahWarna() {
  const warnaAcak = '#' + Math.floor(Math.random() * 16777215).toString(16);
  document.getElementById('kotak').style.backgroundColor = warnaAcak;
}