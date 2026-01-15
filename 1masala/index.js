function greet(name){
  if(!name || name.trim()==="") return "Ism kiriting!";
  return "Salom, " + name.trim();
}

document.getElementById("btn").onclick = function(){
  const name = document.getElementById("name").value;
  document.getElementById("out").textContent = greet(name);
};
