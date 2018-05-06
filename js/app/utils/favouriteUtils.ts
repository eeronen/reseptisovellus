export function toggleFavourite(recipeName: string) {
    if (isFavourite(recipeName)) {
        removeFromFavourites(recipeName);
    } else {
        addToFavourites(recipeName);
    }
}

export function isFavourite(recipeName:string): boolean {
    const favourites = JSON.parse(window.localStorage.getItem("favourites"));
    return favourites && favourites.indexOf(recipeName) !== -1;
}

function addToFavourites(recipeName:string) {
    let favourites = JSON.parse(window.localStorage.getItem("favourites"));
    if (favourites) {
        favourites.push(recipeName);
    } else {
        favourites = [recipeName];
    }
    window.localStorage.setItem("favourites", JSON.stringify(favourites));
}

function removeFromFavourites(recipeName:string) {
    let favourites = JSON.parse(window.localStorage.getItem("favourites"));

    if (favourites && favourites.indexOf(recipeName) !== -1) {
        favourites.splice(favourites.indexOf(recipeName), 1);
    }

    window.localStorage.setItem("favourites", JSON.stringify(favourites));
}
