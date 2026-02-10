let data = [
{  "userId" : 2,
  "transactionId": "txn_102",
  "amount": 899,
  "method": "CARD",
  "status": "FAILED",
  "role" : "ADMIN"
},
{ "userId" : 3,
  "transactionId": "txn_103",
  "amount": 1299,
  "method": "NET_BANKING",
  "status": "PENDING",
  "role" : "ADMIN"
},
{ "userId" : 4,
  "transactionId": "txn_104",
  "amount": 1599,
  "method": "cash",
  "status": "cleared",
  "role" : "USER"
},
 { "userId" : 1,
  "transactionId": "txn_101",
  "amount": 599,
  "currency": "INR",
  "method": "UPI",
  "status": "SUCCESS",
  "role" : "USER"
}
,
 { "userId" : 1,
  "transactionId": "txn_101",
  "amount": 599,
  "currency": "INR",
  "method": "UPI",
  "status": "SUCCESS",
  "role" : "ADMIN"
}
];

let output = data.reduce((acc,curr)=> {
    if (curr.role === "USER"|| curr.role === "ADMIN"){
      if (!acc[curr.role]){
        acc[curr.role] = []
      }
      acc[curr.role].push(curr);
   return acc
}
},{})

 console.log(output)