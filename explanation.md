# REPONSES

## Question 1.1

Le dataProvider est le composant qui permet à React Admin de communiquer avec une source de données (API REST, GraphQL, JSON Server, etc.). Il transforme les opérations CRUD de React Admin en requêtes HTTP.

## Question 1.2

Au chargement de la liste, React Admin envoie une requête HTTP GET vers la ressource employees afin de récupérer les données.

## Question 2.1

La propriété rowClick="edit" permet d’ouvrir automatiquement la page de modification de l’enregistrement lorsque l’utilisateur clique sur une ligne du tableau.

## Question 2.2

Lorsque perPage est fixé à 2, seulement deux employés sont affichés par page. Une pagination permet de naviguer entre les pages.

## Question 3.1

Si le prénom n’est pas renseigné, la validation required() empêche l’envoi du formulaire et affiche un message d’erreur.

## Question 3.2

Un salaire de 500 € est refusé car la validation minValue(1500) exige un salaire minimum de 1500 €.

## Question 4.1

Lors de la sauvegarde d’une modification, React Admin envoie généralement une requête HTTP PUT (ou PATCH selon le dataProvider utilisé).

## Question 4.2

useRecordContext() est disponible lorsque les données de l’enregistrement ont été chargées. Avant cela, il retourne undefined.

## Question 5.1

SimpleShowLayout affiche les informations dans une seule page verticale. TabbedShowLayout permet de répartir les informations dans plusieurs onglets.
