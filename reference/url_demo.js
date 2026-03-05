const url = require('url');

const myURL = new URL('https://mywebsite.com/html?id=100&status=active');

//serialize URL
console.log(myURL.href);
console.log(myURL.toString());

//host (root domain)
console.log(myURL.host);
//hostname (domain name)
console.log(myURL.hostname);

//pathname
console.log(myURL.pathname);

//serialize query parameters
console.log(myURL.search);
console.log(myURL.searchParams);

//add param
myURL.searchParams.append('abc', '123');
console.log(myURL.searchParams);

//loop
myURL.searchParams.forEach((value, name) => console.log(`${name}: ${value}`));