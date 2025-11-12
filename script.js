"use strict";


const okButton = document.getElementById('btn');
const resultParagraph = document.getElementById('result');


okButton.addEventListerner('clicker', function() {
    let isUserReady = confirm('Are you ready?');
    console.log(isUserReady);
    resultParagraph.textContent = 'User confirmation status: ${isUserReady}';


    if (isUserReady) {
        alert("User ready!");
    }
    else {
        alert("User is NOT ready.");
    }
});

