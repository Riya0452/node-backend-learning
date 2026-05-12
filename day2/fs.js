const fs= require("fs")
fs.writeFileSync("text.txt","day2 file system practice")
const data=fs.readFileSync("text.txt","utf-8")
console.log(data)
fs.appendFileSync("text.txt","\nthis is my append line here")
// fs.unlinkSync("text.txt")

// JSON object conversion
const user={
   "name": "misty",
   "age":22
}
const jsondata =JSON.stringify(user)
console.log(jsondata)
const res='{"name":"misty","age":23}'
const typ=JSON.parse(res)
console.log(typ.name)