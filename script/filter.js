
        function filterData() {
            let allNews = news.checked ? false : true;

            // category
            let allCat = true;
            let catVal1 = "";
            let catVal2 = "";
            let catVal3 = "";
            let catVal4 = "";
            let catVal5 = "";
            let catVal6 = "";

            if (allPost.checked) {
                allCat = true;
            }

            if (cat1.checked) {
                allCat = false;
                catVal1 = "apple";
            }

            else if (cat2.checked) {
                allCat = false;
                catVal2 = "newCars";
            }
            else if (cat3.checked) {
                allCat = false;
                catVal3 = "electronicEngine";
            }
            else if (cat4.checked) {
                allCat = false;
                catVal4 = "selfDrivingCars";
            }
            else if (cat5.checked) {
                allCat = false;
                catVal5 = "entertaining";
            }
            else if (cat6.checked) {
                allCat = false;
                catVal6 = "atmosphere";
            }


            let filtered = posts.filter(el =>
                el.category == catVal1 || el.category == catVal2 || el.category == catVal3 || el.category == catVal4 || el.category == catVal5 || el.category == catVal6 || allCat
                && (allNews || el.new == true)
            );



            fillWithPosts("grid", filtered);
        }
