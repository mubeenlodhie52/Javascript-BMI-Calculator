const form = document.querySelector('form');

form.addEventListener('submit',function(e){
    e.preventDefault();
    const height = parseInt(document.getElementById('height').value);
    const weight = parseInt(document.getElementById('weight').value);

    const result = document.getElementById('result');
    if(height == null || height < 0 || isNaN(height)){
        result.innerHTML = 'Please enter valid height'
    }
    else if(weight == null || weight < 0 || isNaN(weight)){
        result.innerHTML = 'Please enter valid weight'
    }
    else{
        const bmi = (weight / ((height*height)/10000)).toFixed(2)
        let status = "";
        if(bmi <= 18.9){
            status = "Under Weight"
        }else if(bmi > 18.9 && bmi <=24.9){
            status = "Normal"
        }else{
            status = "Over Weight"
        }
        result.innerHTML =`${bmi}(${status})`
    }

    
})