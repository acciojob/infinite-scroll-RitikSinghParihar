//your code here!
const list =document.getElementById("infi-list");

let count=1;
function additems(number){

for(let i=0;i<number;i++){
	const li=document.createElement("li");
	li.textcontent=`List Item &{count}`;
	list.appendChild(li);
	count++
}
	}
additems(10);
window.addEventListener("scroll", function () {
  if (
    window.innerHeight + window.scrollY >=
    document.body.offsetHeight - 10
  ) {
    addItems(2);
  }
});

