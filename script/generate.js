

function generatePostItems(holderID, jsonDataItem) {



    let item = document.createElement("div");
    item.className = "items";

    item.addEventListener("click", function () { showDetail(jsonDataItem.id) });

    let image = document.createElement("img");
    image.src = "images/pictures/" + jsonDataItem.picture;

    let shadow = document.createElement("div");
    shadow.className = "shadow";


    let holder = document.createElement("div");
    holder.className = "holder";

    let logo = document.createElement("img");
    logo.className = "icon";

    var logoOfChannel = channels.find(el => el.id == jsonDataItem.logo);


    logo.setAttribute("src", "images/icons/" + logoOfChannel.icon);

    let info = document.createElement("div");
    info.className = "info";

    let line1 = document.createElement("div");
    line1.className = "line1";

    let check = document.createElement("div");
    check.className = "checkMark";


    let title = document.createElement("h2");
    title.className = "topic";

    title.innerHTML = jsonDataItem.title;


    let channel = document.createElement("div");
    channel.className = "channelAddress";
    
    var nameOfChannel = channels.find(el => el.id == jsonDataItem.channel);

    channel.innerHTML = nameOfChannel.channel;



    let view = document.createElement("span");
    view.className = "viewNum";
    view.innerHTML = jsonDataItem.viewNumber + " views ";



    let date = document.createElement("span");
    date.className = "dateOfRelease";
    date.innerHTML = jsonDataItem.date + " ago ";



    let more = document.createElement("sapn");
    more.className = "more";


    item.appendChild(image);
    item.appendChild(shadow);

    info.appendChild(title);
    line1.appendChild(channel);
    line1.appendChild(check);
    info.appendChild(line1);

    info.appendChild(view);
    info.appendChild(date);

    holder.appendChild(info);
    holder.appendChild(logo);
    holder.appendChild(more);

    item.appendChild(holder);



    document.getElementById(holderID).appendChild(item);


}


function fillWithPosts(holderID, jsonData) {
    document.getElementById(holderID).innerHTML = "";

    for (let i = 0; i < jsonData.length; i++) {
        generatePostItems(holderID, jsonData[i]);
    }
}