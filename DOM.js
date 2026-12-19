// document object model

//inspect=>console
//console.log(document)=> to get document accesss on console
//document.getElementById('id') => to get that element
//document.getElementById('id').innerHTML = "<h1>Prachi Shandilya</h1>"
// to replace heading by my name


//document.getElementById('id').id => to get id name
// document.getElementById('id').class => undefined
//document.getElementById('id').classname =>give name of class
//document.getElementById('id').getAttribute => access to all attributes
//document.getElementById('id').getAttribute('id')=> to get id name
//document.getElementById('id').getAttribute('class') => to get class name

//document.getElementById('id').setAttribute('class', 'test')=> it changes the class name
//document.getElementById('id').setAttribute('class', 'test heading')


//const title = document.getElementById('id')
// now we can access element by constant

//title.style.backgroundColor = 'green'
// to set bg color from console

//title.style.padding = "15px"
//title.style.borderRadius = "15px"


//**********how to add content***********/

//title.innerText => it gives only visible text on window
// title.textContent => it gives complete text which is written on that id
//title.innerHTML => it gives text + html(if any) written in that id

//***********query selector*********/
//document.querySelector('h1') => gives first h1
//document.querySelector('h2')
//document.querySelector('#title')=>gives h1
//document.querySelector('.heading')=>gives h1

// document.querySelector('ul')
// const myul = document.querySelector('ul')
//myul.querySelector('li')
//const turnGreen = myul.querySelector('li')
//turnGreen.style.backgroundcolor = 'green'


//*************query selector all************/

//document.querySelectorAll('li') => gives node list
// const tempLiList = document.querySelectorAll('li')
//tempLiList[0].style.backgroundColor = 'green'
// const myH1 = document.quertSelectorAll('h1') =>gives node list
// myH1[0].style.color = "green"


//tempLiList.forEach(function(l)  {
//   l.style.backgroundColor = 'green'
//})


//***************getElementsByClassName********/

// document.getElementsByClassName('list item')=> gives html collection
//const tempClassList = document.getElementsByClassName('list item')
// for each is not applicable here

//Array.from(tempClassList) => convert html collection to list

// const myConvertedArray = Array.from(tempClassList)
// myConvertedArray.forEach(function(li) {
//       li.style.color = 'orange'
//})



