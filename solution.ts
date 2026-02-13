type formatInput = string | number | boolean;
function formatValue(value: formatInput): string | number | boolean {
  if (typeof value === 'string') {
    return value.toUpperCase();
  }
  if (typeof value === 'number') {
    return value * 10;
  }
  return !value;
}

type lengthInput = string | unknown [];
function getLength(value: lengthInput): number {
  if (typeof value === 'string') {
    return value.length;
  }
  if (Array.isArray(value)) {
    return value.length;
  }
  return 0;
}

class Person {
    name: string;
    age: number;
  
    constructor(name: string, age: number) {
      this.name = name;
      this.age = age;
    }
  
    getDetails(): string {
      return `Name: ${this.name}, Age: ${this.age}`;
    }
  }

  type ratedItem = {
    title: string;
    rating: number;
  };
  
  function filterByRating(items: ratedItem[]): ratedItem[] {
    return items.filter(item => item.rating >= 4);
  }
  
  type User = {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
  };
  function filterActiveUsers(users: User[]): User[] {
    return users.filter(user => user.isActive);
  }
  
  interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
  }
  
  function printBookDetails(book: Book): void {
    const availability = book.isAvailable ? 'Yes' : 'No';
    console.log(
      `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`
    );
  }
  
  type PrimitiveArray = number[] | string[];
  
  function getUniqueValues(
    array1: PrimitiveArray,
    array2: PrimitiveArray
  ): PrimitiveArray {
    const result: (number | string)[] = [];
  
    for (let i = 0; i < array1.length; i++) {
      let exists = false;
      for (let j = 0; j < result.length; j++) {
        if (array1[i] === result[j]) {
          exists = true;
          break;
        }
      }
      if (!exists) {
        result.push(array1[i]);
      }
    }
  
    for (let i = 0; i < array2.length; i++) {
      let exists = false;
      for (let j = 0; j < result.length; j++) {
        if (array2[i] === result[j]) {
          exists = true;
          break;
        }
      }
      if (!exists) {
        result.push(array2[i]);
      }
    }
  
    return result as PrimitiveArray;
  }
  
  type Product = {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
  };
  
  function calculateTotalPrice(products: Product[]): number {
    if (products.length === 0) {
      return 0;
    }
  
    return products.reduce((total, product) => {
      let productTotal = product.price * product.quantity;
  
      if (product.discount !== undefined) {
        productTotal -= (productTotal * product.discount) / 100;
      }
  
      return total + productTotal;
    }, 0);
  }






















