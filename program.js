const flagOuterBox = document.getElementById('outerbox')

console.log(flagOuterBox);


const flagInnerCircle = document.getElementById('innerbox')

// flagInnerCircle.style.backgroundColor = 'green'

function makeJapan(){
    flagOuterBox.style.backgroundColor = 'white'

    flagInnerCircle.style.backgroundColor = 'red'

}

const makeBangladesh = ()=>{ 
    flagOuterBox.style.backgroundColor = 'green'

    flagInnerCircle.style.backgroundColor = 'red'

}

const makepalau = ()=>{ 
    flagOuterBox.style.backgroundColor = 'blue'

    flagInnerCircle.style.backgroundColor = 'yellow'

}

