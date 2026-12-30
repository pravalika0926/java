//  function area(len,br)
//  {
//      console.log("area of rectangle" + (len*br));
 
//  function business(revenue,expenses)
//  {
//      result=revenue-expenses;
//      if(result>0)
//      {
//          console.log("profit")
//      }
//      else{
//          console.log("loss")
//      }
//  }
//  business(50,40)
//  function character(ch)
//  {
//      if(ch >= 'a' && ch <= 'z')
//      {
//          console.log("small letter")
//      }
//      else if(ch >= 'A' && ch <= 'Z')
//      {
//          console.log("capital")
//      }
//      else
//      {
//          console.log("no letter")
//      }
//  }
//  character('A')
//  function numString(ct)
//  {
//      if(typeof ct === "number")
//      {
//          console.log("number");
//      }
//      else if(typeof ct === "string")
//      {
//          console.log("String");
//      }
//      else 
//      {
//       console.log("neither number nor String");
//      }
//  }
//  numString("3");
// function prime(pr)
// {
//     let count=0;
//    for(i=1;i<=pr;i++)
// {
//  if(pr % i === 0) 
//     {
//         count++;
//     }
// } 
//     if(count === 2)
//         {
//             console.log("prime number")
//         }
//         else
//         {
//             console.log("composite number")
//         } 
// }
// prime(3)
// function typefinder(value)
// {
//     console.log(typeof value)
// }
// typefinder(3)
// typefinder("3")
// typefinder("hello")
// function area(base,height)
// {
//     console.log("area of triangle is" +(1/2*(base*height)))
// }
// area(4,6)
// function greater(n1,n2)
// {
//     if(n1>n2)
//     {
//     console.log("n1 is greater")
//     }
//     else if(n2>n1)
//         {
//         console.log("n2 is greater")
//     }
//     else
//         {
//             console.log("n1 and n2 are equal")
//         }
//     }
//     greater(40,50)
//     function greetuser(name)
//     {
//         console.log("hello " + name)
//     }
//     greetuser("Pravalika")
//      const iseven = (num) =>
//      {
//          return num % 2 === 0;
//      };
// console.log(iseven(4));
function printName()
{
  console.log("PrintName")
}
printName();
function greetUser(name)
{
  console.log("Hello " + name);
  console.log("Hello " + name);
}
greetUser("Sindhura");
greetUser();
function performOperation(a,b,operation)
{
    return operation(a,b)
}
function add(a,b)
{
    return a+b;
}
function subtract(a,b)
{
    return a-b;
}
function multiply(a,b)
{
    return a*b;
}
  console.log(performOperation(5,3,add));  
  console.log(performOperation(5,3,subtract));  
  console.log(performOperation(5,3,multiply));  
  function square(n)
  {
    return n*n;
  }
  console.log(square(6));
  function findMax(arr)
  {
    let max= arr[0] ;
    for(i=1;i<=arr;i++)
    {
        if(arr[i]>=max)
        {
         max=arr[i];
        }
    }
    return max;
  }
  console.log(findMax([10,20,30]));
  function countVowels(str)
  {
    let count = 0;
    for(i=0;i<str.length;i++)
    {
        let ch = str[i].toLowerCase();
    if(ch === 'a' || ch === 'i' || ch === 'e' || ch === 'o' || ch === 'u')
    {
      count ++;
    }
  }
    return count;
  }
  console.log(countVowels("javascript"));
  function totalPrice(price,taxPercent=18)
  {
    return  price+(price*taxPercent/100);
  }
  console.log(totalPrice(100));
  console.log(totalPrice(100,5));
  function repeat(times,action)
  {
    for(i=1;i<=3;i++)
    {
      action();
    }
  }
  repeat(3,() => console.log("Hi"));