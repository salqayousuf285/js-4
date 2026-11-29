function loadLocalData() {

    fetch("data.json")
    .then(response => response.json())
    .then(data => {
        console.log("Local JSON Data:");
        console.log(data);
    })
    .catch(error => console.log(error));

}
function loadAPIData() {

    fetch("https://jsonplaceholder.typicode.com/posts")
    .then(response => response.json())
    .then(data => {
        console.log("API Data:");
        console.log(data);
    })
    .catch(error => console.log(error));

}