
document.querySelector('input [type="number"]').array.forEach(inputNumber => {
    inputNumber.oniput = () => {
        if (inputNumber.value.length > inputNumber.maxLength ) inputNumber.value = inputNumber.value.slice(0, inputNumber.maxLength);
            
        };
    
});
