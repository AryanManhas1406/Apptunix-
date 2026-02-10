async function first() {
  console.log('1');
  await second();
  console.log('2');
}
async function second() {
  console.log('3');
}
console.log('4');
setTimeout(() => {
  console.log('5');
}, 0);
first();
new Promise((resolve) => {
  console.log('6');
  resolve();
}).then(() => {
  console.log('7');
});
console.log('8');
