const melding = document.getElementById("melding");
const lijst = document.getElementById("lijst");
const sjabloon = document.getElementById("sjabloon");

fetch("https://endoflife.date/api/v1/products/debian")
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            return Promise.reject(response.status);
        }
    })
    .then(data => {
        const versies = data.result.releases;

        if (versies.length === 0) {
            melding.textContent = "Er zijn geen Debian-versies gevonden.";
            return;
        }

        melding.textContent = "";

        for (const versie of versies) {
            const item = sjabloon.content.cloneNode(true);

            item.querySelector('[data-veld="naam"]').textContent = "Debian " + versie.label;
            item.querySelector('[data-veld="einde"]').textContent = versie.eolFrom || "nog niet bekend";

            if (versie.isEol === true) {
                item.querySelector('[data-veld="status"]').textContent = "geen updates meer";
            } else {
                item.querySelector('[data-veld="status"]').textContent = "krijgt nog updates";
            }

            lijst.append(item);
        }
    })
    .catch(fout => {
        melding.textContent = "De Debian-versies konden niet worden geladen. Probeer het later opnieuw.";
        console.error("Fout bij het ophalen: " + fout);
    });