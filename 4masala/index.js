function Animal(type, age){
  this.type = type;
  this.age = Number(age);
}

Animal.prototype.info = function(){
  return this.type + " - yoshi: " + this.age;
};

document.getElementById("btn").onclick = function(){
  const type = document.getElementById("type").value || "unknown";
  const age = document.getElementById("age").value || 0;

  const a = new Animal(type, age);
  document.getElementById("out").textContent = a.info();
};
