function fillWithSearch(){
    searchs.onkeyup=function(){
        overlay.className="show"
        result.className="show"
    
    var searched= sale.filter(el => el.title.indexOf(this.value) != -1 && this.value != '');
    
    fillSearch(searched);
    }
    function fillSearch(jsondada){
        result.innerHTML = "";
    for(let el of jsondada ){
    
        let it=document.createElement("div");
     it.className="holder";
    
     let h=document.createElement("h1");
     h.innerHTML=el.title;
    
     let p1=document.createElement("p");
     p1.innerHTML=el.category;
    
     it.appendChild(h);
     it.appendChild(p1);		
    
    result.appendChild(it);	
    
    }
    }
    overlay.onclick=function(){
        overlay.className="hide"
        result.className="hide"
    
    }
    }