 let btn =document.querySelector("#btn")
let content=document.querySelector("#content")
let voice =document.querySelector("#voice")


function speak(text){
    let text_speak=new SpeechSynthesisUtterance(text)
    text_speak.rate=1
    text_speak.pitch=1
    text_speak.volume=1
    text_speak.lang="hi-GB"
    window.speechSynthesis.speak(text_speak)
}
// let btn = document.querySelector("#btn");
// let content = document.querySelector("#content");


// function speak(text) {
//     let text_speak = new SpeechSynthesisUtterance(text);
//     text_speak.rate = 1;
//     text_speak.pitch = 1;
//     text_speak.volume = 1;
//     text_speak.lang="hi-GB"
//     window.speechSynthesis.speak(text_speak);
// }

// btn.addEventListener("click", () => {
//     let text = content.value || content.innerText;
//     speak(text);
// });

function wishMe(){
    let day = new Date ()
   let hours= day.getHours()
  if(hours>=0 && hours<12) {
    speak("good morning sir")
  } 
  else if(hours>=12 && hours<16){
    speak("good afternoon sir")
  }else{
    speak("good evening sir")
  }

}
window.addEventListener('load',() =>{
  wishMe()
})


// let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
// let recognition = new speechRecognition ()
// recognition.onresult=(event)=>{
//      currentIndex = event.resultIndex
//     let transcript=event.results[currentIndex][0].transcript

//  console.log(event)
// }


let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new SpeechRecognition();

recognition.onresult = (event) => {
    let currentIndex =event.resultIndex
   let transcript= event.results[currentIndex][0].transcript
   content.innerText =transcript
    
     takeCommand(transcript)
}
btn.addEventListener("click",()=>{
    recognition.start()  
})

// // Optional: Start the recognition
// recognition.start();
// btn.addEventListener("click",() =>{
//     recognition.start()
//     btn.style.display="none"
//     voice.style.display="block"
// })

// function takeCommand(message){
//     if(message.includes(" hello")){
//         speak("hello sir ,what can i help you?")
//     }
// }

function takeCommand(message) {
    message = message.toLowerCase().trim();
    btn.style.display="flex"
    voice.style.display="none"
    if (message.includes("hello")||message.includes("hey")) {
        speak("Hello sir, what can I help you?");
    }
    else if(message.includes("who are you")){
        speak("i am virtual assistant, created by Chintu")
    }
    else if (message.includes("open youtube/","_blank")){
        speak("opening youtube ")
        window.open("https://www.youtube.com/",)
    }
    else if (message.includes("open google","_blank")){
        speak("opening google ")
        window.open("https://www.google.com")
    }
    else if (message.includes("open facebook","_blank")){
        speak("opening facebook ")
        window.open("https://www.facebook.com","")
    }
    else if (message.includes("open calculator","_blank")){
        speak("opening calculator ")
        window.open("calculator://")
    }
    else if (message.includes("open whatsapp")){
        speak("opening whatsapp ")
        window.open("whatsapp://")  
    }
    else if (message.includes("open spotify")){
      speak("opening spotify ")
      window.open("spotify://")  
  }
    else if (message.includes("time")){
       let time = new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
       speak(time)
    }
    else{

        let finalText="this is what i found on internet regarding "+ message.replace("Marco","") || message.replace("Marco","")
        speak(finalText)
        window.open(`https://www.google.com/search?q=${message.replace("Marco","")}`,"_blank")
    }
}



