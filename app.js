//1
// function massiv(arr) {
//   let newarr = [];
//   let bor = false;
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] == arr[j]) bor = false;
//       else bor = true;
//     }
//     if (bor) newarr.push(arr[i]);
//   }
//   return newarr;
// }
// console.log(massiv([1, 2, 3, 4, 3]));

// 2. Massiv yig'indisi
// function masala2(arr) {
//   let sum = 0;

//   for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
//   }

//   return sum;
// }
// console.log("2:", masala2([1, 2, 3, 4, 5]));

// // 3. Eng katta sonni topish
// function masala3(arr) {
//   if (arr.length == 0) return null;

//   let max = arr[0];

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//       max = arr[i];
//     }
//   }

//   return max;
// }
// console.log("3:", masala3([4, 8, 2, 15, 6]));

// // 4. Element indeksini topish
// function masala4(arr, item) {
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] == item) {
//       return i;
//     }
//   }

//   return -1;
// }
// console.log("4:", masala4([10, 20, 30, 40], 30));

// // 5. Stringni teskari qilish
// function masala5(str) {
//   let newstr = "";

//   for (let i = str.length - 1; i >= 0; i--) {
//     newstr += str[i];
//   }

//   return newstr;
// }
// console.log("5:", masala5("salom"));

// // Boshlang'ich products massivi
// const products = [
//   { id: 1, name: "Simsiz quloqchin", price: 45, category: "Elektronika" },
//   { id: 2, name: "Mexanik klaviatura", price: 85, category: "Elektronika" },
//   { id: 3, name: "Smart soat", price: 120, category: "Elektronika" },
//   { id: 4, name: "Qahva qaynatgich", price: 65, category: "Maishiy texnika" },
//   { id: 5, name: "Aerogril", price: 110, category: "Maishiy texnika" },
//   { id: 6, name: "Paxta futbolka", price: 18, category: "Kiyim-kechak" },
//   { id: 7, name: "Jinsi shim", price: 42, category: "Kiyim-kechak" },
//   { id: 8, name: "Yugurish krossovkasi", price: 75, category: "Poyabzal" },
//   { id: 9, name: "Suv o'tkazmaydigan ryukzak", price: 38, category: "Aksessuarlar" },
//   { id: 10, name: "Termos krujka", price: 22, category: "Aksessuarlar" }
// ];

// // 6. Eng qimmat mahsulot
// function masala6(arr) {
//   if (arr.length == 0) return null;

//   let max = arr[0];

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i].price > max.price) {
//       max = arr[i];
//     }
//   }

//   return max;
// }
// console.log("6:", masala6(products));

// // 7. Yangi mahsulot qo'shish
// function masala7(arr, product) {
//   let newarr = [];
//   let maxid = 0;

//   for (let i = 0; i < arr.length; i++) {
//     newarr.push(arr[i]);

//     if (arr[i].id > maxid) {
//       maxid = arr[i].id;
//     }
//   }

//   let newproduct = {
//     id: maxid + 1,
//     name: product.name,
//     price: product.price,
//     category: product.category
//   };

//   newarr.push(newproduct);

//   return newarr;
// }
// console.log("7:", masala7(products, {
//   name: "Telefon",
//   price: 200,
//   category: "Elektronika"
// }));

// // 8. Mahsulotni o'chirish
// function masala8(arr, id) {
//   let newarr = [];

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i].id != id) {
//       newarr.push(arr[i]);
//     }
//   }

//   return newarr;
// }
// console.log("8:", masala8(products, 3));

// // 9. Barchasiga chegirma berish
// function masala9(arr, discountPercent) {
//   let newarr = [];

//   for (let i = 0; i < arr.length; i++) {
//     let product = {
//       id: arr[i].id,
//       name: arr[i].name,
//       price: arr[i].price - (arr[i].price * discountPercent) / 100,
//       category: arr[i].category
//     };

//     newarr.push(product);
//   }

//   return newarr;
// }
// console.log("9:", masala9(products, 15));

// // 10. Kategoriya bo'yicha filtrlash
// function masala10(arr, category) {
//   let newarr = [];

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i].category.toLowerCase() == category.toLowerCase()) {
//       newarr.push(arr[i]);
//     }
//   }

//   return newarr;
// }
// console.log("10:", masala10(products, "elektronika"));

// // 11. Narx oralig'idagi mahsulotlar
// function masala11(arr, minPrice, maxPrice) {
//   let newarr = [];

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i].price >= minPrice && arr[i].price <= maxPrice) {
//       newarr.push(arr[i]);
//     }
//   }

//   return newarr;
// }
// console.log("11:", masala11(products, 40, 100));

// // 12. Umumiy savat summasi
// function masala12(arr, ids) {
//   let sum = 0;

//   for (let i = 0; i < ids.length; i++) {
//     for (let j = 0; j < arr.length; j++) {
//       if (ids[i] == arr[j].id) {
//         sum += arr[j].price;
//         break;
//       }
//     }
//   }

//   return sum;
// }
// console.log("12:", masala12(products, [1, 3, 10]));

// // 13. Narx bo'yicha saralash
// function masala13(arr, tartib) {
//   let newarr = [];

//   for (let i = 0; i < arr.length; i++) {
//     newarr.push(arr[i]);
//   }

//   for (let i = 0; i < newarr.length; i++) {
//     for (let j = 0; j < newarr.length - 1; j++) {
//       if (tartib == "asc" && newarr[j].price > newarr[j + 1].price) {
//         let temp = newarr[j];
//         newarr[j] = newarr[j + 1];
//         newarr[j + 1] = temp;
//       }

//       if (tartib == "desc" && newarr[j].price < newarr[j + 1].price) {
//         let temp = newarr[j];
//         newarr[j] = newarr[j + 1];
//         newarr[j + 1] = temp;
//       }
//     }
//   }

//   return newarr;
// }
// console.log("13:", masala13(products, "asc"));

// // 14. Kategoriya bo'yicha guruhlash
// function masala14(arr) {
//   let obj = {};

//   for (let i = 0; i < arr.length; i++) {
//     let category = arr[i].category;

//     if (obj[category] == undefined) {
//       obj[category] = [];
//     }

//     obj[category].push(arr[i]);
//   }

//   return obj;
// }
// console.log("14:", masala14(products));

// // 15. Har bir kategoriyadagi mahsulotlar soni
// function masala15(arr) {
//   let obj = {};

//   for (let i = 0; i < arr.length; i++) {
//     let category = arr[i].category;

//     if (obj[category] == undefined) {
//       obj[category] = 1;
//     } else {
//       obj[category]++;
//     }
//   }

//   return obj;
// }
// console.log("15:", masala15(products));

// // 16. Juft va toq sonlarni ajratish
// function masala16(arr) {
//   let even = [];
//   let odd = [];

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 == 0) {
//       even.push(arr[i]);
//     } else {
//       odd.push(arr[i]);
//     }
//   }

//   return { even, odd };
// }
// console.log("16:", masala16([1, 2, 3, 4, 5, 6, 7, 8]));

// // 17. Ikkinchi eng katta son
// function masala17(arr) {
//   let max = -Infinity;
//   let second = -Infinity;

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > max) {
//       second = max;
//       max = arr[i];
//     } else if (arr[i] > second && arr[i] != max) {
//       second = arr[i];
//     }
//   }

//   if (second == -Infinity) return null;

//   return second;
// }
// console.log("17:", masala17([10, 5, 20, 8, 15]));

// // 18. Massivni tekislash (Flatten)
// function masala18(arr) {
//   let newarr = [];

//   for (let i = 0; i < arr.length; i++) {
//     if (Array.isArray(arr[i])) {
//       let ichki = masala18(arr[i]);

//       for (let j = 0; j < ichki.length; j++) {
//         newarr.push(ichki[j]);
//       }
//     } else {
//       newarr.push(arr[i]);
//     }
//   }

//   return newarr;
// }
// console.log("18:", masala18([1, [2, 3], [4, [5]]]));

// // 19. Eng ko'p takrorlangan element
// function masala19(arr) {
//   if (arr.length == 0) return null;

//   let element = arr[0];
//   let max = 0;

//   for (let i = 0; i < arr.length; i++) {
//     let count = 0;

//     for (let j = 0; j < arr.length; j++) {
//       if (arr[i] == arr[j]) {
//         count++;
//       }
//     }

//     if (count > max) {
//       max = count;
//       element = arr[i];
//     }
//   }

//   return { element: element, count: max };
// }
// console.log("19:", masala19([1, 2, 3, 2, 4, 2, 3]));

// // 20. Nomi bo'yicha qidiruv va o'rtacha narx
// function masala20(arr, keyword) {
//   let newarr = [];
//   let sum = 0;

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i].name.toLowerCase().includes(keyword.toLowerCase())) {
//       newarr.push(arr[i]);
//       sum += arr[i].price;
//     }
//   }

//   let average = 0;

//   if (newarr.length > 0) {
//     average = sum / newarr.length;
//   }

//   return {
//     products: newarr,
//     averagePrice: average
//   };
// }
// console.log("20:", masala20(products, "smart"));
