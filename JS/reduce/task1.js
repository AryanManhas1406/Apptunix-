let data = [
    {
  "userId" : 1,      
  "transactionId": "txn_101",
  "amount": 499,
  "currency": "INR",
  "method": "UPI",
  "status": "SUCCESS"
},
{  "userId" : 2,
  "transactionId": "txn_102",
  "amount": 899,
  "method": "CARD",
  "status": "FAILED"
},
{ "userId" : 3,
  "transactionId": "txn_103",
  "amount": 1299,
  "method": "NET_BANKING",
  "status": "PENDING"
},
{ "userId" : 4,
  "transactionId": "txn_104",
  "amount": 1599,
  "method": "cash",
  "status": "cleared"
},
 { "userId" : 1,
  "transactionId": "txn_101",
  "amount": 599,
  "currency": "INR",
  "method": "UPI",
  "status": "SUCCESS"
},

    
]

let output = data.reduce((acc,curr)=>{
    acc[curr.userId] = (acc[curr.userId]||0)+curr.amount;
    return acc
},{})
console.log(output)