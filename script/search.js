

function searchPosts() {

    result.className = "show";
    overlay.className = "show";

    var searched = [];

    searched = posts.filter(el => el.title.indexOf(this.value) != -1 && this.value != '');

    fillSearch(searched);


}


function fillSearch(jsonData) {
    result.innerHTML = "";

    for (let el of jsonData) {
        let searchedItem = document.createElement("div");
        searchedItem.addEventListener("click", () => {
            showDetail(el.id);
            result.className = "hide";
            overlay.className = "hide";
        });


        let image = document.createElement("img");
        image.src = "images/pictures/" + el.picture;

        let info = document.createElement("span");
        info.innerHTML = el.title;

        searchedItem.appendChild(image);
        searchedItem.appendChild(info);
        result.appendChild(searchedItem);
    }
}