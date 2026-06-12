async function askAI(){

 let question = document.getElementById("question").value;

 let response = await fetch("/ask",{
   method:"POST",
   headers:{
     "Content-Type":"application/json"
   },
   body:JSON.stringify({
      prompt:question
   })
 });

 let data = await response.json();

 document.getElementById("answer").innerText=data.reply;
}