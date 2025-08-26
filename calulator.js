  (function(){
    const exprEl=document.getElementById("expression");
    const outEl=document.getElementById("output");
    const keys=document.getElementById("keys");
    const themeBtn=document.getElementById("themeBtn");
    let expr="",lastAns=0,deg=false;

    const helpers={
      pi:Math.PI,e:Math.E,
      sin:(x)=>Math.sin(deg?x*Math.PI/180:x),
      cos:(x)=>Math.cos(deg?x*Math.PI/180:x),
      tan:(x)=>Math.tan(deg?x*Math.PI/180:x),
      asin:(x)=>deg?Math.asin(x)*180/Math.PI:Math.asin(x),
      acos:(x)=>deg?Math.acos(x)*180/Math.PI:Math.acos(x),
      atan:(x)=>deg?Math.atan(x)*180/Math.PI:Math.atan(x),
      ln:(x)=>Math.log(x), log10:(x)=>Math.log10(x), sqrt:(x)=>Math.sqrt(x),
      pow10:(x)=>Math.pow(10,x), exp:(x)=>Math.exp(x),
      abs:(x)=>Math.abs(x), floor:(x)=>Math.floor(x), ceil:(x)=>Math.ceil(x),
      mod:(a,b)=>a%b, rand:()=>Math.random()
    };
    function fact(n){n=+n;if(n<0||!Number.isInteger(n))throw"bad";let r=1;for(let i=2;i<=n;i++)r*=i;return r;}
    function safeEval(s){
      s=s.replace(/\^/g,"**");
      s=s.replace(/(\d+|\))!/g,(m)=>"fact("+m.slice(0,-1)+")");
      const fn=new Function(...Object.keys(helpers),"ANS","fact","return "+s);
      return fn(...Object.values(helpers),lastAns,fact);
    }
    function refresh(){exprEl.textContent=expr||"0";evaluate();}
    function evaluate(){
      if(!expr){outEl.textContent="0";return;}
      try{let v=safeEval(expr);outEl.textContent=v;lastAns=v;}
      catch{outEl.textContent="Error";}
    }
    keys.addEventListener("click",e=>{
      let b=e.target.closest("button");if(!b)return;
      let v=b.dataset.value,a=b.dataset.action;
      if(a){
        if(a==="clear")expr="";
        if(a==="back")expr=expr.slice(0,-1);
        if(a==="paren"){let o=(expr.match(/\(/g)||[]).length,c=(expr.match(/\)/g)||[]).length;expr+=(o>c?")":"(");}
        if(a==="ans")expr+="ANS";
        if(a==="fact")expr+="!";
        if(a==="deg"){deg=!deg;b.textContent=deg?"RAD":"DEG";}
        if(a==="rnd")expr+="rand()";
        if(a==="equal"){evaluate();return;}
      }else if(v){expr+=v;}
      refresh();
    });
    // keyboard support
    document.addEventListener("keydown",e=>{
      if(/\d/.test(e.key)) expr+=e.key;
      else if("+-*/().".includes(e.key)) expr+=e.key;
      else if(e.key==="Enter"){evaluate();return;}
      else if(e.key==="Backspace") expr=expr.slice(0,-1);
      else if(e.key==="Escape") expr="";
      refresh();
    });
    themeBtn.addEventListener("click",()=>{
      document.body.classList.toggle("light");
      themeBtn.innerHTML=document.body.classList.contains("light")?'<i class="bi bi-moon"></i>':'<i class="bi bi-brightness-high"></i>';
    });
    refresh();
  })();