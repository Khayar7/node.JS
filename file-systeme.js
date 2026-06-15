const fs = require("fs");

fs.writeFile("welcome.txt", "Hello Node", (err) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log("Fichier créé avec succès !");
});