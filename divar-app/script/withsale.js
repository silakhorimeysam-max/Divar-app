function graetSaleIt(holderID,jasonDataItem){

    let it=document.createElement("div");
    it.className="item";
    it.addEventListener("click",() => {showDtail(jasonDataItem.id);}); 
    let inf=document.createElement("div");
    inf.className="info";
   
    let tlt=document.createElement("h1");
   tlt.className="title";
   tlt.innerHTML=jasonDataItem.title;
   
    let prf=document.createElement("p")
    prf.className="performance";
    prf.innerHTML=jasonDataItem.performance;
   
    let Pr=document.createElement("p");
    Pr.className="performance";
    Pr.innerHTML=jasonDataItem.price;
   
    let tm=document.createElement("p");
    tm.innerHTML=jasonDataItem.moment + "  از " +jasonDataItem.city;
   
    let im=document.createElement("img");
    im.src="img/sale/"+jasonDataItem.pic[0];
   
   
    inf.appendChild(tlt);
    inf.appendChild(prf);
    inf.appendChild(Pr);
    inf.appendChild(tm);
   
    it.appendChild(inf);
    it.appendChild(im);
   
    document.getElementById(holderID).appendChild(it);
   }

   function fillWithSale(holderID,jsonData){
for (let i = 0; i < jsonData.length; i++) {

    graetSaleIt(holderID,jsonData[i]);
}

   }
 