const $=selector=>document.querySelector(selector);
$('#creditsButton').onclick=()=>$('#credits').showModal();
$('#done').onclick=()=>$('#credits').close();

