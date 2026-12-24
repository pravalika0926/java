for(i=1;i<=50;i++)
{
    if(i % 3 === 0 && i % 5 === 0)
    {
        console.log("fizzbuzz")
    }

else if(i % 5 === 0)
{
 console.log("buzz")
}
else if(i % 3 !== 0)
{
    console.log("fizz")
}
 else
   {
    console.log(i)
   }
}
let num1=55;
let num2=44;
gcd=0;
for(i=1;i<=num1 && i<=num2;i++)
{
    if(num1 % i === 0 && num2 % i === 0)
    {
        gcd=i;
    }
}
console.log(gcd)
let sum=0;
for(i=1;i<=49;i++)
{
    if(i % 3 === 0 || i % 5 === 0)
    {
        sum += i;
    }
}
console.log(sum);
for(i=1;i<=5;i++)
{
    let star = ''
    for(j=6-i;j>=i;j--)
    {
      star += "*";
    }
console.log(star);
}