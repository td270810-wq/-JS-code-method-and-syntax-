const accountId = 731907
let accountEmail = "td270810@gmail.com"
var accountPassword = "12345"
accountCity = "Kolkata"
let accountState;

// accountId = 34 // not allowed
accountEmail = "devil2345@gmail.com"
accountPassword = "54321"
accountCity = "Dubai"


// console.log(accountId);

/*
Prefer not to use var
bcoz of issue in block scope and functional scope.
*/


console.table([accountId, accountEmail,accountPassword, accountCity, accountState]);
