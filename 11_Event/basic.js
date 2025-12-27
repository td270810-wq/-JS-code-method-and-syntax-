// document.getElementById("img3").onclick = function () {
//     alert ("img3 ")
// } 
// type, timestap, defaultPrevented
// target, toElement, srcElement, currentTarget
// clientX, clientY, screenX, screenY
// altkey, ctrlkey, shiftkey, keycode


// document.getElementById("img3").addEventListener("click" ,function (event) {
//     console.log("img3 click");
//     event.stopPropagation()
    
// },true)
// document.getElementById("images").addEventListener("click" ,function (event) {
//     console.log("clicked inside the ul");
    
// },false)

// document.getElementById("google").addEventListener ( 'click' ,event => {
// event.preventDefault();
// event.stopPropagation();
// console.log("horray!");

// })

//  document.getElementById('images').addEventListener ("click", event => {
// (event.target.remove())
// //  event.target.addEventListener();
// })


document.querySelector('#images').addEventListener 
    ("click", function(event) {
   
console.log(event.target.tagName);        
  if (event.target.tagName === "IMG") {
    console.log(event.target.id);
     let removeIt = event.target.parentNode;
     removeIt.remove()

   
  }
   
  
    

//     let removeIt = event.target.parentNode;
//   removeIt.remove()
    // removeIt.parentNode.removeChild(removeIt);
})
