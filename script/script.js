const disTag = document.querySelector("#display")
const btnTag = document.querySelectorAll("#buttons button")

btnTag.forEach(btn => {
    btn.addEventListener(('click'), ()=>{
        if(btn.innerHTML === '='){
            console.log(eval(disTag.innerHTML));
            disTag.innerHTML = eval(disTag.innerHTML);
        }
        else if(btn.innerHTML === 'Del'){
            disTag.innerHTML = disTag.innerHTML.slice(0,-1);
        }
        else if(btn.innerHTML === 'c'){
            disTag.innerHTML = '';
        }
        else if(['/','*','+','-','%','(',')'].includes(btn.innerHTML) && disTag.innerHTML != ''){ 
            if(['/','*','+','-','%'].includes(disTag.innerHTML.at(-1)) && btn.innerHTML != '(' && btn.innerHTML != ')'){

                disTag.innerHTML = disTag.innerHTML.slice(0,-1);
            }
            disTag.innerHTML += btn.innerHTML
        }
        else{
            disTag.innerHTML += btn.innerHTML;
        }
    })
});