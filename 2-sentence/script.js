console.log('Im working!');

// image array
let images = ["humpty-01.png", "humpty-02.png", "humpty-03.png"];

// text array
let phrases = ["Humpty Dumpty had a great fall.", "He also had a great Summer!"];

let index = 1;

// change photos

function changeImages() {
    // select photo element
    document.getElementById('image').src = images[index];

    
    index += 1;

    if (index >= images.length) {
        index = 0;
    }

}

// change phrases

function changeText() {
    // select text element
    document.getElementById('text').innerHTML = phrases[index];

    // pick phrase to display
    if(index === 0 && index === 0) {
        document.getElementById('text').innerHTML = phrases[1];
    } else {
        document.getElementById('text').innerHTML = phrases[0];
    }
}

// select "click me" button 
let button = document.getElementById('story__button');

// "click me" event listener
button.addEventListener("click", changeImages);
button.addEventListener("click", changeText);

// select "subscribe" button
let subscribe = document.getElementById('subscribe__button');

// change subscribe button
function toggleSubscribe() {
    subscribe = document.getElementById('subscribe__button').innerText = "Subscribed";
 }

// "subscribe" event listener
subscribe.addEventListener("click", toggleSubscribe);

// select "like" button
let like = document.getElementById('like__button');

// like button alert
function likeAlert() {
    window.alert('Humpty says thank you for the like!');
}

// "like" event listener
like.addEventListener("click", likeAlert);