function health(age, weight){
  age = Number(age);
  weight = Number(weight);

  if(age <= 0 || weight <= 0) return "Yosh/og'irlik noto'g'ri!";

  if(weight < 45 || weight > 110) return "yomon";
  if(weight < 55 || weight > 95) return "o'rtacha";
  return "yaxshi";
}

document.getElementById("btn").onclick = function(){
  const age = document.getElementById("age").value;
  const weight = document.getElementById("weight").value;
  document.getElementById("out").textContent = "Sog'liq: " + health(age, weight);
};
