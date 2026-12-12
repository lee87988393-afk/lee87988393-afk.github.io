(()=>{'use strict';
const form=document.getElementById('arcade-feedback-form');if(!form)return;
const message=document.getElementById('feedback-result'),body=document.getElementById('feedback-body'),count=document.getElementById('feedback-count'),button=document.getElementById('feedback-submit');
const key="sb_publishable_AXDmXS-LNOPBON6NE8sJ-A_ya7E5lre",url='https://kjqbvhzmimnuarptqowa.supabase.co/rest/v1/arcade_feedback';
let browser;try{browser=localStorage.getItem('arcade-feedback-id-v1');if(!browser||!/^[0-9a-f-]{36}$/i.test(browser)){browser=crypto.randomUUID();localStorage.setItem('arcade-feedback-id-v1',browser)}}catch{try{browser=crypto.randomUUID()}catch{}}
let busy=false,nextAt=0;button.disabled=false;
function notify(text,kind){message.textContent=text;message.dataset.kind=kind;}
body.addEventListener('input',()=>{count.textContent=body.value.length+' / 1500'});
form.addEventListener('submit',async e=>{e.preventDefault();if(busy)return;if(Date.now()<nextAt){notify('잠시 후 다시 작성해 주세요.','error');return}
const values=new FormData(form),content=String(values.get('body')||'').trim();if(content.length<5){notify('내용을 5자 이상 작성해 주세요.','error');body.focus();return}
if(!browser){notify('브라우저를 확인한 후 다시 시도해 주세요.','error');return}
if(values.get('website')){notify('등록할 수 없습니다.','error');return}
busy=true;button.disabled=true;button.textContent='전송 중…';notify('','');
const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),15000);
try{const response=await fetch(url,{method:'POST',headers:{apikey:key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({game:values.get('game'),category:values.get('category'),nickname:String(values.get('nickname')||'').trim(),body:content,browser_id:browser}),signal:ctrl.signal});if(response.status===409){notify('연속 등록을 제한하고 있어요. 1분 후 다시 시도해 주세요.','error');return}
if(!response.ok)throw Error('submit failed');
nextAt=Date.now()+60000;form.reset();count.textContent='0 / 1500';notify('소중한 의견이 전달되었습니다. 감사합니다!','success');
}catch{notify('전송에 실패했습니다. 작성한 내용은 그대로 유지되니 다시 시도해 주세요.','error')}finally{clearTimeout(timer);busy=false;button.disabled=false;button.textContent='의견 보내기'}
});
})();