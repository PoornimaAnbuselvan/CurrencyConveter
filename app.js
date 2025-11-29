let select=document.querySelectorAll('.currency')
let btn=document.getElementById('btn')
let input=document.getElementById('input')
fetch('https://api.frankfurter.app/currencies')
.then(res=>res.json())
.then(res=>displayDropDown(res))

function displayDropDown(res){
        let arr= Object.entries(res) //creates an array
        for(let i=0;i<arr.length;i++){
            let opt = '<option value="' + arr[i][0] + '">' + arr[i][0] + '</option>';
        select[0].innerHTML+=opt
        select[1].innerHTML+=opt
        
    }
}
btn.addEventListener('click',()=>{
    let curr1=select[0].value
    let curr2=select[1].value
    let val=input.value
    if(curr1===curr2)
        alert("Choose Different  Currency")
    else
       convert(curr1,curr2,val)

});
function convert(curr1,curr2,inputVal){
    const host = 'api.frankfurter.app';
    fetch(`https://${host}/latest?amount=${inputVal}&from=${curr1}&to=${curr2}`)
    .then(resp => resp.json())
    .then((data) => {
      document.getElementById('result').value = Object.values(data.rates)[0]
    });
}