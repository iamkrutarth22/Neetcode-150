// promise example  1

const delay = (ms, value) => {
  return new Promise((resolve, reject) => {
    if (ms < 0) {
      return reject(new Error("invalid delay"));
    } else {
      setTimeout(() => resolve(value), ms);
    }
  });
};

// delay(1000,'done').then((val)=> console.log(val))
//   .catch((err)=>console.error(err))
//   .finally(()=>console.log("execution finished"));

// const readDelay = async (ms,value ) =>{
//     try{
//       const val = await delay(ms,value)
//       console.log(val)

//     }catch (err){
//       console.log(err)
//     }finally{
//       console.log("async await implementation")
//     }
// }

// readDelay(200,"async done 2");

const fail = (ms, msg) => {
  return new Promise((_, reject) =>
    setTimeout(() => reject(new Error(`Failed ${msg}`)), ms),
  );
};

/// proimse.all -everything must suceed , it rejects as soon as one fail
// - all promises run in parellel one fails then all fails
// -
try {
  const res = await Promise.all([
    delay(200, "A"),
    delay(100, "B"),
    fail(300, "C"),
  ]);
  console.log(" Promise.all() :", res);
} catch (err) {
  console.log(err);
}
console.log("--------------------------------------");
//Promise.allSettled() -executes all promises side by side , and returns all response
// never rejects because some failed  ,
// returns with a object of status (fulfilled/rejected) and value
try {
  const res = await Promise.allSettled([
    delay(200, "A"),
    delay(100, "B"),
    fail(300, "C"),
  ]);
  console.log("allSettled() :", res);
} catch (err) {
  console.log(err);
}

console.log("--------------------------------------");
//Promise.race
// gives response of the the first execution finished promise
// if a promise fails first the shows error
try {
  const res = await Promise.race([
    delay(200, "A"),
    delay(100, "B"),
    fail(300, "C"),
  ]);
  console.log("race() :", res);
} catch (err) {
  console.log(err);
}


console.log("--------------------------------------");

//promise.any 
// gives response of the first suceeded promise even if any one fails 
// if all fails then throws a aggregate error

try {
  const res = await Promise.any([
    delay(200, "A"),
    delay(100, "B"),
    fail(30, "C"),
  ]);
  console.log("any() :", res);
} catch (err) {
  console.log(err);
}


import fs from "node:fs"

fs.writeFile("note.txt", "Hello callbacks", (err) => {
  if (err) return console.error(err.message);

  fs.readFile("note.txt", "utf8", (err, data) => {
    if (err) return console.error(err.message);
    console.log(data);
  });
});

console.log("This prints first");


// node js -> v8 + libUv
// libUv -> eventloop and threadpool
// 