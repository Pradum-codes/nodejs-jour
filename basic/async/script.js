const add_btn = document.getElementById("add");
const robo_list = document.getElementById("robots-list");

const str = "abcdefghijklmnopqrstuvwxyz";

const random_string = () => {
    let s = "";

    for (let i = 0; i < 6; i++) {
        s += str[Math.floor(Math.random() * str.length)];
    }

    return s;
};

function fetchImage(src, callback) {
    const image_ele = document.createElement("img");
    image_ele.src = src;
    image_ele.onload = () => {
        callback(image_ele)
    }
}

add_btn.addEventListener("click", () => {

    const rnd_str = random_string();
    const link = `https://robohash.org/${rnd_str}`;

    fetchImage(link, (image_ele) => {
        const li_item = document.createElement("li");
        li_item.append(image_ele);
        robo_list.append(li_item);
    })
});