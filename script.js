function addBook(){

let bookName = document.getElementById("bookName").value;
let authorName = document.getElementById("authorName").value;

if(bookName=="" || authorName==""){
alert("Please enter book details");
return;
}

let table = document.getElementById("bookTable");

let row = table.insertRow();

let cell1 = row.insertCell(0);
let cell2 = row.insertCell(1);
let cell3 = row.insertCell(2);
cell1.innerHTML = bookName;
cell2.innerHTML = authorName;

cell3.innerHTML = "<button class='delete' onclick='deleteBook(this)'>Delete</button>";

document.getElementById("bookName").value="";
document.getElementById("authorName").value="";
}

function deleteBook(btn){
let row = btn.parentNode.parentNode;
row.remove();
}