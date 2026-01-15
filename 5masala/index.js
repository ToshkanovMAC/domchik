class Hayvon {
  constructor(name, age){
    this.name = name;
    this.age = Number(age);
  }
  speak(){
    return this.name + " ovoz chiqaryapti";
  }
}

class Yirtqich extends Hayvon {
  hunt(){
    return this.name + " ov qilyapti";
  }
}

class Otxor extends Hayvon {
  eat(){
    return this.name + " o't yeyapti";
  }
}

document.getElementById("btn").onclick = function(){
  const a1 = new Hayvon("Hayvon", 2);
  const a2 = new Yirtqich("Sher", 5);
  const a3 = new Otxor("Quyon", 1);

  document.getElementById("out").textContent =
    a1.speak() + "\n" +
    a2.speak() + " | " + a2.hunt() + "\n" +
    a3.speak() + " | " + a3.eat();
};
