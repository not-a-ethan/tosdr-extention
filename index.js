const domain = window.location.host;

// search based on url
function search(url) {
    return fetch(`https://api.tosdr.org/search/v5?query=${url}`, {
        headers: {
            "Accept": "application/json"
        }
    });
};

// get info based on id from tosdr
function getInfo(id) {
    return fetch (`https://api.tosdr.org/service/v3?id=${id}`, {
        headers: {
            "Accept": "application/json"
        }
    });
};

search(domain)
.then(searchRes => searchRes.json())
.then(searchJson => searchJson["services"][0]["id"])
.then(id => getInfo(id))
.then(infoRes => infoRes.json())
.then(infoJson => {
    const info = {
        rating: infoJson["rating"],
        urls: infoJson["documents"],
        points: infoJson["points"]
    };

    console.log(info);
});