// 1.Створити розмітку з кнопкою та текстовим полем. За допомогою JavaScript отримати доступ до кнопки та текстового поля за їх ідентифікаторами та змінити текст на кнопці на значення текстового поля.

const buttonEl = document.querySelector("button")
const textEl = document.querySelector("p")

buttonEl.textContent = textEl.textContent

console.log(buttonEl);



// 2.Створити розмітку з заголовком та зображенням. За допомогою JavaScript отримати доступ до зображення та змінити значення атрибута "src" на шлях до іншого зображення.

const imgEl = document.querySelector('img')
imgEl.src =
    "https://tse4.mm.bing.net/th/id/OIP.7nAAGu-DUyyMBY8hq-6tVwHaE7?rs=1&pid=ImgDetMain&o=7&rm=3";
imgEl.alt = "haus";

  console.log(imgEl);
  

// 3.Створити розмітку з посиланням та зображенням. За допомогою JavaScript отримати доступ до посилання та змінити значення атрибута "href" на нову URL-адресу. Також отримати доступ до зображення та додати новий атрибут "alt" з описом зображення.

const linkEl = document.querySelector("a")
linkEl.href =
    "https://edu.goiteens.com/learn/19585075/15266038/15266398/homework";

console.log(linkEl);
  
const imgEL2 = document.querySelector('img')
imgEL2.alt = "new-bird"

console.log(imgEL2);

  

// 4.Створити розмітку зі списком елементів. За допомогою JavaScript отримати доступ до першого елемента списку та змінити його вміст на новий текст.

const listEl = document.querySelector('ul')

listEl.firstElementChild.textContent = "new-1"
console.log(listEl);
