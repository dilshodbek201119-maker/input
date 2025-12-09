let eye1 = document.querySelector('.eye1')
let eyeslash1 = document.querySelector('.eyeslash1')
let password1 = document.querySelector('.password1')

// let eye2 = document.querySelector('.eye2')
// let eyeslash2 = document.querySelector('.eyeslash2')
// let password2 = document.querySelector('.password2')


eye1.addEventListener('click', ()=>{

eye1.style.display = 'none'
eyeslash1.style.display = 'flex'

})

eyeslash1.addEventListener('click', ()=>{
    eye1.style.display = 'flex'
eyeslash1.style.display = 'none'

})

// eye2.addEventListener('click', ()=>{

// eye2.style.display = 'none'
// eyeslash2.style.display = 'flex'

// })

// eyeslash2.addEventListener('click', ()=>{
//     eye1.style.display = 'flex'
// eyeslash2.style.display = 'none'

// })