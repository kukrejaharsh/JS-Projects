const form = document.querySelector("form")

form.addEventListener("submit", function(e){
    e.preventDefault()


    const height = document.getElementById("height").value
    const weight = document.getElementById("weight").value
    const result = document.getElementById("result")

    if(isNaN(height) || height<0 || height===""){
        result.innerHTML="Please Enter a valid HEIGHT"
    }
    else if( isNaN(weight) || weight<0 || weight===""){
        result.innerHTML="Please Enter a valid WEIGHT"
    } else{
        const bmi = (weight/((height*height)/10000)).toFixed(2)
        if(bmi<18.6){
            result.innerHTML= `According to our calculations, your BMI resulted to be ${bmi} and it is below the recommended BMI. Thus, You are UnderWeight.`
        }
        else if(bmi>24.9){
            result.innerHTML= `According to our calculations, your BMI resulted to be ${bmi} and it exceeds the recommended BMI. Thus, You are OverWeight.`
        }else{
            result.innerHTML= `According to our calculations, your BMI resulted to be ${bmi} and it lies within the recommended BMI range.Congrats!!`
        }
    }
    

} )