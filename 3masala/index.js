const bank = {
  balance: 0,

  deposit(amount){
    amount = Number(amount);
    if(amount <= 0) return "Deposit noto'g'ri!";
    this.balance += amount;
    return "Balans: " + this.balance;
  },

  withdraw(amount){
    amount = Number(amount);
    if(amount <= 0) return "Withdraw noto'g'ri!";
    if(amount > this.balance) return "Yetarli emas! Balans: " + this.balance;
    this.balance -= amount;
    return "Balans: " + this.balance;
  },

  check(){
    return "Balans: " + this.balance;
  }
};

document.getElementById("dep").onclick = function(){
  const money = document.getElementById("money").value;
  document.getElementById("out").textContent = bank.deposit(money);
};

document.getElementById("wit").onclick = function(){
  const money = document.getElementById("money").value;
  document.getElementById("out").textContent = bank.withdraw(money);
};

document.getElementById("bal").onclick = function(){
  document.getElementById("out").textContent = bank.check();
};
