const buttons = document.querySelectorAll('.button');
const body = document.querySelector('body');


buttons.forEach(function (button) {
    button.addEventListener('click', function (e) {

        console.log(e.target);
        

        if (e.target.id === "btn1") {
            body.id = e.target.id;
            console.log(e.target.id)
        }
        else if (e.target.id === "btn2") {
            body.id = e.target.id;
            console.log(e.target.id)
        }
        else if (e.target.id === "btn3") {
             body.id = e.target.id;
            console.log(e.target.id)
        }
        else if (e.target.id === "btn4") {
             body.id = e.target.id;
            console.log(e.target.id)
        }
        else if (e.target.id === "btn5") {
             body.id = e.target.id;
            console.log(e.target.id)
        }
        else if (e.target.id === "btn6") {
             body.id = e.target.id;
            console.log(e.target.id)
        }
        else if (e.target.id === "btn7") {
             body.id = e.target.id;
            console.log(e.target.id)
        }
        else if (e.target.id === "btn8") {
             body.id = e.target.id;
            console.log(e.target.id)
        }
        else if (e.target.id === "btn9") {
             body.id = e.target.id;
            console.log(e.target.id)
        }


    });
});
