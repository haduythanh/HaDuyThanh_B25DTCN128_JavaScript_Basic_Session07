// Tinh tong cac phan tu o mang sau:
// const firstArray = [10, 20, 44, 23, 56, 70];

// let result_1 = 0;
// for (let i = 0; i < firstArray.length; i++) {
//     result_1 += firstArray[i];
// }

// cac loai function trong js 
//1. function declaration (co co che hoisting)

function getFullName(firstName, lastName) {
    console.log(firstName, lastName);

    return `${firstName} ${lastName}`;
}

function getFullName(firstName, lastName) {
    console.log(firstName, lastName);

    return `${firstName} - ${lastName}`;
}

function getFullName(firstName, lastName) {
    console.log(firstName, lastName);

    return `${firstName} + ${lastName}`;
}

const fullName = getFullName("Nguyen Van", "Tam");

console.log("fullName", fullName);

// 2. Funtion expresstion
const getEmail = function(email){
    return email;
};

console.log("Email cua toi la: ", getEmail("hathanh@gmail.com"));

// 3. Arrow function
const getFullAddress = (addressDetail, province, ward, country) => {
    return `${addressDetail}, ${province}, ${ward}, ${country}`;
};
console.log("Dia chiL", getFullAddress("Nam Tu Liem", "Phuong Trung Van", "TP.Ha Noi", "Viet Nam"));

const sum = (firsNumber, secondNumber) => {
    return firsNumber + secondNumber;
};

console.log("Sum: ", sum(20, 10));

const firstArray = [10, 20, 44, 23, 56, 70];

const SumArray = (firstArray) => {
  let total = 0;
  for (let i = 0; i < firstArray.length; i++) {
    total += firstArray[i];
  }
  return total; 
};

console.log("Total Sum: ",  SumArray(firstArray));
