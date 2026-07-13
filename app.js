// is Function ko is liye bnaya gya ta ke apple ko count kare

function findAppleCount(fruitList) {  
    
    // counting krne ke liye variable bnaya
    let totalApples = 0;

    // loop bnaya gya fruit ko check krne ke liye jo array mein mujood hain
    for (let i = 0; i < 6; i++) {

        // if check krta hai ke loop mein jo 0 se 5 tak fruit chal rha hai wo Apple ya apple hai ya nhi 
        if (fruitList[i] === "apple" || fruitList[i] === "Apple") {

            // agr Apple ya apple hoga (lowercase ya uppercase mein to iek number aage barh jayga warna nhi)
            totalApples++;
        }
    }

    console.log("Total Apples: " + totalApples);
}
//  function ko invoke kiya or array jo ke fruits ka tha use arguments mein daaldia
findAppleCount(["mango", "apple", "watermelon", "apple", "grape", "Apple"]);