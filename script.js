//fonction de recherche dynamique tekhou les id mta3 le champ de recherche w la liste des résultats
function setupSearch(inputId, listId) {
    const searchInput = document.getElementById(inputId); /* cst fiha id du champ de recherche */
    const resultsList = document.getElementById(listId); /* cst fiha toute la balise <ul> avec ses <li> à l’intérieur */
    const items = resultsList.getElementsByTagName('li'); /* tous les éléments de la liste */
    // écoute l'événement 'input' sur le champ de recherche
    searchInput.addEventListener('input', function() { // chaque fois eli yetsajel input jdid fel champ de recherche
        const filter = searchInput.value.toLowerCase(); // valeur actuelle du champ de recherche en minuscules
        let hasResult = false; // pour vérifier si on a des résultats correspondants

        for (let i = 0; i < items.length; i++) {
            const text = items[i].textContent.toLowerCase(); // texte de chaque élément de la liste en minuscules
            if (text.includes(filter) && filter !== "") { // si le texte contient la valeur de recherche et que cette valeur n'est pas vide
                items[i].style.display = ''; // afficher l'élément
                hasResult = true; // on a au moins un résultat
            } else {
                items[i].style.display = 'none'; // masquer l'élément
            }
        }

        resultsList.style.display = hasResult ? 'block' : 'none'; // afficher ou masquer la liste des résultats en fonction des résultats trouvés
        //autrement dit si hasresult true : display:block; , sinon display:none;
    });
}