export default function bind($){$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText('https://getzuvi.in/download/');$('output').textContent='Link copied · getzuvi.in/download/'}
 catch{$('output').textContent='https://getzuvi.in/download/';const range=document.createRange();range.selectNodeContents($('output'));getSelection().removeAllRanges();getSelection().addRange(range)}
}
}